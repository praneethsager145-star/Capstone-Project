import express from "express";
import User from "../models/User.js";
import { protect, authorize } from "../middleware/auth.js";

const router = express.Router();

// @desc    Get all students (teacher only - for adding to courses)
// @route   GET /api/users/students
// @access  Private/Teacher
router.get("/students", protect, authorize("teacher"), async (req, res) => {
	try {
		const users = await User.find({ role: "student", isActive: true })
			.select("_id name email institution department")
			.sort({ name: 1 });
		res.json({ success: true, count: users.length, users });
	} catch (error) {
		console.error("Get students error:", error);
		res.status(500).json({
			success: false,
			message: "Server error fetching students",
			error: error.message,
		});
	}
});

// @desc    Get all users (admin only)
// @route   GET /api/users
// @access  Private/Admin
router.get("/", protect, authorize("admin"), async (req, res) => {
	try {
		const users = await User.find()
			.select("-password")
			.sort({ createdAt: -1 });

		res.json({
			success: true,
			count: users.length,
			users,
		});
	} catch (error) {
		console.error("Get users error:", error);
		res.status(500).json({
			success: false,
			message: "Server error fetching users",
			error: error.message,
		});
	}
});

// @desc    Get user by ID (admin/teacher)
// @route   GET /api/users/:id
// @access  Private/Admin/Teacher
router.get("/:id", protect, authorize("admin", "teacher"), async (req, res) => {
	try {
		const user = await User.findById(req.params.id)
			.select("-password")
			.populate("resumes");

		if (!user) {
			return res.status(404).json({
				success: false,
				message: "User not found",
			});
		}

		res.json({
			success: true,
			user,
		});
	} catch (error) {
		console.error("Get user error:", error);
		res.status(500).json({
			success: false,
			message: "Server error fetching user",
			error: error.message,
		});
	}
});

// @desc    Update user role (admin only)
// @route   PUT /api/users/:id/role
// @access  Private/Admin
router.put("/:id/role", protect, authorize("admin"), async (req, res) => {
	try {
		const { role } = req.body;

		if (!["student", "teacher", "admin"].includes(role)) {
			return res.status(400).json({
				success: false,
				message: "Invalid role. Must be student, teacher, or admin",
			});
		}

		const user = await User.findById(req.params.id);

		if (!user) {
			return res.status(404).json({
				success: false,
				message: "User not found",
			});
		}

		user.role = role;
		await user.save();

		res.json({
			success: true,
			message: "User role updated successfully",
			user: {
				id: user._id,
				name: user.name,
				email: user.email,
				role: user.role,
			},
		});
	} catch (error) {
		console.error("Update user role error:", error);
		res.status(500).json({
			success: false,
			message: "Server error updating user role",
			error: error.message,
		});
	}
});

// @desc    Deactivate user (admin only)
// @route   PUT /api/users/:id/deactivate
// @access  Private/Admin
router.put("/:id/deactivate", protect, authorize("admin"), async (req, res) => {
	try {
		const user = await User.findById(req.params.id);

		if (!user) {
			return res.status(404).json({
				success: false,
				message: "User not found",
			});
		}

		user.isActive = false;
		await user.save();

		res.json({
			success: true,
			message: "User deactivated successfully",
		});
	} catch (error) {
		console.error("Deactivate user error:", error);
		res.status(500).json({
			success: false,
			message: "Server error deactivating user",
			error: error.message,
		});
	}
});

// @desc    Activate user (admin only)
// @route   PUT /api/users/:id/activate
// @access  Private/Admin
router.put("/:id/activate", protect, authorize("admin"), async (req, res) => {
	try {
		const user = await User.findById(req.params.id);

		if (!user) {
			return res.status(404).json({
				success: false,
				message: "User not found",
			});
		}

		user.isActive = true;
		await user.save();

		res.json({
			success: true,
			message: "User activated successfully",
		});
	} catch (error) {
		console.error("Activate user error:", error);
		res.status(500).json({
			success: false,
			message: "Server error activating user",
			error: error.message,
		});
	}
});

export default router;
