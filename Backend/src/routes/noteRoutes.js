import express from "express";
import {
	uploadNote,
	getNotesByCourse,
	getMyNotes,
	deleteNote,
} from "../controllers/noteController.js";
import { protect, authorize } from "../middleware/auth.js";
import { uploadNote as uploadNoteMiddleware } from "../middleware/upload.js";

const router = express.Router();

router.use(protect);

// Teacher: upload and delete notes
router.post(
	"/course/:courseId",
	authorize("teacher"),
	uploadNoteMiddleware.single("file"),
	uploadNote
);
router.get("/course/:courseId", getNotesByCourse); // teacher or enrolled student
router.delete("/:id", authorize("teacher"), deleteNote);

// Student: all notes from enrolled courses
router.get("/my-notes", authorize("student"), getMyNotes);

export default router;
