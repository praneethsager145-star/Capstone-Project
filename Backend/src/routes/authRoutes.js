import express from "express";
import passport from "passport";
import jwt from "jsonwebtoken";
import {
	register,
	login,
	logout,
	getUserProfile,
	updateProfile,
} from "../controllers/authController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

// Public routes
router.post("/register", register);
router.post("/login", login);

// Google OAuth routes
router.get(
	"/google",
	passport.authenticate("google", { scope: ["profile", "email"] })
);

router.get(
	"/google/callback",
	passport.authenticate("google", {
		session: false,
		failureRedirect: "http://localhost:5173/login?error=google_auth_failed",
	}),
	(req, res) => {
		try {
			console.log("Google callback - User:", req.user);

			if (!req.user) {
				console.error("No user found in request");
				return res.redirect(
					"http://localhost:5173/login?error=no_user"
				);
			}

			// Generate JWT token
			const token = jwt.sign(
				{ id: req.user._id },
				process.env.JWT_SECRET,
				{ expiresIn: process.env.JWT_EXPIRE || "30d" }
			);

			console.log("Token generated:", token.substring(0, 20) + "...");
			console.log(
				"Redirecting to:",
				`http://localhost:5173/auth/google/success?token=${token.substring(
					0,
					20
				)}...`
			);

			// Redirect to frontend with token
			res.redirect(
				`http://localhost:5173/auth/google/success?token=${token}`
			);
		} catch (error) {
			console.error("Error in Google callback:", error);
			res.redirect("http://localhost:5173/login?error=server_error");
		}
	}
);

// Protected routes
router.post("/logout", protect, logout);
router.get("/profile", protect, getUserProfile);
router.put("/profile", protect, updateProfile);

export default router;
