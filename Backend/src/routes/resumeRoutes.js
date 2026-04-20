import express from "express";
import {
	uploadResume,
	getResumeAnalysis,
	getMyResumes,
	getUserResumes,
	deleteResume,
	reanalyzeResume,
} from "../controllers/resumeController.js";
import { protect, authorize } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";

const router = express.Router();

// Upload resume (with file upload middleware)
router.post("/upload", protect, upload.single("resume"), uploadResume);

// Get current user's resumes
router.get("/my-resumes", protect, getMyResumes);

// Get specific resume analysis
router.get("/:id", protect, getResumeAnalysis);

// Re-analyze existing resume
router.post("/:id/reanalyze", protect, reanalyzeResume);

// Delete resume
router.delete("/:id", protect, deleteResume);

// Admin route - get specific user's resumes
router.get(
	"/user/:userId",
	protect,
	authorize("admin", "teacher"),
	getUserResumes
);

export default router;
