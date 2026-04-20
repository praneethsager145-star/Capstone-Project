import express from "express";
import {
	createCourse,
	getMyCourses,
	getCourseById,
	updateCourse,
	addStudentsToCourse,
	removeStudentFromCourse,
	getMyEnrolledCourses,
} from "../controllers/courseController.js";
import { protect, authorize } from "../middleware/auth.js";

const router = express.Router();

router.use(protect);

// Teacher: create and manage courses
router.post("/", authorize("teacher"), createCourse);
router.get("/my-courses", authorize("teacher"), getMyCourses);
router.get("/enrolled/me", authorize("student"), getMyEnrolledCourses);
router.get("/:id", authorize("teacher"), getCourseById);
router.put("/:id", authorize("teacher"), updateCourse);
router.post("/:id/students", authorize("teacher"), addStudentsToCourse);
router.delete("/:id/students/:studentId", authorize("teacher"), removeStudentFromCourse);

export default router;
