import mongoose from "mongoose";

const resumeSchema = new mongoose.Schema(
	{
		user: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "User",
			required: true,
		},
		fileName: {
			type: String,
			required: true,
		},
		filePath: {
			type: String,
			required: true,
		},
		fileSize: {
			type: Number,
			required: true,
		},
		extractedText: {
			type: String,
		},
		analysis: {
			overallScore: {
				type: Number,
				min: 0,
				max: 100,
			},
			strengths: [String],
			weaknesses: [String],
			suggestions: [String],
			skills: {
				technical: [String],
				soft: [String],
				languages: [String],
			},
			experience: {
				totalYears: Number,
				roles: [String],
				companies: [String],
			},
			education: [
				{
					degree: String,
					institution: String,
					year: String,
				},
			],
			keywords: [String],
			formatting: {
				score: Number,
				feedback: String,
			},
			atsCompatibility: {
				score: Number,
				feedback: String,
			},
			recommendations: [
				{
					category: String,
					priority: {
						type: String,
						enum: ["high", "medium", "low"],
					},
					description: String,
				},
			],
		},
		status: {
			type: String,
			enum: ["processing", "completed", "failed"],
			default: "processing",
		},
		errorMessage: {
			type: String,
		},
		analyzedAt: {
			type: Date,
		},
	},
	{
		timestamps: true,
	}
);

// Index for faster queries
resumeSchema.index({ user: 1, createdAt: -1 });

const Resume = mongoose.model("Resume", resumeSchema);

export default Resume;
