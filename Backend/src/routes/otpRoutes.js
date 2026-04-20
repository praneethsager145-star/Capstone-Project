import express from "express";
import {
	startSession,
	getCurrentOtp,
	endSession,
	getActiveSession,
	checkIn,
} from "../controllers/otpAttendanceController.js";
import { protect, authorize } from "../middleware/auth.js";

const router = express.Router();

router.use(protect);

// Teacher: manage sessions
router.post("/start", authorize("teacher"), startSession);
router.get("/session/:classId", authorize("teacher"), getCurrentOtp);
router.delete("/session/:classId", authorize("teacher"), endSession);

// Student: check-in
router.get("/active/:classId", authorize("student"), getActiveSession);
router.post("/check-in", authorize("student"), checkIn);

export default router;
