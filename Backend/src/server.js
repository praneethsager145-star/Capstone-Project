import dotenv from "dotenv";
// Load environment variables FIRST before any other imports
dotenv.config();

import express from "express";
import helmet from "helmet";
import cors from "cors";
import morgan from "morgan";
import compression from "compression";
import rateLimit from "express-rate-limit";
import session from "express-session";
import connectDB from "./config/database.js";
import passport from "./config/passport.js";
import authRoutes from "./routes/authRoutes.js";
import resumeRoutes from "./routes/resumeRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import courseRoutes from "./routes/courseRoutes.js";
import classRoutes from "./routes/classRoutes.js";
import attendanceRoutes from "./routes/attendanceRoutes.js";
import noteRoutes from "./routes/noteRoutes.js";
import otpRoutes from "./routes/otpRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

// ES6 module __dirname equivalent
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Ensure uploads directories exist
const uploadsDir = path.join(__dirname, "../uploads");
const notesDir = path.join(__dirname, "../uploads/notes");
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });
if (!fs.existsSync(notesDir)) fs.mkdirSync(notesDir, { recursive: true });

// Initialize Express app
const app = express();

// Connect to MongoDB
connectDB();

// Session middleware (required for passport)
app.use(
	session({
		secret: process.env.SESSION_SECRET || "your-secret-key",
		resave: false,
		saveUninitialized: false,
		cookie: {
			secure: process.env.NODE_ENV === "production",
			maxAge: 24 * 60 * 60 * 1000, // 24 hours
		},
	})
);

// Initialize passport
app.use(passport.initialize());
app.use(passport.session());

// Security middleware
app.use(
	helmet({
		crossOriginResourcePolicy: { policy: "cross-origin" },
	})
);

// Rate limiting — only enforce in production to avoid developer frustration
if (process.env.NODE_ENV === "production") {
	// General API limiter — generous enough for normal dashboard usage
	const generalLimiter = rateLimit({
		windowMs: 15 * 60 * 1000,
		max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 500,
		message: { success: false, message: "Too many requests from this IP, please try again later." },
		standardHeaders: true,
		legacyHeaders: false,
	});

	// Strict limiter only on login / register to prevent brute-force
	const authLimiter = rateLimit({
		windowMs: 15 * 60 * 1000,
		max: 20,
		message: { success: false, message: "Too many login attempts, please try again in 15 minutes." },
		standardHeaders: true,
		legacyHeaders: false,
	});

	app.use("/api/", generalLimiter);
	app.use("/api/auth/login",    authLimiter);
	app.use("/api/auth/register", authLimiter);
}

// CORS configuration
const corsOptions = {
	origin: process.env.FRONTEND_URL || "http://localhost:5173",
	credentials: true,
	optionsSuccessStatus: 200,
};

app.use(cors(corsOptions));

// Body parser middleware
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// Compression middleware
app.use(compression());

// Logging middleware (only in development)
if (process.env.NODE_ENV === "development") {
	app.use(morgan("dev"));
}

// Static folder for uploads
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/resumes", resumeRoutes);
app.use("/api/users", userRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/classes", classRoutes);
app.use("/api/attendance", attendanceRoutes);
app.use("/api/notes", noteRoutes);
app.use("/api/otp", otpRoutes);
app.use("/api/ai", aiRoutes);

// Health check endpoint
app.get("/health", (req, res) => {
	res.json({
		success: true,
		message: "Server is running",
		timestamp: new Date().toISOString(),
	});
});

// Root endpoint
app.get("/", (req, res) => {
	res.json({
		success: true,
		message: "Smart Curriculum API Server",
		version: "1.0.0",
		endpoints: {
			auth: "/api/auth",
			resumes: "/api/resumes",
			users: "/api/users",
			health: "/health",
		},
	});
});

// 404 handler
app.use((req, res, next) => {
	res.status(404).json({
		success: false,
		message: `Route not found: ${req.originalUrl}`,
	});
});

// Global error handler
app.use((err, req, res, next) => {
	console.error("Error:", err);

	// Mongoose validation error
	if (err.name === "ValidationError") {
		const errors = Object.values(err.errors).map((e) => e.message);
		return res.status(400).json({
			success: false,
			message: "Validation Error",
			errors,
		});
	}

	// Mongoose duplicate key error
	if (err.code === 11000) {
		return res.status(400).json({
			success: false,
			message: "Duplicate field value entered",
		});
	}

	// JWT errors
	if (err.name === "JsonWebTokenError") {
		return res.status(401).json({
			success: false,
			message: "Invalid token",
		});
	}

	if (err.name === "TokenExpiredError") {
		return res.status(401).json({
			success: false,
			message: "Token expired",
		});
	}

	// Multer errors
	if (err.name === "MulterError") {
		if (err.code === "LIMIT_FILE_SIZE") {
			return res.status(400).json({
				success: false,
				message: "File too large. Maximum size is 5MB",
			});
		}
		return res.status(400).json({
			success: false,
			message: err.message,
		});
	}

	// Default error
	res.status(err.statusCode || 500).json({
		success: false,
		message: err.message || "Server Error",
		...(process.env.NODE_ENV === "development" && { stack: err.stack }),
	});
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
	console.log(`
╔══════════════════════════════════════════════╗
║  🚀 Smart Curriculum API Server              ║
║  📡 Server running on port ${PORT}            ║
║  🌍 Environment: ${process.env.NODE_ENV || "development"}              ║
	║  🔗 Frontend: ${process.env.FRONTEND_URL || "http://localhost:5173"}  ║
╚══════════════════════════════════════════════╝
  `);
});

// Handle unhandled promise rejections
process.on("unhandledRejection", (err) => {
	console.error("Unhandled Promise Rejection:", err);
	// Close server & exit process
	process.exit(1);
});
