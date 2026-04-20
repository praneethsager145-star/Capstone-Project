import Class from "../models/Class.js";
import Course from "../models/Course.js";
import { randomUUID } from "crypto";

// @desc    Create scheduled class (teacher)
export const createClass = async (req, res) => {
	try {
		const { courseId, date, startTime, endTime, topic, room } = req.body;
		const course = await Course.findById(courseId);
		if (!course) {
			return res.status(404).json({ success: false, message: "Course not found" });
		}
		if (course.teacher.toString() !== req.user.id) {
			return res.status(403).json({ success: false, message: "Not authorized" });
		}
		const classDoc = await Class.create({
			course: courseId,
			date: new Date(date),
			startTime: startTime || "09:00",
			endTime: endTime || "10:00",
			topic: topic || "",
			room: room || "",
		});
		const populated = await Class.findById(classDoc._id).populate("course", "name code");
		res.status(201).json({ success: true, class: populated });
	} catch (error) {
		res.status(500).json({
			success: false,
			message: error.message || "Failed to create class",
		});
	}
};

// @desc    Get classes for a course (teacher)
export const getClassesByCourse = async (req, res) => {
	try {
		const course = await Course.findById(req.params.courseId);
		if (!course) {
			return res.status(404).json({ success: false, message: "Course not found" });
		}
		if (course.teacher.toString() !== req.user.id) {
			return res.status(403).json({ success: false, message: "Not authorized" });
		}
		const classes = await Class.find({ course: req.params.courseId })
			.populate("course", "name code")
			.sort({ date: 1, startTime: 1 });
		res.json({ success: true, classes });
	} catch (error) {
		res.status(500).json({
			success: false,
			message: error.message || "Failed to fetch classes",
		});
	}
};

// @desc    Get timetable for current user (student): classes from enrolled courses
export const getMyTimetable = async (req, res) => {
	try {
		const courses = await Course.find(
			{ students: req.user.id, isActive: true },
			{ _id: 1 }
		);
		const courseIds = courses.map((c) => c._id);

		// Default: from today, all future classes (no upper limit unless specified)
		const from = req.query.from ? new Date(req.query.from) : new Date();
		from.setHours(0, 0, 0, 0);
		const query = { course: { $in: courseIds }, date: { $gte: from } };
		if (req.query.to) query.date.$lte = new Date(req.query.to);

		const classes = await Class.find(query)
			.populate("course", "name code")
			.sort({ date: 1, startTime: 1 });
		res.json({ success: true, classes });
	} catch (error) {
		res.status(500).json({
			success: false,
			message: error.message || "Failed to fetch timetable",
		});
	}
};

// @desc    Update class (teacher)
export const updateClass = async (req, res) => {
	try {
		const classDoc = await Class.findById(req.params.id).populate("course");
		if (!classDoc) {
			return res.status(404).json({ success: false, message: "Class not found" });
		}
		if (classDoc.course.teacher.toString() !== req.user.id) {
			return res.status(403).json({ success: false, message: "Not authorized" });
		}
		const { date, startTime, endTime, topic, room } = req.body;
		if (date != null) classDoc.date = new Date(date);
		if (startTime != null) classDoc.startTime = startTime;
		if (endTime != null) classDoc.endTime = endTime;
		if (topic != null) classDoc.topic = topic;
		if (room != null) classDoc.room = room;
		await classDoc.save();
		const updated = await Class.findById(classDoc._id).populate("course", "name code");
		res.json({ success: true, class: updated });
	} catch (error) {
		res.status(500).json({
			success: false,
			message: error.message || "Failed to update class",
		});
	}
};

// @desc    Create recurring weekly classes for a course (teacher)
// body: { courseId, daysOfWeek: [0-6], startTime, endTime, topic, room }
// Uses course.semesterStart / semesterEnd as the date window
export const createRecurringClasses = async (req, res) => {
	try {
		const { courseId, daysOfWeek, startTime, endTime, topic, room } = req.body;

		if (!Array.isArray(daysOfWeek) || daysOfWeek.length === 0) {
			return res.status(400).json({ success: false, message: "Select at least one day of the week" });
		}

		const course = await Course.findById(courseId);
		if (!course) {
			return res.status(404).json({ success: false, message: "Course not found" });
		}
		if (course.teacher.toString() !== req.user.id) {
			return res.status(403).json({ success: false, message: "Not authorized" });
		}
		if (!course.semesterStart || !course.semesterEnd) {
			return res.status(400).json({
				success: false,
				message: "Set the semester start and end dates on the course before generating a weekly schedule",
			});
		}

		const start = new Date(course.semesterStart);
		const end   = new Date(course.semesterEnd);
		start.setHours(0, 0, 0, 0);
		end.setHours(23, 59, 59, 999);

		if (start >= end) {
			return res.status(400).json({ success: false, message: "Semester end must be after start" });
		}

		// Generate all matching dates
		const recurringGroupId = randomUUID();
		const docs = [];
		const cur = new Date(start);

		while (cur <= end) {
			const dow = cur.getDay(); // 0 = Sun, 1 = Mon … 6 = Sat
			if (daysOfWeek.map(Number).includes(dow)) {
				docs.push({
					course: courseId,
					date: new Date(cur),
					startTime: startTime || "09:00",
					endTime:   endTime   || "10:00",
					topic: topic || "",
					room:  room  || "",
					recurringGroupId,
				});
			}
			cur.setDate(cur.getDate() + 1);
		}

		if (docs.length === 0) {
			return res.status(400).json({ success: false, message: "No matching dates found for the selected days within the semester range" });
		}

		await Class.insertMany(docs);
		const inserted = await Class.find({ recurringGroupId })
			.populate("course", "name code")
			.sort({ date: 1 });

		res.status(201).json({
			success: true,
			count: inserted.length,
			recurringGroupId,
			classes: inserted,
		});
	} catch (error) {
		res.status(500).json({ success: false, message: error.message || "Failed to create recurring classes" });
	}
};

// @desc    Delete all classes in a recurring group (teacher)
export const deleteRecurringGroup = async (req, res) => {
	try {
		const { recurringGroupId } = req.params;
		// Find one to verify ownership
		const sample = await Class.findOne({ recurringGroupId }).populate("course");
		if (!sample) {
			return res.status(404).json({ success: false, message: "Recurring group not found" });
		}
		if (sample.course.teacher.toString() !== req.user.id) {
			return res.status(403).json({ success: false, message: "Not authorized" });
		}
		const { deletedCount } = await Class.deleteMany({ recurringGroupId });
		res.json({ success: true, message: `Deleted ${deletedCount} classes` });
	} catch (error) {
		res.status(500).json({ success: false, message: error.message || "Failed to delete recurring group" });
	}
};

// @desc    Delete class (teacher)
export const deleteClass = async (req, res) => {
	try {
		const classDoc = await Class.findById(req.params.id).populate("course");
		if (!classDoc) {
			return res.status(404).json({ success: false, message: "Class not found" });
		}
		if (classDoc.course.teacher.toString() !== req.user.id) {
			return res.status(403).json({ success: false, message: "Not authorized" });
		}
		await Class.findByIdAndDelete(req.params.id);
		res.json({ success: true, message: "Class deleted" });
	} catch (error) {
		res.status(500).json({
			success: false,
			message: error.message || "Failed to delete class",
		});
	}
};
