import express from "express";
import {
	createClass,
	createRecurringClasses,
	deleteRecurringGroup,
	getClassesByCourse,
	getMyTimetable,
	updateClass,
	deleteClass,
} from "../controllers/classController.js";
import { protect, authorize } from "../middleware/auth.js";

const router = express.Router();

router.use(protect);

// Student: my timetable (must come before /:id to avoid collision)
router.get("/timetable/me", authorize("student"), getMyTimetable);

// Teacher: manage classes/schedule
router.post("/", authorize("teacher"), createClass);
router.post("/recurring", authorize("teacher"), createRecurringClasses);
router.delete("/recurring/:recurringGroupId", authorize("teacher"), deleteRecurringGroup);
router.get("/course/:courseId", authorize("teacher"), getClassesByCourse);
router.put("/:id", authorize("teacher"), updateClass);
router.delete("/:id", authorize("teacher"), deleteClass);

export default router;
