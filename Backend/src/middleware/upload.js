import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Configure storage
const storage = multer.diskStorage({
	destination: function (req, file, cb) {
		cb(null, path.join(__dirname, "../../uploads/resumes"));
	},
	filename: function (req, file, cb) {
		const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
		cb(null, "resume-" + uniqueSuffix + path.extname(file.originalname));
	},
});

// File filter
const fileFilter = (req, file, cb) => {
	const allowedTypes = /pdf|doc|docx/;
	const extname = allowedTypes.test(
		path.extname(file.originalname).toLowerCase()
	);
	const mimetype = allowedTypes.test(file.mimetype);

	if (extname && mimetype) {
		return cb(null, true);
	} else {
		cb(new Error("Only PDF, DOC, and DOCX files are allowed"));
	}
};

// Create multer upload instance for resumes
export const upload = multer({
	storage: storage,
	limits: {
		fileSize: parseInt(process.env.MAX_FILE_SIZE) || 5 * 1024 * 1024, // 5MB default
	},
	fileFilter: fileFilter,
});

// Storage for course notes (PDF, DOC, DOCX, etc.)
const notesStorage = multer.diskStorage({
	destination: function (req, file, cb) {
		cb(null, path.join(__dirname, "../../uploads/notes"));
	},
	filename: function (req, file, cb) {
		const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
		cb(null, "note-" + uniqueSuffix + path.extname(file.originalname));
	},
});

const notesFileFilter = (req, file, cb) => {
	const allowedExt = /\.(pdf|doc|docx|txt|pptx)$/i;
	if (allowedExt.test(file.originalname)) {
		return cb(null, true);
	}
	cb(new Error("Only PDF, DOC, DOCX, TXT, and PPTX files are allowed for notes"));
};

export const uploadNote = multer({
	storage: notesStorage,
	limits: {
		fileSize: parseInt(process.env.MAX_NOTE_SIZE) || 10 * 1024 * 1024, // 10MB default
	},
	fileFilter: notesFileFilter,
});
