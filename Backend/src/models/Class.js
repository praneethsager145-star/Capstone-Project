import mongoose from "mongoose";

const classSchema = new mongoose.Schema(
	{
		course: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "Course",
			required: true,
		},
		date: {
			type: Date,
			required: [true, "Class date is required"],
		},
		startTime: {
			type: String,
			required: [true, "Start time is required"],
			trim: true,
			// e.g. "09:00", "14:30"
		},
		endTime: {
			type: String,
			required: [true, "End time is required"],
			trim: true,
		},
		topic: {
			type: String,
			trim: true,
			maxlength: [300, "Topic cannot exceed 300 characters"],
			default: "",
		},
		room: {
			type: String,
			trim: true,
			maxlength: [50, "Room cannot exceed 50 characters"],
			default: "",
		},
		// Groups classes generated from the same weekly recurring schedule
		recurringGroupId: {
			type: String,
			default: null,
			index: true,
		},
	},
	{ timestamps: true }
);

classSchema.index({ course: 1, date: 1 });

const Class = mongoose.model("Class", classSchema);
export default Class;
