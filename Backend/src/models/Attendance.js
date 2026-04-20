import mongoose from "mongoose";

const attendanceSchema = new mongoose.Schema(
	{
		class: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "Class",
			required: true,
		},
		student: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "User",
			required: true,
		},
		status: {
			type: String,
			enum: ["present", "absent", "late"],
			default: "absent",
		},
		remarks: {
			type: String,
			trim: true,
			maxlength: [200, "Remarks cannot exceed 200 characters"],
			default: "",
		},
	},
	{ timestamps: true }
);

// One attendance record per student per class
attendanceSchema.index({ class: 1, student: 1 }, { unique: true });

const Attendance = mongoose.model("Attendance", attendanceSchema);
export default Attendance;
