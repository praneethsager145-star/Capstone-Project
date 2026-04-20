import OtpSession from "../models/OtpSession.js";
import Class from "../models/Class.js";
import Course from "../models/Course.js";
import Attendance from "../models/Attendance.js";

// ─── Helpers ─────────────────────────────────────────────────────────────────

function generateOtp() {
	return String(Math.floor(100000 + Math.random() * 900000));
}

// Haversine formula — returns distance in metres between two lat/lng points
function haversineDistance(lat1, lng1, lat2, lng2) {
	const R = 6371000;
	const toRad = (deg) => (deg * Math.PI) / 180;
	const dLat = toRad(lat2 - lat1);
	const dLng = toRad(lng2 - lng1);
	const a =
		Math.sin(dLat / 2) ** 2 +
		Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
	return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

// ─── Teacher routes ───────────────────────────────────────────────────────────

// @desc  Start OTP session for a class (teacher)
// @body  { classId, teacherLat, teacherLng, maxDistanceMeters? }
export const startSession = async (req, res) => {
	try {
		const { classId, teacherLat, teacherLng, maxDistanceMeters } = req.body;

		if (teacherLat == null || teacherLng == null) {
			return res.status(400).json({ success: false, message: "Your location is required to start an OTP session" });
		}

		const classDoc = await Class.findById(classId).populate("course");
		if (!classDoc) return res.status(404).json({ success: false, message: "Class not found" });
		if (classDoc.course.teacher.toString() !== req.user.id) {
			return res.status(403).json({ success: false, message: "Not authorized" });
		}

		// Deactivate any existing session for this class
		await OtpSession.updateMany({ class: classId, isActive: true }, { isActive: false });

		const otp = generateOtp();
		const otpExpiresAt = new Date(Date.now() + 30_000); // 30 seconds

		const session = await OtpSession.create({
			class: classId,
			teacher: req.user.id,
			course: classDoc.course._id,
			otp,
			otpExpiresAt,
			teacherLat,
			teacherLng,
			maxDistanceMeters: maxDistanceMeters || 200,
			isActive: true,
			checkedIn: [],
		});

		res.status(201).json({
			success: true,
			session: {
				_id: session._id,
				otp,
				otpExpiresAt,
				expiresInMs: 30_000,
				maxDistanceMeters: session.maxDistanceMeters,
				checkedIn: [],
				checkedInCount: 0,
			},
		});
	} catch (err) {
		res.status(500).json({ success: false, message: err.message || "Failed to start session" });
	}
};

// @desc  Get / auto-rotate current OTP for a class (teacher polls every ~3 s)
export const getCurrentOtp = async (req, res) => {
	try {
		const session = await OtpSession.findOne({ class: req.params.classId, isActive: true }).populate("checkedIn", "name email");

		if (!session) return res.status(404).json({ success: false, message: "No active OTP session" });
		if (session.teacher.toString() !== req.user.id) {
			return res.status(403).json({ success: false, message: "Not authorized" });
		}

		// Auto-rotate when expired
		if (new Date() > session.otpExpiresAt) {
			session.otp = generateOtp();
			session.otpExpiresAt = new Date(Date.now() + 30_000);
			await session.save();
		}

		const expiresInMs = Math.max(0, session.otpExpiresAt - Date.now());

		res.json({
			success: true,
			otp: session.otp,
			otpExpiresAt: session.otpExpiresAt,
			expiresInMs,
			checkedIn: session.checkedIn,
			checkedInCount: session.checkedIn.length,
		});
	} catch (err) {
		res.status(500).json({ success: false, message: err.message || "Failed to get OTP" });
	}
};

// @desc  End OTP session (teacher)
export const endSession = async (req, res) => {
	try {
		const session = await OtpSession.findOne({ class: req.params.classId, isActive: true });
		if (!session) return res.status(404).json({ success: false, message: "No active session" });
		if (session.teacher.toString() !== req.user.id) {
			return res.status(403).json({ success: false, message: "Not authorized" });
		}
		session.isActive = false;
		await session.save();
		res.json({ success: true, message: "Session ended", checkedInCount: session.checkedIn.length });
	} catch (err) {
		res.status(500).json({ success: false, message: err.message || "Failed to end session" });
	}
};

// ─── Student routes ───────────────────────────────────────────────────────────

// @desc  Check if an active session exists for a class (student — for UI show/hide)
export const getActiveSession = async (req, res) => {
	try {
		const session = await OtpSession.findOne({ class: req.params.classId, isActive: true });
		res.json({ success: true, hasActiveSession: !!session });
	} catch (err) {
		res.status(500).json({ success: false, message: err.message });
	}
};

// @desc  Student submits OTP + location → marks own attendance as present
// @body  { otp, studentLat, studentLng }
export const checkIn = async (req, res) => {
	try {
		const { otp, studentLat, studentLng } = req.body;

		if (!otp) return res.status(400).json({ success: false, message: "OTP is required" });
		if (studentLat == null || studentLng == null) {
			return res.status(400).json({ success: false, message: "Your location is required to check in" });
		}

		// Find matching active session
		const session = await OtpSession.findOne({ otp, isActive: true });
		if (!session) {
			return res.status(400).json({ success: false, message: "Invalid OTP. Please check the code and try again." });
		}

		// Check OTP not expired
		if (new Date() > session.otpExpiresAt) {
			return res.status(400).json({ success: false, message: "This OTP has expired. Ask your teacher for the new code shown on screen." });
		}

		// Verify the student is enrolled in the course
		const course = await Course.findById(session.course);
		const isEnrolled = course.students.map((s) => s.toString()).includes(req.user.id);
		if (!isEnrolled) {
			return res.status(403).json({ success: false, message: "You are not enrolled in this course" });
		}

		// Check if already checked in
		if (session.checkedIn.map((s) => s.toString()).includes(req.user.id)) {
			return res.status(400).json({ success: false, message: "You have already checked in for this class" });
		}

		// Verify geo-location distance
		const distance = haversineDistance(session.teacherLat, session.teacherLng, studentLat, studentLng);
		if (distance > session.maxDistanceMeters) {
			return res.status(400).json({
				success: false,
				message: `You appear to be outside the classroom (${Math.round(distance)} m away; limit is ${session.maxDistanceMeters} m). Move closer and try again.`,
			});
		}

		// Mark attendance
		await Attendance.findOneAndUpdate(
			{ class: session.class, student: req.user.id },
			{ status: "present", remarks: `OTP check-in (${Math.round(distance)} m from teacher)` },
			{ upsert: true, new: true }
		);

		// Record the check-in
		session.checkedIn.push(req.user.id);
		await session.save();

		res.json({
			success: true,
			message: "You're checked in! Attendance marked as Present.",
			distance: Math.round(distance),
		});
	} catch (err) {
		res.status(500).json({ success: false, message: err.message || "Check-in failed" });
	}
};
