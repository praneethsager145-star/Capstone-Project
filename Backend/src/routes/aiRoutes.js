import express from "express";
import { protect } from "../middleware/auth.js";
import { chat } from "../controllers/aiController.js";

const router = express.Router();

// All AI routes require an authenticated user
router.post("/chat", protect, chat);

export default router;
