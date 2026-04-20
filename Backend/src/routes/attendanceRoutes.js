import express from "express";
import {
	markAttendance,
	getAttendanceByClass,
	getMarkedClassIds,
	getMyAttendance,
} from "../controllers/attendanceController.js";
import { protect, authorize } from "../middleware/auth.js";

const router = express.Router();

router.use(protect);

// Teacher: mark and view attendance
router.post("/class/:classId", authorize("teacher"), markAttendance);
router.get("/class/:classId", authorize("teacher"), getAttendanceByClass);
router.get("/marked-classes", authorize("teacher"), getMarkedClassIds);

// Student: view own attendance
router.get("/me", authorize("student"), getMyAttendance);

export default router;
