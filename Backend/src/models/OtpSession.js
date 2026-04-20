import mongoose from "mongoose";

const otpSessionSchema = new mongoose.Schema(
	{
		class: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "Class",
			required: true,
		},
		teacher: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "User",
			required: true,
		},
		course: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "Course",
			required: true,
		},
		otp: {
			type: String,
			required: true,
		},
		otpExpiresAt: {
			type: Date,
			required: true,
		},
		teacherLat: {
			type: Number,
			required: true,
		},
		teacherLng: {
			type: Number,
			required: true,
		},
		isActive: {
			type: Boolean,
			default: true,
		},
		// Maximum allowed distance from teacher in metres
		maxDistanceMeters: {
			type: Number,
			default: 200,
		},
		// Students who successfully checked in via OTP
		checkedIn: [
			{
				type: mongoose.Schema.Types.ObjectId,
				ref: "User",
			},
		],
	},
	{ timestamps: true }
);

// Index for fast lookup of active sessions by class
otpSessionSchema.index({ class: 1, isActive: 1 });
// Index for fast OTP lookup (students submit a 6-digit code)
otpSessionSchema.index({ otp: 1, isActive: 1 });

const OtpSession = mongoose.model("OtpSession", otpSessionSchema);
export default OtpSession;
