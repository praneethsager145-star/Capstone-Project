import Attendance from "../models/Attendance.js";
import Class from "../models/Class.js";
import Course from "../models/Course.js";

// @desc    Mark attendance for a class (teacher) - bulk upsert
export const markAttendance = async (req, res) => {
	try {
		const classDoc = await Class.findById(req.params.classId).populate("course");
		if (!classDoc) {
			return res.status(404).json({ success: false, message: "Class not found" });
		}
		if (classDoc.course.teacher.toString() !== req.user.id) {
			return res.status(403).json({ success: false, message: "Not authorized" });
		}
		const { records } = req.body; // [{ studentId, status, remarks? }]
		if (!Array.isArray(records) || records.length === 0) {
			return res.status(400).json({ success: false, message: "Provide records array" });
		}
		const studentIds = classDoc.course.students.map((s) => s.toString());
		for (const r of records) {
			if (!studentIds.includes(r.studentId)) continue;
			await Attendance.findOneAndUpdate(
				{ class: req.params.classId, student: r.studentId },
				{ status: r.status || "absent", remarks: r.remarks || "" },
				{ upsert: true, new: true }
			);
		}
		const attendance = await Attendance.find({ class: req.params.classId })
			.populate("student", "name email");
		res.json({ success: true, attendance });
	} catch (error) {
		res.status(500).json({
			success: false,
			message: error.message || "Failed to mark attendance",
		});
	}
};

// @desc    Get attendance for a class (teacher)
export const getAttendanceByClass = async (req, res) => {
	try {
		const classDoc = await Class.findById(req.params.classId).populate("course");
		if (!classDoc) {
			return res.status(404).json({ success: false, message: "Class not found" });
		}
		if (classDoc.course.teacher.toString() !== req.user.id) {
			return res.status(403).json({ success: false, message: "Not authorized" });
		}
		const attendance = await Attendance.find({ class: req.params.classId })
			.populate("student", "name email");
		res.json({ success: true, attendance });
	} catch (error) {
		res.status(500).json({
			success: false,
			message: error.message || "Failed to fetch attendance",
		});
	}
};

// @desc    Return a map of classId → attendanceCount for all classes in teacher's courses
export const getMarkedClassIds = async (req, res) => {
	try {
		const courses = await Course.find({ teacher: req.user.id }, { _id: 1 });
		const courseIds = courses.map((c) => c._id);
		const classes   = await Class.find({ course: { $in: courseIds } }, { _id: 1 });
		const classIds  = classes.map((c) => c._id);

		const grouped = await Attendance.aggregate([
			{ $match: { class: { $in: classIds } } },
			{ $group: { _id: "$class", count: { $sum: 1 } } },
		]);

		const markedClasses = {};
		grouped.forEach((g) => { markedClasses[g._id.toString()] = g.count; });

		res.json({ success: true, markedClasses });
	} catch (error) {
		res.status(500).json({ success: false, message: error.message || "Failed to fetch marked classes" });
	}
};

// @desc    Get my attendance as student (for all my classes or by course)
export const getMyAttendance = async (req, res) => {
	try {
		const courses = await Course.find(
			{ students: req.user.id },
			{ _id: 1, name: 1, code: 1 }
		);
		const courseIds = courses.map((c) => c._id);
		const classes = await Class.find({ course: { $in: courseIds } }).populate("course", "name code");
		const classIds = classes.map((c) => c._id);
		const withCourse = await Attendance.find({
			class: { $in: classIds },
			student: req.user.id,
		})
			.populate({ path: "class", populate: { path: "course", select: "name code" } })
			.sort({ createdAt: -1 });
		res.json({ success: true, attendance: withCourse });
	} catch (error) {
		res.status(500).json({
			success: false,
			message: error.message || "Failed to fetch attendance",
		});
	}
};
