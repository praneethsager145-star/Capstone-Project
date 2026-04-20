import mongoose from "mongoose";

const courseSchema = new mongoose.Schema(
	{
		name: {
			type: String,
			required: [true, "Course name is required"],
			trim: true,
			maxlength: [200, "Course name cannot exceed 200 characters"],
		},
		code: {
			type: String,
			required: [true, "Course code is required"],
			trim: true,
			uppercase: true,
			maxlength: [20, "Course code cannot exceed 20 characters"],
		},
		description: {
			type: String,
			trim: true,
			maxlength: [1000, "Description cannot exceed 1000 characters"],
		},
		teacher: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "User",
			required: true,
		},
		term: {
			type: String,
			trim: true,
			default: "",
		},
		students: [
			{
				type: mongoose.Schema.Types.ObjectId,
				ref: "User",
			},
		],
		semesterStart: {
			type: Date,
			default: null,
		},
		semesterEnd: {
			type: Date,
			default: null,
		},
		isActive: {
			type: Boolean,
			default: true,
		},
	},
	{ timestamps: true }
);

// Compound index: one teacher shouldn't have duplicate course codes in same term
courseSchema.index({ teacher: 1, code: 1, term: 1 }, { unique: true });

const Course = mongoose.model("Course", courseSchema);
export default Course;
