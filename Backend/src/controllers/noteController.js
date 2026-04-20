import CourseNote from "../models/CourseNote.js";
import Course from "../models/Course.js";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// @desc    Upload note for course (teacher)
export const uploadNote = async (req, res) => {
	try {
		if (!req.file) {
			return res.status(400).json({
				success: false,
				message: "Please upload a file",
			});
		}
		const course = await Course.findById(req.params.courseId);
		if (!course) {
			return res.status(404).json({ success: false, message: "Course not found" });
		}
		if (course.teacher.toString() !== req.user.id) {
			return res.status(403).json({ success: false, message: "Not authorized" });
		}
		const { title, description } = req.body;
		const note = await CourseNote.create({
			course: req.params.courseId,
			title: title || req.file.originalname,
			description: description || "",
			uploadedBy: req.user.id,
			fileName: req.file.originalname,
			filePath: req.file.path,
			fileSize: req.file.size,
		});
		const populated = await CourseNote.findById(note._id)
			.populate("uploadedBy", "name")
			.populate("course", "name code");
		const baseUrl = `${req.protocol}://${req.get("host")}`;
		const noteWithUrl = { ...populated.toObject(), fileUrl: `${baseUrl}/uploads/notes/${path.basename(note.filePath)}` };
		res.status(201).json({ success: true, note: noteWithUrl });
	} catch (error) {
		res.status(500).json({
			success: false,
			message: error.message || "Failed to upload note",
		});
	}
};

// @desc    Get notes for a course (teacher or enrolled student)
export const getNotesByCourse = async (req, res) => {
	try {
		const course = await Course.findById(req.params.courseId);
		if (!course) {
			return res.status(404).json({ success: false, message: "Course not found" });
		}
		const isTeacher = course.teacher.toString() === req.user.id;
		const isStudent = course.students.some((s) => s.toString() === req.user.id);
		if (!isTeacher && !isStudent) {
			return res.status(403).json({ success: false, message: "Not authorized to view notes" });
		}
		const notes = await CourseNote.find({ course: req.params.courseId })
			.populate("uploadedBy", "name")
			.populate("course", "name code")
			.sort({ createdAt: -1 });
		const baseUrl = `${req.protocol}://${req.get("host")}`;
		const notesWithUrl = notes.map((n) => ({
			...n.toObject(),
			fileUrl: `${baseUrl}/uploads/notes/${path.basename(n.filePath)}`,
		}));
		res.json({ success: true, notes: notesWithUrl });
	} catch (error) {
		res.status(500).json({
			success: false,
			message: error.message || "Failed to fetch notes",
		});
	}
};

// @desc    Get all notes for my enrolled courses (student)
export const getMyNotes = async (req, res) => {
	try {
		const courses = await Course.find(
			{ students: req.user.id, isActive: true },
			{ _id: 1, name: 1, code: 1 }
		);
		const courseIds = courses.map((c) => c._id);
		const notes = await CourseNote.find({ course: { $in: courseIds } })
			.populate("uploadedBy", "name")
			.populate("course", "name code")
			.sort({ createdAt: -1 });
		const baseUrl = `${req.protocol}://${req.get("host")}`;
		const notesWithUrl = notes.map((n) => ({
			...n.toObject(),
			fileUrl: `${baseUrl}/uploads/notes/${path.basename(n.filePath)}`,
		}));
		res.json({ success: true, notes: notesWithUrl });
	} catch (error) {
		res.status(500).json({
			success: false,
			message: error.message || "Failed to fetch notes",
		});
	}
};

// @desc    Delete note (teacher only)
export const deleteNote = async (req, res) => {
	try {
		const note = await CourseNote.findById(req.params.id).populate("course");
		if (!note) {
			return res.status(404).json({ success: false, message: "Note not found" });
		}
		if (note.course.teacher.toString() !== req.user.id) {
			return res.status(403).json({ success: false, message: "Not authorized" });
		}
		await CourseNote.findByIdAndDelete(req.params.id);
		res.json({ success: true, message: "Note deleted" });
	} catch (error) {
		res.status(500).json({
			success: false,
			message: error.message || "Failed to delete note",
		});
	}
};
