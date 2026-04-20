import mongoose from "mongoose";

const courseNoteSchema = new mongoose.Schema(
	{
		course: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "Course",
			required: true,
		},
		title: {
			type: String,
			required: [true, "Note title is required"],
			trim: true,
			maxlength: [200, "Title cannot exceed 200 characters"],
		},
		description: {
			type: String,
			trim: true,
			maxlength: [500, "Description cannot exceed 500 characters"],
			default: "",
		},
		uploadedBy: {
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
			default: 0,
		},
	},
	{ timestamps: true }
);

courseNoteSchema.index({ course: 1, createdAt: -1 });

const CourseNote = mongoose.model("CourseNote", courseNoteSchema);
export default CourseNote;
