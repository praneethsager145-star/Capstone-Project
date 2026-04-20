import Resume from "../models/Resume.js";
import User from "../models/User.js";
import resumeAnalyzer from "../services/resumeAnalyzer.js";
import fs from "fs/promises";
import path from "path";

// @desc    Upload and analyze resume
// @route   POST /api/resumes/upload
// @access  Private
export const uploadResume = async (req, res) => {
	try {
		if (!req.file) {
			return res.status(400).json({
				success: false,
				message: "Please upload a resume file",
			});
		}

		const { originalname, filename, path: filePath, size } = req.file;

		// Create resume document with processing status
		const resume = await Resume.create({
			user: req.user.id,
			fileName: originalname,
			filePath,
			fileSize: size,
			status: "processing",
		});

		// Start async analysis (don't wait for it)
		analyzeResumeAsync(resume._id, filePath);

		res.status(201).json({
			success: true,
			message: "Resume uploaded successfully. Analysis in progress.",
			resumeId: resume._id,
			resume: {
				id: resume._id,
				fileName: resume.fileName,
				status: resume.status,
				uploadedAt: resume.createdAt,
			},
		});
	} catch (error) {
		console.error("Upload resume error:", error);

		// Clean up uploaded file on error
		if (req.file?.path) {
			try {
				await fs.unlink(req.file.path);
			} catch (unlinkError) {
				console.error("Error deleting file:", unlinkError);
			}
		}

		res.status(500).json({
			success: false,
			message: "Server error uploading resume",
			error: error.message,
		});
	}
};

// Async function to analyze resume
const analyzeResumeAsync = async (resumeId, filePath) => {
	try {
		// Extract text from PDF
		const extractedText = await resumeAnalyzer.extractTextFromPDF(filePath);

		// Validate if document is a resume
		const validation = resumeAnalyzer.isValidResume(extractedText);
		if (!validation.isValid) {
			await Resume.findByIdAndUpdate(resumeId, {
				status: "failed",
				extractedText,
				errorMessage: validation.reason,
			});
			console.log(
				`Resume ${resumeId} validation failed: ${validation.reason}`
			);
			return;
		}

		// Analyze with AI
		const analysis = await resumeAnalyzer.analyzeResume(extractedText);

		// Update resume with analysis
		await Resume.findByIdAndUpdate(resumeId, {
			extractedText,
			analysis,
			status: "completed",
			analyzedAt: Date.now(),
			errorMessage: null, // Clear any previous error
		});

		console.log(`Resume ${resumeId} analyzed successfully`);
	} catch (error) {
		console.error(`Error analyzing resume ${resumeId}:`, error);

		// Update status to failed
		await Resume.findByIdAndUpdate(resumeId, {
			status: "failed",
			errorMessage:
				"An error occurred during analysis. Please try again.",
		});
	}
};

// @desc    Get resume analysis by ID
// @route   GET /api/resumes/:id
// @access  Private
export const getResumeAnalysis = async (req, res) => {
	try {
		const resume = await Resume.findById(req.params.id).populate(
			"user",
			"name email"
		);

		if (!resume) {
			return res.status(404).json({
				success: false,
				message: "Resume not found",
			});
		}

		// Check if user owns this resume or is admin
		if (
			resume.user._id.toString() !== req.user.id &&
			req.user.role !== "admin"
		) {
			return res.status(403).json({
				success: false,
				message: "Not authorized to access this resume",
			});
		}

		res.json({
			success: true,
			resume: {
				id: resume._id,
				fileName: resume.fileName,
				fileSize: resume.fileSize,
				status: resume.status,
				analysis: resume.analysis,
				fileUrl: `http://localhost:5000/uploads/resumes/${path.basename(
					resume.filePath
				)}`,
				analyzedAt: resume.analyzedAt,
				uploadedAt: resume.createdAt,
				user: {
					name: resume.user.name,
					email: resume.user.email,
				},
			},
		});
	} catch (error) {
		console.error("Get resume analysis error:", error);
		res.status(500).json({
			success: false,
			message: "Server error fetching resume",
			error: error.message,
		});
	}
};

