import jwt from "jsonwebtoken";
import User from "../models/User.js";

// Generate JWT Token
const generateToken = (id) => {
	return jwt.sign({ id }, process.env.JWT_SECRET, {
		expiresIn: process.env.JWT_EXPIRE || "7d",
	});
};

// @desc    Register new user
// @route   POST /api/auth/register
// @access  Public
export const register = async (req, res) => {
	try {
		const {
			name,
			email,
			password,
			role,
			institution,
			department,
			phoneNumber,
		} = req.body;

		// Validation
		if (!name || !email || !password) {
			return res.status(400).json({
				success: false,
				message: "Please provide name, email and password",
			});
		}

		if (password.length < 6) {
			return res.status(400).json({
				success: false,
				message: "Password must be at least 6 characters",
			});
		}

		// Check if user already exists
		const userExists = await User.findOne({ email: email.toLowerCase() });

		if (userExists) {
			return res.status(400).json({
				success: false,
				message: "User already exists with this email",
			});
		}

		// Create user
		const user = await User.create({
			name,
			email: email.toLowerCase(),
			password,
			role: role || "student",
			institution,
			department,
			phoneNumber,
		});

		// Generate token
		const token = generateToken(user._id);

		res.status(201).json({
			success: true,
			message: "User registered successfully",
			token,
			user: {
				id: user._id,
				name: user.name,
				email: user.email,
				role: user.role,
				institution: user.institution,
				department: user.department,
			},
		});
	} catch (error) {
		console.error("Register error:", error);
		res.status(500).json({
			success: false,
			message: "Server error during registration",
			error: error.message,
		});
	}
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
export const login = async (req, res) => {
	try {
		const { email, password } = req.body;

		// Validation
		if (!email || !password) {
			return res.status(400).json({
				success: false,
				message: "Please provide email and password",
			});
		}

		// Find user and include password
		const user = await User.findOne({ email: email.toLowerCase() }).select(
			"+password"
		);

		if (!user) {
			return res.status(401).json({
				success: false,
				message: "Invalid credentials",
			});
		}

		// Check if account is active
		if (!user.isActive) {
			return res.status(401).json({
				success: false,
				message:
					"Your account has been deactivated. Please contact support.",
			});
		}

		// Verify password
		const isPasswordMatch = await user.comparePassword(password);

		if (!isPasswordMatch) {
			return res.status(401).json({
				success: false,
				message: "Invalid credentials",
			});
		}

		// Update last login
		user.lastLogin = Date.now();
		await user.save({ validateBeforeSave: false });

		// Generate token
		const token = generateToken(user._id);

		res.json({
			success: true,
			message: "Login successful",
			token,
			user: {
				id: user._id,
				name: user.name,
				email: user.email,
				role: user.role,
				institution: user.institution,
				department: user.department,
				bio: user.bio,
				phoneNumber: user.phoneNumber,
				profilePicture: user.profilePicture,
			},
		});
	} catch (error) {
		console.error("Login error:", error);
		res.status(500).json({
			success: false,
			message: "Server error during login",
			error: error.message,
		});
	}
};

// @desc    Get current user profile
// @route   GET /api/auth/profile
// @access  Private
export const getUserProfile = async (req, res) => {
	try {
		const user = await User.findById(req.user.id).populate("resumes");

		if (!user) {
			return res.status(404).json({
				success: false,
				message: "User not found",
			});
		}

		res.json({
			success: true,
			user: {
				id: user._id,
				name: user.name,
				email: user.email,
				role: user.role,
				institution: user.institution,
				department: user.department,
				bio: user.bio,
				phoneNumber: user.phoneNumber,
				profilePicture: user.profilePicture,
				resumes: user.resumes,
				lastLogin: user.lastLogin,
				createdAt: user.createdAt,
			},
		});
	} catch (error) {
		console.error("Get profile error:", error);
		res.status(500).json({
			success: false,
			message: "Server error fetching profile",
			error: error.message,
		});
	}
};

// @desc    Update user profile
// @route   PUT /api/auth/profile
// @access  Private
export const updateProfile = async (req, res) => {
	try {
		const {
			name,
			bio,
			phoneNumber,
			institution,
			department,
			profilePicture,
		} = req.body;

		const user = await User.findById(req.user.id);

		if (!user) {
			return res.status(404).json({
				success: false,
				message: "User not found",
			});
		}

		// Update fields
		if (name) user.name = name;
		if (bio !== undefined) user.bio = bio;
		if (phoneNumber !== undefined) user.phoneNumber = phoneNumber;
		if (institution !== undefined) user.institution = institution;
		if (department !== undefined) user.department = department;
		if (profilePicture !== undefined) user.profilePicture = profilePicture;

		await user.save();

		res.json({
			success: true,
			message: "Profile updated successfully",
			user: {
				id: user._id,
				name: user.name,
				email: user.email,
				role: user.role,
				institution: user.institution,
				department: user.department,
				bio: user.bio,
				phoneNumber: user.phoneNumber,
				profilePicture: user.profilePicture,
			},
		});
	} catch (error) {
		console.error("Update profile error:", error);
		res.status(500).json({
			success: false,
			message: "Server error updating profile",
			error: error.message,
		});
	}
};

// @desc    Logout user (client-side token removal)
// @route   POST /api/auth/logout
// @access  Private
export const logout = async (req, res) => {
	res.json({
		success: true,
		message: "Logout successful. Please remove token from client.",
	});
};
