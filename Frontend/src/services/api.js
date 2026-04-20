import axios from "axios";

const API_BASE_URL =
	import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

// Create axios instance
const api = axios.create({
	baseURL: API_BASE_URL,
	headers: {
		"Content-Type": "application/json",
	},
});

// Request interceptor to add auth token
api.interceptors.request.use(
	(config) => {
		const token = localStorage.getItem("token");
		if (token) {
			config.headers.Authorization = `Bearer ${token}`;
		}
		return config;
	},
	(error) => {
		return Promise.reject(error);
	}
);

// Response interceptor for error handling
api.interceptors.response.use(
	(response) => response,
	(error) => {
		if (error.response?.status === 401) {
			// Only redirect to login if we're not already on the login page
			// and if there's a token (meaning it expired)
			const token = localStorage.getItem("token");
			const isLoginPage = window.location.pathname === "/login";

			if (token && !isLoginPage) {
				// Token expired or invalid
				localStorage.removeItem("token");
				localStorage.removeItem("user");
				window.location.href = "/login";
			}
		}
		return Promise.reject(error);
	}
);

// Auth API calls
export const authAPI = {
	register: (data) => api.post("/auth/register", data),
	login: (data) => api.post("/auth/login", data),
	logout: () => api.post("/auth/logout"),
	getProfile: () => api.get("/auth/profile"),
	updateProfile: (data) => api.put("/auth/profile", data),
};

// Resume API calls
export const resumeAPI = {
	uploadResume: (formData) => {
		return api.post("/resumes/upload", formData, {
			headers: {
				"Content-Type": "multipart/form-data",
			},
		});
	},
	getMyResumes: () => api.get("/resumes/my-resumes"),
	getResumeAnalysis: (id) => api.get(`/resumes/${id}`),
	reanalyzeResume: (id) => api.post(`/resumes/${id}/reanalyze`),
	deleteResume: (id) => api.delete(`/resumes/${id}`),
	getUserResumes: (userId) => api.get(`/resumes/user/${userId}`),
};

// User API calls (admin)
export const userAPI = {
	getAllUsers: () => api.get("/users"),
	getStudents: () => api.get("/users/students"),
	getUserById: (id) => api.get(`/users/${id}`),
	updateUserRole: (id, role) => api.put(`/users/${id}/role`, { role }),
	deactivateUser: (id) => api.put(`/users/${id}/deactivate`),
	activateUser: (id) => api.put(`/users/${id}/activate`),
};

// Courses (teacher + student)
export const coursesAPI = {
	create: (data) => api.post("/courses", data),
	getMyCourses: () => api.get("/courses/my-courses"),
	getEnrolled: () => api.get("/courses/enrolled/me"),
	getById: (id) => api.get(`/courses/${id}`),
	update: (id, data) => api.put(`/courses/${id}`, data),
	addStudents: (id, studentIds) => api.post(`/courses/${id}/students`, { studentIds }),
	removeStudent: (courseId, studentId) => api.delete(`/courses/${courseId}/students/${studentId}`),
};

// Classes / schedule
export const classesAPI = {
	create: (data) => api.post("/classes", data),
	createRecurring: (data) => api.post("/classes/recurring", data),
	deleteRecurringGroup: (groupId) => api.delete(`/classes/recurring/${groupId}`),
	getByCourse: (courseId) => api.get(`/classes/course/${courseId}`),
	getMyTimetable: (from, to) => {
		const params = {};
		if (from) params.from = from;
		if (to)   params.to   = to;
		return api.get("/classes/timetable/me", { params });
	},
	update: (id, data) => api.put(`/classes/${id}`, data),
	delete: (id) => api.delete(`/classes/${id}`),
};

// OTP Attendance
export const otpAPI = {
	startSession:     (data)    => api.post("/otp/start", data),
	getCurrentOtp:    (classId) => api.get(`/otp/session/${classId}`),
	endSession:       (classId) => api.delete(`/otp/session/${classId}`),
	hasActiveSession: (classId) => api.get(`/otp/active/${classId}`),
	checkIn:          (data)    => api.post("/otp/check-in", data),
};

// Attendance
export const attendanceAPI = {
	mark: (classId, records) => api.post(`/attendance/class/${classId}`, { records }),
	getByClass: (classId) => api.get(`/attendance/class/${classId}`),
	getMarkedClasses: () => api.get("/attendance/marked-classes"),
	getMyAttendance: () => api.get("/attendance/me"),
};

// Course notes (teacher upload, student download)
export const notesAPI = {
	upload: (courseId, formData) =>
		api.post(`/notes/course/${courseId}`, formData, {
			headers: { "Content-Type": "multipart/form-data" },
		}),
	getByCourse: (courseId) => api.get(`/notes/course/${courseId}`),
	getMyNotes: () => api.get("/notes/my-notes"),
	delete: (id) => api.delete(`/notes/${id}`),
};

// AI Doubt Chat
export const aiAPI = {
	chat: (messages) => api.post("/ai/chat", { messages }),
};

export default api;