// @desc    Get all resumes for current user
// @route   GET /api/resumes/my-resumes
// @access  Private
export const getMyResumes = async (req, res) => {
	try {
		const resumes = await Resume.find({ user: req.user.id })
			.sort({ createdAt: -1 })
			.select("-extractedText"); // Exclude large text field

		res.json({
			success: true,
			count: resumes.length,
			resumes: resumes.map((resume) => ({
				_id: resume._id,
				filename: resume.fileName,
				fileSize: resume.fileSize,
				status: resume.status,
				errorMessage: resume.errorMessage,
				analysis: resume.analysis
					? {
							score: resume.analysis.overallScore,
							strengths: resume.analysis.strengths,
							weaknesses: resume.analysis.weaknesses,
							suggestions: resume.analysis.suggestions,
					  }
					: null,
				fileUrl: `http://localhost:5000/uploads/resumes/${path.basename(
					resume.filePath
				)}`,
				analyzedAt: resume.analyzedAt,
				createdAt: resume.createdAt,
			})),
		});
	} catch (error) {
		console.error("Get user resumes error:", error);
		res.status(500).json({
			success: false,
			message: "Server error fetching resumes",
			error: error.message,
		});
	}
};

// @desc    Get all resumes for a specific user (admin only)
// @route   GET /api/resumes/user/:userId
// @access  Private/Admin
export const getUserResumes = async (req, res) => {
	try {
		const resumes = await Resume.find({ user: req.params.userId })
			.sort({ createdAt: -1 })
			.select("-extractedText");

		const user = await User.findById(req.params.userId).select(
			"name email role"
		);

		if (!user) {
			return res.status(404).json({
				success: false,
				message: "User not found",
			});
		}

		res.json({
			success: true,
			user: {
				id: user._id,
				name: user.name,
				email: user.email,
				role: user.role,
			},
			count: resumes.length,
			resumes: resumes.map((resume) => ({
				id: resume._id,
				fileName: resume.fileName,
				fileSize: resume.fileSize,
				status: resume.status,
				overallScore: resume.analysis?.overallScore,
				analyzedAt: resume.analyzedAt,
				uploadedAt: resume.createdAt,
			})),
		});
	} catch (error) {
		console.error("Get user resumes error:", error);
		res.status(500).json({
			success: false,
			message: "Server error fetching user resumes",
			error: error.message,
		});
	}
};

// @desc    Delete resume
// @route   DELETE /api/resumes/:id
// @access  Private
export const deleteResume = async (req, res) => {
	try {
		const resume = await Resume.findById(req.params.id);

		if (!resume) {
			return res.status(404).json({
				success: false,
				message: "Resume not found",
			});
		}

		// Check if user owns this resume or is admin
		if (
			resume.user.toString() !== req.user.id &&
			req.user.role !== "admin"
		) {
			return res.status(403).json({
				success: false,
				message: "Not authorized to delete this resume",
			});
		}

		// Delete file from filesystem
		try {
			await fs.unlink(resume.filePath);
		} catch (fileError) {
			console.error("Error deleting file:", fileError);
			// Continue with database deletion even if file deletion fails
		}

		// Delete from database
		await resume.deleteOne();

		res.json({
			success: true,
			message: "Resume deleted successfully",
		});
	} catch (error) {
		console.error("Delete resume error:", error);
		res.status(500).json({
			success: false,
			message: "Server error deleting resume",
			error: error.message,
		});
	}
};

// @desc    Re-analyze existing resume
// @route   POST /api/resumes/:id/reanalyze
// @access  Private
export const reanalyzeResume = async (req, res) => {
	try {
		const resume = await Resume.findById(req.params.id);

		if (!resume) {
			return res.status(404).json({
				success: false,
				message: "Resume not found",
			});
		}

		// Check if user owns this resume
		if (
			resume.user.toString() !== req.user.id &&
			req.user.role !== "admin"
		) {
			return res.status(403).json({
				success: false,
				message: "Not authorized to re-analyze this resume",
			});
		}

		// Update status to processing
		resume.status = "processing";
		await resume.save();

		// Start async re-analysis
		analyzeResumeAsync(resume._id, resume.filePath);

		res.json({
			success: true,
			message: "Re-analysis started successfully",
			resumeId: resume._id,
		});
	} catch (error) {
		console.error("Re-analyze resume error:", error);
		res.status(500).json({
			success: false,
			message: "Server error re-analyzing resume",
			error: error.message,
		});
	}
};
