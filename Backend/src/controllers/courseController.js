import Course from "../models/Course.js";
import User from "../models/User.js";

// @desc    Create course (teacher)
export const createCourse = async (req, res) => {
	try {
		const { name, code, description, term, semesterStart, semesterEnd } = req.body;
		const course = await Course.create({
			name,
			code,
			description: description || "",
			term: term || "",
			teacher: req.user.id,
			semesterStart: semesterStart || null,
			semesterEnd:   semesterEnd   || null,
		});
		const populated = await Course.findById(course._id).populate("teacher", "name email");
		res.status(201).json({ success: true, course: populated });
	} catch (error) {
		res.status(500).json({
			success: false,
			message: error.message || "Failed to create course",
		});
	}
};

// @desc    Get all courses for current teacher
export const getMyCourses = async (req, res) => {
	try {
		const courses = await Course.find({ teacher: req.user.id })
			.populate("teacher", "name email")
			.populate("students", "name email")
			.sort({ createdAt: -1 });
		res.json({ success: true, courses });
	} catch (error) {
		res.status(500).json({
			success: false,
			message: error.message || "Failed to fetch courses",
		});
	}
};

// @desc    Get single course by ID (teacher owns it)
export const getCourseById = async (req, res) => {
	try {
		const course = await Course.findById(req.params.id)
			.populate("teacher", "name email")
			.populate("students", "name email");
		if (!course) {
			return res.status(404).json({ success: false, message: "Course not found" });
		}
		if (course.teacher._id.toString() !== req.user.id) {
			return res.status(403).json({ success: false, message: "Not authorized" });
		}
		res.json({ success: true, course });
	} catch (error) {
		res.status(500).json({
			success: false,
			message: error.message || "Failed to fetch course",
		});
	}
};

// @desc    Update course (teacher)
export const updateCourse = async (req, res) => {
	try {
		let course = await Course.findById(req.params.id);
		if (!course) {
			return res.status(404).json({ success: false, message: "Course not found" });
		}
		if (course.teacher.toString() !== req.user.id) {
			return res.status(403).json({ success: false, message: "Not authorized" });
		}
		const { name, code, description, term, isActive, semesterStart, semesterEnd } = req.body;
		if (name != null) course.name = name;
		if (code != null) course.code = code;
		if (description != null) course.description = description;
		if (term != null) course.term = term;
		if (typeof isActive === "boolean") course.isActive = isActive;
		if (semesterStart !== undefined) course.semesterStart = semesterStart || null;
		if (semesterEnd   !== undefined) course.semesterEnd   = semesterEnd   || null;
		await course.save();
		course = await Course.findById(course._id).populate("teacher", "name email").populate("students", "name email");
		res.json({ success: true, course });
	} catch (error) {
		res.status(500).json({
			success: false,
			message: error.message || "Failed to update course",
		});
	}
};

// @desc    Add students to course (teacher)
export const addStudentsToCourse = async (req, res) => {
	try {
		const course = await Course.findById(req.params.id);
		if (!course) {
			return res.status(404).json({ success: false, message: "Course not found" });
		}
		if (course.teacher.toString() !== req.user.id) {
			return res.status(403).json({ success: false, message: "Not authorized" });
		}
		const { studentIds } = req.body; // array of user IDs
		if (!Array.isArray(studentIds) || studentIds.length === 0) {
			return res.status(400).json({ success: false, message: "Provide studentIds array" });
		}
		const users = await User.find({ _id: { $in: studentIds }, role: "student" }).select("_id");
		const ids = users.map((u) => u._id);
		const existing = new Set(course.students.map((s) => s.toString()));
		ids.forEach((id) => existing.add(id.toString()));
		course.students = Array.from(existing).map((id) => id);
		await course.save();
		const updated = await Course.findById(course._id).populate("students", "name email");
		res.json({ success: true, course: updated });
	} catch (error) {
		res.status(500).json({
			success: false,
			message: error.message || "Failed to add students",
		});
	}
};

// @desc    Remove student from course (teacher)
export const removeStudentFromCourse = async (req, res) => {
	try {
		const course = await Course.findById(req.params.id);
		if (!course) {
			return res.status(404).json({ success: false, message: "Course not found" });
		}
		if (course.teacher.toString() !== req.user.id) {
			return res.status(403).json({ success: false, message: "Not authorized" });
		}
		const studentId = req.params.studentId;
		course.students = course.students.filter((s) => s.toString() !== studentId);
		await course.save();
		const updated = await Course.findById(course._id).populate("students", "name email");
		res.json({ success: true, course: updated });
	} catch (error) {
		res.status(500).json({
			success: false,
			message: error.message || "Failed to remove student",
		});
	}
};

// @desc    Get courses where current user is student (for timetable)
export const getMyEnrolledCourses = async (req, res) => {
	try {
		const courses = await Course.find({
			students: req.user.id,
			isActive: true,
		})
			.populate("teacher", "name email")
			.sort({ name: 1 });
		res.json({ success: true, courses });
	} catch (error) {
		res.status(500).json({
			success: false,
			message: error.message || "Failed to fetch enrolled courses",
		});
	}
};
