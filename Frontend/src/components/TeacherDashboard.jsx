import { useState, useEffect, useRef } from "react";
import { coursesAPI, classesAPI, attendanceAPI, notesAPI, userAPI, otpAPI } from "../services/api";
import AiDoubtChat from "./AiDoubtChat";

// ─── Shared UI primitives ───────────────────────────────────────────────────
const Icon = ({ d, className = "w-5 h-5" }) => (
	<svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
		<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d={d} />
	</svg>
);

const ICONS = {
	book:       "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253",
	users:      "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z",
	calendar:   "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
	check:      "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4",
	file:       "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
	plus:       "M12 4v16m8-8H4",
	chevDown:   "M19 9l-7 7-7-7",
	close:      "M6 18L18 6M6 6l12 12",
	upload:     "M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12",
	download:   "M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4",
	trash:      "M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16",
	clock:      "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
	trend:      "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6",
	info:       "M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
	check2:     "M5 13l4 4L19 7",
	room:       "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4",
};

const StatCard = ({ label, value, sub, icon, color }) => {
	const colors = {
		violet: { bg: "bg-violet-50",  text: "text-violet-600",  iconBg: "bg-violet-100",  val: "text-violet-700"  },
		sky:    { bg: "bg-sky-50",     text: "text-sky-600",     iconBg: "bg-sky-100",     val: "text-sky-700"     },
		amber:  { bg: "bg-amber-50",   text: "text-amber-600",   iconBg: "bg-amber-100",   val: "text-amber-700"   },
		emerald:{ bg: "bg-emerald-50", text: "text-emerald-600", iconBg: "bg-emerald-100", val: "text-emerald-700" },
	};
	const c = colors[color] || colors.violet;
	return (
		<div className={`rounded-2xl ${c.bg} p-5 border border-white shadow-sm`}>
			<div className="flex items-center justify-between mb-3">
				<div className={`w-10 h-10 rounded-xl ${c.iconBg} flex items-center justify-center`}>
					<Icon d={ICONS[icon]} className={`w-5 h-5 ${c.text}`} />
				</div>
				<Icon d={ICONS.trend} className={`w-4 h-4 ${c.text} opacity-50`} />
			</div>
			<div className={`text-2xl font-bold ${c.val}`}>{value}</div>
			<div className="text-sm font-medium text-slate-600 mt-0.5">{label}</div>
			{sub && <div className="text-xs text-slate-400 mt-1">{sub}</div>}
		</div>
	);
};

const Badge = ({ status }) => {
	const map = {
		present: "bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200",
		absent:  "bg-red-100 text-red-700 ring-1 ring-red-200",
		late:    "bg-amber-100 text-amber-700 ring-1 ring-amber-200",
	};
	return (
		<span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize ${map[status] || "bg-slate-100 text-slate-600"}`}>
			{status}
		</span>
	);
};

const Modal = ({ open, onClose, title, subtitle, children, footer }) => {
	if (!open) return null;
	return (
		<div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4">
			<div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
			<div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col z-10 border border-slate-200">
				<div className="flex items-start justify-between p-6 border-b border-slate-100">
					<div>
						<h3 className="text-lg font-bold text-slate-900">{title}</h3>
						{subtitle && <p className="text-sm text-slate-500 mt-0.5">{subtitle}</p>}
					</div>
					<button onClick={onClose} className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600">
						<Icon d={ICONS.close} className="w-5 h-5" />
					</button>
				</div>
				<div className="flex-1 overflow-y-auto p-6">{children}</div>
				{footer && <div className="p-6 border-t border-slate-100 bg-slate-50/50">{footer}</div>}
			</div>
		</div>
	);
};

const Toast = ({ message, type = "success", onClose }) => {
	if (!message) return null;
	const s = type === "success"
		? "bg-emerald-50 border-emerald-200 text-emerald-800"
		: "bg-red-50 border-red-200 text-red-800";
	return (
		<div className={`fixed top-4 right-4 z-[9999] flex items-center gap-3 px-4 py-3 rounded-xl border shadow-lg ${s} max-w-sm`}>
			<Icon d={type === "success" ? ICONS.check2 : ICONS.info} className="w-4 h-4 flex-shrink-0" />
			<span className="text-sm font-medium">{message}</span>
			<button onClick={onClose} className="ml-2 opacity-60 hover:opacity-100">
				<Icon d={ICONS.close} className="w-4 h-4" />
			</button>
		</div>
	);
};

const EmptyState = ({ icon, title, desc, action }) => (
	<div className="flex flex-col items-center justify-center py-16 text-center">
		<div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mb-4">
			<Icon d={ICONS[icon]} className="w-8 h-8 text-slate-400" />
		</div>
		<h3 className="text-base font-semibold text-slate-700 mb-1">{title}</h3>
		<p className="text-sm text-slate-500 mb-4 max-w-xs">{desc}</p>
		{action}
	</div>
);

const Spinner = () => (
	<div className="flex items-center justify-center py-16">
		<div className="w-8 h-8 border-3 border-violet-200 border-t-violet-600 rounded-full animate-spin" />
	</div>
);

// ─── Main component ─────────────────────────────────────────────────────────
export default function TeacherDashboard({ user, activeTab }) {
	const [courses, setCourses]           = useState([]);
	const [students, setStudents]         = useState([]);
	const [loading, setLoading]           = useState(true);
	const [toast, setToast]               = useState(null);

	// Modals
	const [createCourseOpen, setCreateCourseOpen] = useState(false);
	const [courseDetailOpen, setCourseDetailOpen] = useState(false);
	const [activeCourse, setActiveCourse]         = useState(null);
	const [courseTab, setCourseTab]               = useState("students");

	const [classesByCourse, setClassesByCourse] = useState({});
	const [notesByCourse, setNotesByCourse]     = useState({});

	// Attendance modal
	const [attendanceModal, setAttendanceModal]   = useState({ open: false, classItem: null });
	const [attendanceRecords, setAttendanceRecords] = useState([]);
	const [attendanceSaving, setAttendanceSaving] = useState(false);
	// classId → count of attendance records already saved
	const [markedClassIds, setMarkedClassIds] = useState({});

	// OTP attendance session
	const [otpModal, setOtpModal] = useState({ open: false, classItem: null });
	const [otpSession, setOtpSession] = useState(null); // { otp, expiresInMs, otpExpiresAt, checkedIn, checkedInCount }
	const [otpStarting, setOtpStarting] = useState(false);
	const [activeOtpClassIds, setActiveOtpClassIds] = useState(new Set()); // classIds with running sessions

	// Schedule tab state
	const [allClasses, setAllClasses] = useState([]);
	const [scheduleLoading, setScheduleLoading] = useState(false);

	// Notes tab state
	const [allNotes, setAllNotes] = useState([]);
	const [notesLoading, setNotesLoading] = useState(false);
	const [noteFilterCourse, setNoteFilterCourse] = useState("all");

	// Forms
	const [newCourse, setNewCourse] = useState({ name: "", code: "", description: "", term: "", semesterStart: "", semesterEnd: "" });
	const [scheduleForm, setScheduleForm] = useState({ date: "", startTime: "09:00", endTime: "10:00", topic: "", room: "" });
	const [weeklyForm, setWeeklyForm]     = useState({ courseId: "", daysOfWeek: [], startTime: "09:00", endTime: "10:00", topic: "", room: "" });
	const [scheduleMode, setScheduleMode]           = useState("single"); // "single" | "weekly"
	const [scheduleFilterCourse, setScheduleFilterCourse] = useState("all");
	const [noteForm, setNoteForm] = useState({ title: "", description: "", file: null, courseId: "" });
	const [submitting, setSubmitting] = useState(false);

	const fileInputRef = useRef(null);

	const showToast = (msg, type = "success") => {
		setToast({ msg, type });
		setTimeout(() => setToast(null), 3500);
	};

	useEffect(() => {
		fetchCourses();
		fetchStudents();
	}, []);

	useEffect(() => {
		if (activeTab === "schedule") fetchAllClasses();
		if (activeTab === "notes")    fetchAllNotes();
	}, [activeTab, courses]);

	useEffect(() => {
		if (activeCourse) {
			loadCourseData(activeCourse._id);
		}
	}, [activeCourse]);

	const refreshMarkedClassIds = async () => {
		try {
			const res = await attendanceAPI.getMarkedClasses();
			setMarkedClassIds(res.data.markedClasses || {});
		} catch { /* non-critical */ }
	};

	const fetchCourses = async () => {
		try {
			setLoading(true);
			const res = await coursesAPI.getMyCourses();
			setCourses(res.data.courses || []);
		} catch {
			showToast("Failed to load courses", "error");
		} finally {
			setLoading(false);
		}
		refreshMarkedClassIds();
	};

	const fetchStudents = async () => {
		try {
			const res = await userAPI.getStudents();
			setStudents(res.data.users || []);
		} catch { setStudents([]); }
	};

	const fetchAllClasses = async () => {
		if (!courses.length) return;
		setScheduleLoading(true);
		try {
			const [classResults] = await Promise.all([
				Promise.all(courses.map((c) => classesAPI.getByCourse(c._id))),
				refreshMarkedClassIds(),
			]);
			const all = classResults.flatMap((r) => r.data.classes || []);
			all.sort((a, b) => new Date(a.date) - new Date(b.date));
			setAllClasses(all);
		} catch { setAllClasses([]); }
		setScheduleLoading(false);
	};

	const fetchAllNotes = async () => {
		if (!courses.length) return;
		setNotesLoading(true);
		try {
			const results = await Promise.all(courses.map((c) => notesAPI.getByCourse(c._id)));
			const all = results.flatMap((r) => r.data.notes || []);
			all.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
			setAllNotes(all);
		} catch { setAllNotes([]); }
		setNotesLoading(false);
	};

	const loadCourseData = async (id) => {
		const [classRes, noteRes] = await Promise.allSettled([
			classesAPI.getByCourse(id),
			notesAPI.getByCourse(id),
		]);
		setClassesByCourse((p) => ({ ...p, [id]: classRes.status === "fulfilled" ? classRes.value.data.classes || [] : [] }));
		setNotesByCourse((p)   => ({ ...p, [id]: noteRes.status  === "fulfilled" ? noteRes.value.data.notes   || [] : [] }));
	};

	const openCourseDetail = (course) => {
		setActiveCourse(course);
		setCourseTab("students");
		setCourseDetailOpen(true);
	};

	// ── Course creation ──────────────────────────────────────────────────────
	const handleCreateCourse = async (e) => {
		e.preventDefault();
		setSubmitting(true);
		try {
			await coursesAPI.create(newCourse);
			showToast("Course created successfully!");
			setNewCourse({ name: "", code: "", description: "", term: "", semesterStart: "", semesterEnd: "" });
			setCreateCourseOpen(false);
			fetchCourses();
		} catch (err) {
			showToast(err.response?.data?.message || "Failed to create course", "error");
		} finally { setSubmitting(false); }
	};

	// ── Add students ─────────────────────────────────────────────────────────
	const handleAddStudents = async (courseId, studentIds) => {
		if (!studentIds?.length) return;
		setSubmitting(true);
		try {
			await coursesAPI.addStudents(courseId, studentIds);
			showToast("Students added!");
			await fetchCourses();
			const updated = (await coursesAPI.getMyCourses()).data.courses.find((c) => c._id === courseId);
			if (updated) setActiveCourse(updated);
		} catch (err) {
			showToast(err.response?.data?.message || "Failed to add students", "error");
		} finally { setSubmitting(false); }
	};

	const handleRemoveStudent = async (courseId, studentId) => {
		try {
			await coursesAPI.removeStudent(courseId, studentId);
			showToast("Student removed");
			await fetchCourses();
			const updated = (await coursesAPI.getMyCourses()).data.courses.find((c) => c._id === courseId);
			if (updated) setActiveCourse(updated);
		} catch (err) {
			showToast(err.response?.data?.message || "Failed to remove student", "error");
		}
	};

	// ── Schedule class ───────────────────────────────────────────────────────
	const handleScheduleClass = async (e, courseId) => {
		e.preventDefault();
		setSubmitting(true);
		try {
			await classesAPI.create({ courseId, ...scheduleForm });
			showToast("Class scheduled!");
			setScheduleForm({ date: "", startTime: "09:00", endTime: "10:00", topic: "", room: "" });
			await loadCourseData(courseId);
			if (activeTab === "schedule") fetchAllClasses();
		} catch (err) {
			showToast(err.response?.data?.message || "Failed to schedule class", "error");
		} finally { setSubmitting(false); }
	};

	const handleDeleteClass = async (classId, courseId) => {
		try {
			await classesAPI.delete(classId);
			showToast("Class deleted");
			await loadCourseData(courseId);
			if (activeTab === "schedule") fetchAllClasses();
		} catch (err) {
			showToast(err.response?.data?.message || "Failed to delete class", "error");
		}
	};

	// ── Attendance ───────────────────────────────────────────────────────────
	const openAttendanceModal = async (classItem) => {
		const course = courses.find((c) => c._id === (classItem.course?._id || classItem.course));
		const stuList = (course?.students || []).map((s) => ({ _id: s._id, name: s.name, email: s.email }));
		let isEdit = false;
		try {
			const res = await attendanceAPI.getByClass(classItem._id);
			const existing = res.data.attendance || [];
			isEdit = existing.length > 0;
			setAttendanceRecords(stuList.map((s) => {
				const found = existing.find((a) => (a.student?._id || a.student) === s._id);
				return { studentId: s._id, name: s.name, email: s.email, status: found?.status || "absent", remarks: found?.remarks || "" };
			}));
			// Keep markedClassIds in sync
			if (isEdit) {
				setMarkedClassIds((p) => ({ ...p, [classItem._id]: existing.length }));
			}
		} catch {
			setAttendanceRecords(stuList.map((s) => ({ studentId: s._id, name: s.name, email: s.email, status: "absent", remarks: "" })));
		}
		setAttendanceModal({ open: true, classItem, isEdit });
	};

	const handleSaveAttendance = async () => {
		setAttendanceSaving(true);
		try {
			const res = await attendanceAPI.mark(
				attendanceModal.classItem._id,
				attendanceRecords.map(({ studentId, status, remarks }) => ({ studentId, status, remarks }))
			);
			const count = (res.data.attendance || []).length;
			setMarkedClassIds((p) => ({ ...p, [attendanceModal.classItem._id]: count }));
			showToast(attendanceModal.isEdit ? "Attendance updated!" : "Attendance saved!");
			setAttendanceModal({ open: false, classItem: null });
		} catch (err) {
			showToast(err.response?.data?.message || "Failed to save attendance", "error");
		} finally { setAttendanceSaving(false); }
	};

	const setAttStatus = (i, status) => {
		setAttendanceRecords((p) => { const n = [...p]; n[i] = { ...n[i], status }; return n; });
	};

	// ── Weekly recurring schedule ────────────────────────────────────────────
	const handleCreateRecurring = async (e, courseId) => {
		e?.preventDefault();
		const cid = courseId || weeklyForm.courseId;
		if (!cid) { showToast("Select a course", "error"); return; }
		if (!weeklyForm.daysOfWeek.length) { showToast("Select at least one day", "error"); return; }
		setSubmitting(true);
		try {
			const res = await classesAPI.createRecurring({
				courseId: cid,
				daysOfWeek: weeklyForm.daysOfWeek,
				startTime:  weeklyForm.startTime,
				endTime:    weeklyForm.endTime,
				topic:      weeklyForm.topic,
				room:       weeklyForm.room,
			});
			showToast(`${res.data.count} classes generated!`);
			setWeeklyForm({ courseId: "", daysOfWeek: [], startTime: "09:00", endTime: "10:00", topic: "", room: "" });
			await loadCourseData(cid);
			if (activeTab === "schedule") fetchAllClasses();
		} catch (err) {
			showToast(err.response?.data?.message || "Failed to generate schedule", "error");
		} finally { setSubmitting(false); }
	};

	const handleDeleteRecurringGroup = async (groupId, courseId) => {
		try {
			await classesAPI.deleteRecurringGroup(groupId);
			showToast("Recurring schedule deleted");
			await loadCourseData(courseId);
			if (activeTab === "schedule") fetchAllClasses();
		} catch (err) {
			showToast(err.response?.data?.message || "Failed to delete group", "error");
		}
	};

	const handleSaveSemesterDates = async (courseId, semesterStart, semesterEnd) => {
		try {
			await coursesAPI.update(courseId, { semesterStart, semesterEnd });
			showToast("Semester dates saved!");
			await fetchCourses();
			const updated = (await coursesAPI.getMyCourses()).data.courses.find((c) => c._id === courseId);
			if (updated) setActiveCourse(updated);
		} catch (err) {
			showToast(err.response?.data?.message || "Failed to save semester dates", "error");
		}
	};

	const toggleDay = (day) => {
		setWeeklyForm((p) => ({
			...p,
			daysOfWeek: p.daysOfWeek.includes(day) ? p.daysOfWeek.filter((d) => d !== day) : [...p.daysOfWeek, day],
		}));
	};

	// ── OTP Attendance ───────────────────────────────────────────────────────
	const handleStartOtpSession = (classItem) => {
		if (!navigator.geolocation) {
			showToast("Geolocation is not supported by your browser", "error");
			return;
		}
		setOtpStarting(true);
		navigator.geolocation.getCurrentPosition(
			async (pos) => {
				try {
					const res = await otpAPI.startSession({
						classId: classItem._id,
						teacherLat: pos.coords.latitude,
						teacherLng: pos.coords.longitude,
					});
					setOtpSession(res.data.session);
					setActiveOtpClassIds((p) => new Set([...p, classItem._id]));
					setOtpModal({ open: true, classItem });
				} catch (err) {
					showToast(err.response?.data?.message || "Failed to start session", "error");
				} finally { setOtpStarting(false); }
			},
			(err) => {
				setOtpStarting(false);
				showToast(`Location access denied: ${err.message}. Please allow location access.`, "error");
			},
			{ enableHighAccuracy: true, timeout: 10000 }
		);
	};

	const handleEndOtpSession = async (classId) => {
		try {
			await otpAPI.endSession(classId);
			setActiveOtpClassIds((p) => { const n = new Set(p); n.delete(classId); return n; });
			setOtpModal({ open: false, classItem: null });
			setOtpSession(null);
			showToast("OTP session ended");
			refreshMarkedClassIds();
		} catch (err) {
			showToast(err.response?.data?.message || "Failed to end session", "error");
		}
	};

	// ── Notes ────────────────────────────────────────────────────────────────
	const handleUploadNote = async (e) => {
		e.preventDefault();
		if (!noteForm.file || !noteForm.courseId) { showToast("Select a course and file", "error"); return; }
		setSubmitting(true);
		try {
			const fd = new FormData();
			fd.append("file", noteForm.file);
			fd.append("title", noteForm.title || noteForm.file.name);
			if (noteForm.description) fd.append("description", noteForm.description);
			await notesAPI.upload(noteForm.courseId, fd);
			showToast("Note uploaded and shared!");
			setNoteForm({ title: "", description: "", file: null, courseId: "" });
			if (fileInputRef.current) fileInputRef.current.value = "";
			await fetchAllNotes();
			await loadCourseData(noteForm.courseId);
		} catch (err) {
			showToast(err.response?.data?.message || "Failed to upload note", "error");
		} finally { setSubmitting(false); }
	};

	const handleDeleteNote = async (noteId) => {
		try {
			await notesAPI.delete(noteId);
			showToast("Note deleted");
			fetchAllNotes();
		} catch (err) {
			showToast(err.response?.data?.message || "Failed to delete note", "error");
		}
	};

	// ── Computed stats ───────────────────────────────────────────────────────
	const totalStudents = [...new Set(courses.flatMap((c) => (c.students || []).map((s) => s._id || s)))].length;
	const totalClasses  = allClasses.length;
	const today = new Date(); today.setHours(0,0,0,0);
	const todayClasses  = allClasses.filter((c) => { const d = new Date(c.date); d.setHours(0,0,0,0); return d.getTime() === today.getTime(); });
	const upcomingToday = todayClasses;

	const formatDate = (d) => new Date(d).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
	const formatTime = (t) => {
		if (!t) return "";
		const [h, m] = t.split(":");
		const hr = parseInt(h, 10);
		return `${hr > 12 ? hr - 12 : hr || 12}:${m} ${hr >= 12 ? "PM" : "AM"}`;
	};

	const COURSE_COLORS = [
		{ bg: "bg-violet-100", text: "text-violet-700", border: "border-violet-200", dot: "bg-violet-500", gradient: "from-violet-500 to-indigo-500" },
		{ bg: "bg-sky-100",    text: "text-sky-700",    border: "border-sky-200",    dot: "bg-sky-500",    gradient: "from-sky-500 to-cyan-500" },
		{ bg: "bg-emerald-100",text: "text-emerald-700",border: "border-emerald-200",dot: "bg-emerald-500",gradient: "from-emerald-500 to-teal-500" },
		{ bg: "bg-amber-100",  text: "text-amber-700",  border: "border-amber-200",  dot: "bg-amber-500",  gradient: "from-amber-500 to-orange-500" },
		{ bg: "bg-pink-100",   text: "text-pink-700",   border: "border-pink-200",   dot: "bg-pink-500",   gradient: "from-pink-500 to-rose-500" },
		{ bg: "bg-indigo-100", text: "text-indigo-700", border: "border-indigo-200", dot: "bg-indigo-500", gradient: "from-indigo-500 to-blue-500" },
	];
	const courseColor = (id) => COURSE_COLORS[courses.findIndex((c) => c._id === id) % COURSE_COLORS.length] || COURSE_COLORS[0];

	// ═══════════════════════════════════════════════════════════════════════
	// ── OVERVIEW TAB ──────────────────────────────────────────────────────
	// ═══════════════════════════════════════════════════════════════════════
	if (activeTab === "overview") return (
		<div className="space-y-6">
			<Toast message={toast?.msg} type={toast?.type} onClose={() => setToast(null)} />

			{/* Header */}
			<div>
				<h2 className="text-2xl font-bold text-slate-900">Good {new Date().getHours() < 12 ? "morning" : new Date().getHours() < 17 ? "afternoon" : "evening"}, {user?.name?.split(" ")[0]} 👋</h2>
				<p className="text-slate-500 mt-1">Here's what's happening across your courses today.</p>
			</div>

			{/* Stats */}
			<div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
				<StatCard label="Total Courses"      value={courses.length} sub="Active this term" icon="book"     color="violet" />
				<StatCard label="Total Students"     value={totalStudents}  sub="Across all courses" icon="users"   color="sky" />
				<StatCard label="Classes Scheduled"  value={activeTab === "overview" && !scheduleLoading ? allClasses.length || "–" : "–"} sub="All time" icon="calendar" color="amber" />
				<StatCard label="Today's Classes"    value={upcomingToday.length} sub={`${new Date().toLocaleDateString("en-US", { weekday:"long" })}`} icon="clock" color="emerald" />
			</div>

			{/* Today's schedule + recent notes side by side */}
			<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
				{/* Today's classes */}
				<div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
					<div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
						<div className="flex items-center gap-2">
							<Icon d={ICONS.calendar} className="w-5 h-5 text-violet-500" />
							<h3 className="font-semibold text-slate-900">Today's Schedule</h3>
						</div>
						<span className="text-xs text-slate-400">{new Date().toLocaleDateString("en-US", { month: "long", day: "numeric" })}</span>
					</div>
					<div className="p-6">
						{loading ? <Spinner /> : upcomingToday.length === 0 ? (
							<EmptyState icon="calendar" title="No classes today" desc="Enjoy your free day! Schedule classes from the Schedule tab." />
						) : (
							<div className="space-y-3">
								{upcomingToday.map((cl) => {
									const col = courseColor(cl.course?._id || cl.course);
									return (
										<div key={cl._id} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100 hover:bg-slate-100 transition-colors">
											<div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${col.gradient} flex items-center justify-center flex-shrink-0 shadow-sm`}>
												<Icon d={ICONS.book} className="w-5 h-5 text-white" />
											</div>
											<div className="flex-1 min-w-0">
												<div className="font-semibold text-slate-900 truncate text-sm">{cl.course?.name}</div>
												<div className="text-xs text-slate-500">{formatTime(cl.startTime)} – {formatTime(cl.endTime)} {cl.room && `• ${cl.room}`}</div>
											</div>
											<button onClick={() => openAttendanceModal(cl)} className="flex-shrink-0 px-3 py-1.5 rounded-lg bg-violet-50 text-violet-700 text-xs font-semibold hover:bg-violet-100 border border-violet-200 transition-colors">
												Attend
											</button>
										</div>
									);
								})}
							</div>
						)}
					</div>
				</div>

				{/* My courses summary */}
				<div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
					<div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
						<div className="flex items-center gap-2">
							<Icon d={ICONS.book} className="w-5 h-5 text-sky-500" />
							<h3 className="font-semibold text-slate-900">My Courses</h3>
						</div>
						<button onClick={() => setCreateCourseOpen(true)} className="text-xs font-semibold text-violet-600 hover:underline">+ New</button>
					</div>
					<div className="p-4">
						{loading ? <Spinner /> : courses.length === 0 ? (
							<EmptyState icon="book" title="No courses yet" desc="Create your first course to get started." action={
								<button onClick={() => setCreateCourseOpen(true)} className="px-4 py-2 bg-violet-600 text-white text-sm rounded-xl font-semibold hover:bg-violet-700">Create Course</button>
							} />
						) : (
							<div className="space-y-2 max-h-72 overflow-y-auto pr-1">
								{courses.map((c, i) => {
									const col = COURSE_COLORS[i % COURSE_COLORS.length];
									return (
										<div key={c._id} onClick={() => openCourseDetail(c)} className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 cursor-pointer group transition-colors border border-transparent hover:border-slate-200">
											<div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${col.gradient} flex items-center justify-center text-white text-xs font-bold shadow-sm flex-shrink-0`}>
												{c.code?.slice(0, 2)}
											</div>
											<div className="flex-1 min-w-0">
												<div className="text-sm font-semibold text-slate-900 truncate">{c.name}</div>
												<div className="text-xs text-slate-500">{c.code} • {(c.students || []).length} students</div>
											</div>
											<Icon d={ICONS.chevDown} className="w-4 h-4 text-slate-300 group-hover:text-slate-500 -rotate-90" />
										</div>
									);
								})}
							</div>
						)}
					</div>
				</div>
			</div>

			{/* Modals */}
			<CreateCourseModal open={createCourseOpen} onClose={() => setCreateCourseOpen(false)} newCourse={newCourse} setNewCourse={setNewCourse} onSubmit={handleCreateCourse} submitting={submitting} />
			<CourseDetailModal open={courseDetailOpen} onClose={() => setCourseDetailOpen(false)} course={activeCourse} courseTab={courseTab} setCourseTab={setCourseTab} students={students} classesByCourse={classesByCourse} notesByCourse={notesByCourse} scheduleForm={scheduleForm} setScheduleForm={setScheduleForm} onScheduleClass={handleScheduleClass} onDeleteClass={handleDeleteClass} onAddStudents={handleAddStudents} onRemoveStudent={handleRemoveStudent} submitting={submitting} openAttendanceModal={openAttendanceModal} formatDate={formatDate} formatTime={formatTime} onSaveSemesterDates={handleSaveSemesterDates} onCreateRecurring={handleCreateRecurring} onDeleteRecurringGroup={handleDeleteRecurringGroup} weeklyForm={weeklyForm} setWeeklyForm={setWeeklyForm} toggleDay={toggleDay} markedClassIds={markedClassIds} />
			<AttendanceModal open={attendanceModal.open} isEdit={attendanceModal.isEdit} classItem={attendanceModal.classItem} records={attendanceRecords} saving={attendanceSaving} onClose={() => setAttendanceModal({ open: false, classItem: null })} onSave={handleSaveAttendance} onSetStatus={setAttStatus} formatDate={formatDate} formatTime={formatTime} />
		</div>
	);

	// ═══════════════════════════════════════════════════════════════════════
	// ── COURSES TAB ───────────────────────────────────────────────────────
	// ═══════════════════════════════════════════════════════════════════════
	if (activeTab === "courses") return (
		<div className="space-y-6">
			<Toast message={toast?.msg} type={toast?.type} onClose={() => setToast(null)} />

			<div className="flex items-center justify-between">
				<div>
					<h2 className="text-2xl font-bold text-slate-900">Courses</h2>
					<p className="text-slate-500 mt-1">{courses.length} course{courses.length !== 1 ? "s" : ""} • {totalStudents} total students</p>
				</div>
				<button onClick={() => setCreateCourseOpen(true)} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-violet-600 text-white font-semibold text-sm hover:bg-violet-700 shadow-md hover:shadow-lg transition-all">
					<Icon d={ICONS.plus} className="w-4 h-4" />
					New Course
				</button>
			</div>

			{loading ? <Spinner /> : courses.length === 0 ? (
				<div className="bg-white rounded-2xl border border-slate-200 p-12">
					<EmptyState icon="book" title="No courses yet" desc="Create your first course to start adding students and scheduling classes."
						action={<button onClick={() => setCreateCourseOpen(true)} className="px-5 py-2.5 bg-violet-600 text-white text-sm rounded-xl font-semibold hover:bg-violet-700">Create your first course</button>}
					/>
				</div>
			) : (
				<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
					{courses.map((c, i) => {
						const col = COURSE_COLORS[i % COURSE_COLORS.length];
						return (
							<div key={c._id} onClick={() => openCourseDetail(c)} className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300 cursor-pointer transition-all group overflow-hidden">
								{/* Color header */}
								<div className={`h-2 bg-gradient-to-r ${col.gradient}`} />
								<div className="p-5">
									<div className="flex items-start justify-between mb-4">
										<div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${col.gradient} flex items-center justify-center text-white font-bold text-sm shadow-md`}>
											{c.code?.slice(0, 2)}
										</div>
										<span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${col.bg} ${col.text}`}>
											{c.term || "Active"}
										</span>
									</div>
									<h3 className="font-bold text-slate-900 text-base leading-snug mb-1 group-hover:text-violet-700 transition-colors">{c.name}</h3>
									<p className="text-sm text-slate-500 mb-4 font-medium">{c.code}</p>
									{c.description && <p className="text-xs text-slate-400 mb-4 line-clamp-2">{c.description}</p>}
									<div className="flex items-center gap-4 pt-3 border-t border-slate-100">
										<div className="flex items-center gap-1.5">
											<Icon d={ICONS.users} className="w-4 h-4 text-slate-400" />
											<span className="text-xs font-medium text-slate-600">{(c.students || []).length} students</span>
										</div>
										<div className={`flex items-center gap-1.5 ml-auto text-xs font-semibold ${col.text}`}>
											Manage <Icon d="M9 5l7 7-7 7" className="w-3.5 h-3.5" />
										</div>
									</div>
								</div>
							</div>
						);
					})}
				</div>
			)}

			<CreateCourseModal open={createCourseOpen} onClose={() => setCreateCourseOpen(false)} newCourse={newCourse} setNewCourse={setNewCourse} onSubmit={handleCreateCourse} submitting={submitting} />
			<CourseDetailModal open={courseDetailOpen} onClose={() => setCourseDetailOpen(false)} course={activeCourse} courseTab={courseTab} setCourseTab={setCourseTab} students={students} classesByCourse={classesByCourse} notesByCourse={notesByCourse} scheduleForm={scheduleForm} setScheduleForm={setScheduleForm} onScheduleClass={handleScheduleClass} onDeleteClass={handleDeleteClass} onAddStudents={handleAddStudents} onRemoveStudent={handleRemoveStudent} submitting={submitting} openAttendanceModal={openAttendanceModal} formatDate={formatDate} formatTime={formatTime} onSaveSemesterDates={handleSaveSemesterDates} onCreateRecurring={handleCreateRecurring} onDeleteRecurringGroup={handleDeleteRecurringGroup} weeklyForm={weeklyForm} setWeeklyForm={setWeeklyForm} toggleDay={toggleDay} markedClassIds={markedClassIds} />
			<AttendanceModal open={attendanceModal.open} isEdit={attendanceModal.isEdit} classItem={attendanceModal.classItem} records={attendanceRecords} saving={attendanceSaving} onClose={() => setAttendanceModal({ open: false, classItem: null })} onSave={handleSaveAttendance} onSetStatus={setAttStatus} formatDate={formatDate} formatTime={formatTime} />
			<OtpDisplayModal open={otpModal.open} classItem={otpModal.classItem} initialSession={otpSession} onEnd={handleEndOtpSession} onClose={() => setOtpModal({ open: false, classItem: null })} formatDate={formatDate} formatTime={formatTime} />
		</div>
	);

	// ═══════════════════════════════════════════════════════════════════════
	// ── SCHEDULE TAB ──────────────────────────────────────────────────────
	// ═══════════════════════════════════════════════════════════════════════
	if (activeTab === "schedule") return (
		<div className="space-y-6">
			<Toast message={toast?.msg} type={toast?.type} onClose={() => setToast(null)} />

			<div className="flex items-center justify-between">
				<div>
					<h2 className="text-2xl font-bold text-slate-900">Schedule</h2>
					<p className="text-slate-500 mt-1">All classes across your courses</p>
				</div>
			</div>

			<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
				{/* Class list */}
				<div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
					<div className="px-6 py-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center gap-3">
						<div className="flex-1">
							<h3 className="font-semibold text-slate-900">All Scheduled Classes</h3>
							{scheduleFilterCourse !== "all" && (
								<p className="text-xs text-violet-600 mt-0.5 font-medium">
									{courses.find((c) => c._id === scheduleFilterCourse)?.name}
								</p>
							)}
						</div>
						<div className="flex items-center gap-2 flex-shrink-0">
							<Icon d={ICONS.book} className="w-4 h-4 text-slate-400" />
							<select
								value={scheduleFilterCourse}
								onChange={(e) => setScheduleFilterCourse(e.target.value)}
								className="text-sm border border-slate-200 rounded-lg px-3 py-1.5 text-slate-700 focus:ring-2 focus:ring-violet-500 outline-none bg-slate-50 hover:bg-white transition-colors">
								<option value="all">All Courses</option>
								{courses.map((c) => (
									<option key={c._id} value={c._id}>{c.name}</option>
								))}
							</select>
							{scheduleFilterCourse !== "all" && (
								<button onClick={() => setScheduleFilterCourse("all")}
									className="text-xs text-slate-400 hover:text-slate-600 transition-colors px-1.5 py-1 rounded hover:bg-slate-100"
									title="Clear filter">
									<Icon d={ICONS.close} className="w-3.5 h-3.5" />
								</button>
							)}
						</div>
					</div>
					{scheduleLoading ? <Spinner /> : allClasses.length === 0 ? (
						<div className="p-6">
							<EmptyState icon="calendar" title="No classes scheduled" desc="Open a course to schedule classes for your students." />
						</div>
					) : (() => {
						const filtered = scheduleFilterCourse === "all"
							? allClasses
							: allClasses.filter((cl) => (cl.course?._id || cl.course) === scheduleFilterCourse);
						return filtered.length === 0 ? (
							<div className="p-6">
								<EmptyState icon="calendar" title="No classes for this course" desc="Try selecting a different course or add a new class." />
							</div>
						) : (
						<div className="divide-y divide-slate-100">
							{filtered.map((cl) => {
								const col = courseColor(cl.course?._id || cl.course);
								const classDate = new Date(cl.date);
								const isPast = classDate < new Date();
								return (
									<div key={cl._id} className={`px-6 py-4 flex items-center gap-4 hover:bg-slate-50 transition-colors ${isPast ? "opacity-60" : ""}`}>
										<div className="flex-shrink-0 text-center w-12">
											<div className="text-xs font-semibold text-slate-400 uppercase">{classDate.toLocaleDateString("en-US", { month: "short" })}</div>
											<div className="text-xl font-bold text-slate-800 leading-none">{classDate.getDate()}</div>
										</div>
										<div className={`w-1 h-10 rounded-full bg-gradient-to-b ${col.gradient} flex-shrink-0`} />
										<div className="flex-1 min-w-0">
											<div className="font-semibold text-slate-900 text-sm truncate">{cl.course?.name}</div>
											<div className="text-xs text-slate-500 flex items-center gap-2">
												<span>{formatTime(cl.startTime)} – {formatTime(cl.endTime)}</span>
												{cl.room && <><span>•</span><Icon d={ICONS.room} className="w-3 h-3" /><span>{cl.room}</span></>}
											</div>
											{cl.topic && <div className="text-xs text-slate-400 mt-0.5 truncate">{cl.topic}</div>}
										</div>
										<AttendanceStatusButton classId={cl._id} markedClassIds={markedClassIds} onClick={() => openAttendanceModal(cl)} />
										<OtpSessionButton
											classId={cl._id}
											active={activeOtpClassIds.has(cl._id)}
											starting={otpStarting}
											onStart={() => handleStartOtpSession(cl)}
											onOpen={() => setOtpModal({ open: true, classItem: cl })}
										/>
									</div>
								);
							})}
						</div>
						);
					})()
					}
				</div>

				{/* Schedule form panel */}
				<div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
					{/* Tab toggle */}
					<div className="flex border-b border-slate-100">
						{[{ id: "single", label: "Single Class" }, { id: "weekly", label: "Weekly Recurring" }].map((t) => (
							<button key={t.id} onClick={() => setScheduleMode(t.id)}
								className={`flex-1 py-3 text-sm font-semibold border-b-2 transition-colors -mb-px ${scheduleMode === t.id ? "border-violet-600 text-violet-700" : "border-transparent text-slate-500 hover:text-slate-700"}`}>
								{t.label}
							</button>
						))}
					</div>

					<div className="p-6">
						{courses.length === 0 ? (
							<p className="text-sm text-slate-500">Create a course first.</p>
						) : scheduleMode === "single" ? (
							<form onSubmit={(e) => {
								const courseId = e.target.courseId.value;
								handleScheduleClass(e, courseId);
							}} className="space-y-4">
								<div>
									<label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">Course *</label>
									<select name="courseId" required className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-violet-500 outline-none">
										<option value="">Select course...</option>
										{courses.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
									</select>
								</div>
								<div>
									<label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">Date *</label>
									<input type="date" required value={scheduleForm.date} onChange={(e) => setScheduleForm({ ...scheduleForm, date: e.target.value })}
										className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-violet-500 outline-none" />
								</div>
								<div className="grid grid-cols-2 gap-3">
									<div>
										<label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">Start</label>
										<input type="time" value={scheduleForm.startTime} onChange={(e) => setScheduleForm({ ...scheduleForm, startTime: e.target.value })}
											className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-violet-500 outline-none" />
									</div>
									<div>
										<label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">End</label>
										<input type="time" value={scheduleForm.endTime} onChange={(e) => setScheduleForm({ ...scheduleForm, endTime: e.target.value })}
											className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-violet-500 outline-none" />
									</div>
								</div>
								<div>
									<label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">Topic</label>
									<input type="text" placeholder="e.g. Introduction to Algebra" value={scheduleForm.topic} onChange={(e) => setScheduleForm({ ...scheduleForm, topic: e.target.value })}
										className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-violet-500 outline-none" />
								</div>
								<div>
									<label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">Room</label>
									<input type="text" placeholder="e.g. Room 204" value={scheduleForm.room} onChange={(e) => setScheduleForm({ ...scheduleForm, room: e.target.value })}
										className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-violet-500 outline-none" />
								</div>
								<button type="submit" disabled={submitting} className="w-full py-2.5 rounded-xl bg-violet-600 text-white font-semibold text-sm hover:bg-violet-700 disabled:opacity-50 transition-colors">
									{submitting ? "Scheduling…" : "Add Class"}
								</button>
							</form>
						) : (
							<WeeklyScheduleForm
								courses={courses}
								weeklyForm={weeklyForm}
								setWeeklyForm={setWeeklyForm}
								toggleDay={toggleDay}
								onSubmit={(e) => handleCreateRecurring(e, weeklyForm.courseId)}
								submitting={submitting}
							/>
						)}
					</div>
				</div>
			</div>

			<AttendanceModal open={attendanceModal.open} classItem={attendanceModal.classItem} records={attendanceRecords} saving={attendanceSaving} onClose={() => setAttendanceModal({ open: false, classItem: null })} onSave={handleSaveAttendance} onSetStatus={setAttStatus} formatDate={formatDate} formatTime={formatTime} />
			<OtpDisplayModal open={otpModal.open} classItem={otpModal.classItem} initialSession={otpSession} onEnd={handleEndOtpSession} onClose={() => setOtpModal({ open: false, classItem: null })} formatDate={formatDate} formatTime={formatTime} />
		</div>
	);

	// ═══════════════════════════════════════════════════════════════════════
	// ── ATTENDANCE TAB ────────────────────────────────────────────────────
	// ═══════════════════════════════════════════════════════════════════════
	if (activeTab === "attendance") {
		return (
			<AttendanceTab
				courses={courses}
				courses_loading={loading}
				allClasses={allClasses}
				openAttendanceModal={openAttendanceModal}
				attendanceModal={attendanceModal}
				attendanceRecords={attendanceRecords}
				attendanceSaving={attendanceSaving}
				markedClassIds={markedClassIds}
				onCloseAttendance={() => setAttendanceModal({ open: false, classItem: null })}
				onSaveAttendance={handleSaveAttendance}
				setAttStatus={setAttStatus}
				formatDate={formatDate}
				formatTime={formatTime}
				toast={toast}
				setToast={setToast}
				courseColor={courseColor}
			/>
		);
	}

	// ═══════════════════════════════════════════════════════════════════════
	// ── NOTES TAB ─────────────────────────────────────────────────────────
	// ═══════════════════════════════════════════════════════════════════════
	if (activeTab === "notes") return (
		<div className="space-y-6">
			<Toast message={toast?.msg} type={toast?.type} onClose={() => setToast(null)} />

			<div className="flex items-center justify-between">
				<div>
					<h2 className="text-2xl font-bold text-slate-900">Course Notes</h2>
					<p className="text-slate-500 mt-1">Upload and manage notes shared with students</p>
				</div>
			</div>

			<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
				{/* Upload form */}
				<div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
					<div className="px-6 py-4 border-b border-slate-100">
						<h3 className="font-semibold text-slate-900">Upload Note</h3>
						<p className="text-xs text-slate-400 mt-0.5">PDF, DOCX, PPTX, TXT • Max 10MB</p>
					</div>
					<div className="p-6">
						<form onSubmit={handleUploadNote} className="space-y-4">
							<div>
								<label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">Course *</label>
								<select required value={noteForm.courseId} onChange={(e) => setNoteForm({ ...noteForm, courseId: e.target.value })}
									className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-violet-500 outline-none">
									<option value="">Select course...</option>
									{courses.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
								</select>
							</div>
							<div>
								<label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">Title</label>
								<input type="text" placeholder="e.g. Week 3 Notes" value={noteForm.title} onChange={(e) => setNoteForm({ ...noteForm, title: e.target.value })}
									className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-violet-500 outline-none" />
							</div>
							<div>
								<label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">Description</label>
								<input type="text" placeholder="Optional description..." value={noteForm.description} onChange={(e) => setNoteForm({ ...noteForm, description: e.target.value })}
									className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-violet-500 outline-none" />
							</div>
							<div>
								<label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">File *</label>
								<label className="flex flex-col items-center justify-center w-full h-28 rounded-xl border-2 border-dashed border-slate-300 hover:border-violet-400 bg-slate-50 hover:bg-violet-50 cursor-pointer transition-colors">
									<Icon d={ICONS.upload} className="w-7 h-7 text-slate-400 mb-1" />
									<span className="text-xs text-slate-500">{noteForm.file ? noteForm.file.name : "Click to select file"}</span>
									<input ref={fileInputRef} type="file" accept=".pdf,.doc,.docx,.txt,.pptx" className="hidden"
										onChange={(e) => setNoteForm({ ...noteForm, file: e.target.files[0] || null })} />
								</label>
							</div>
							<button type="submit" disabled={submitting || !noteForm.file || !noteForm.courseId}
								className="w-full py-2.5 rounded-xl bg-violet-600 text-white font-semibold text-sm hover:bg-violet-700 disabled:opacity-40 transition-colors">
								{submitting ? "Uploading…" : "Upload & Share"}
							</button>
						</form>
					</div>
				</div>

				{/* Notes list */}
				<div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
					<div className="px-6 py-4 border-b border-slate-100 flex items-center gap-3">
						<h3 className="font-semibold text-slate-900 flex-1">Uploaded Notes</h3>
						<select value={noteFilterCourse} onChange={(e) => setNoteFilterCourse(e.target.value)}
							className="text-sm border border-slate-300 rounded-lg px-3 py-1.5 focus:ring-2 focus:ring-violet-500 outline-none">
							<option value="all">All Courses</option>
							{courses.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
						</select>
					</div>
					{notesLoading ? <Spinner /> : (() => {
						const filtered = noteFilterCourse === "all" ? allNotes : allNotes.filter((n) => (n.course?._id || n.course) === noteFilterCourse);
						return filtered.length === 0 ? (
							<div className="p-6"><EmptyState icon="file" title="No notes uploaded" desc="Upload your first note to share it with students." /></div>
						) : (
							<div className="divide-y divide-slate-100">
								{filtered.map((n) => (
									<div key={n._id} className="flex items-center gap-4 px-6 py-4 hover:bg-slate-50 transition-colors">
										<div className="w-10 h-10 rounded-xl bg-red-50 border border-red-100 flex items-center justify-center flex-shrink-0">
											<Icon d={ICONS.file} className="w-5 h-5 text-red-500" />
										</div>
										<div className="flex-1 min-w-0">
											<div className="font-semibold text-slate-900 text-sm truncate">{n.title}</div>
											<div className="text-xs text-slate-500">{n.course?.name} • {n.uploadedBy?.name} • {new Date(n.createdAt).toLocaleDateString()}</div>
											{n.description && <div className="text-xs text-slate-400 mt-0.5 truncate">{n.description}</div>}
										</div>
										<div className="flex items-center gap-2 flex-shrink-0">
											{n.fileUrl && (
												<a href={n.fileUrl} target="_blank" rel="noopener noreferrer" download className="p-2 rounded-lg bg-slate-100 hover:bg-violet-100 text-slate-500 hover:text-violet-600 transition-colors">
													<Icon d={ICONS.download} className="w-4 h-4" />
												</a>
											)}
											<button onClick={() => handleDeleteNote(n._id)} className="p-2 rounded-lg bg-slate-100 hover:bg-red-100 text-slate-500 hover:text-red-600 transition-colors">
												<Icon d={ICONS.trash} className="w-4 h-4" />
											</button>
										</div>
									</div>
								))}
							</div>
						);
					})()}
				</div>
			</div>
		</div>
	);

	if (activeTab === "ai") return <AiDoubtChat user={user} />;

	return null;
}

// ─── Attendance Tab (separate component to reduce clutter) ──────────────────
function AttendanceTab({ courses, allClasses, openAttendanceModal, attendanceModal, attendanceRecords, attendanceSaving, markedClassIds, onCloseAttendance, onSaveAttendance, setAttStatus, formatDate, formatTime, toast, setToast, courseColor, courses_loading }) {
	const [selectedCourse, setSelectedCourse] = useState("");
	const [selectedClass, setSelectedClass]   = useState(null);
	const [classesForCourse, setClassesForCourse] = useState([]);
	const [loadingClasses, setLoadingClasses] = useState(false);
	const [attendanceList, setAttendanceList] = useState([]);
	const [loadingAtt, setLoadingAtt]         = useState(false);

	useEffect(() => {
		if (!selectedCourse) { setClassesForCourse([]); return; }
		setLoadingClasses(true);
		classesAPI.getByCourse(selectedCourse)
			.then((r) => setClassesForCourse(r.data.classes || []))
			.catch(() => setClassesForCourse([]))
			.finally(() => setLoadingClasses(false));
	}, [selectedCourse]);

	useEffect(() => {
		if (!selectedClass) { setAttendanceList([]); return; }
		setLoadingAtt(true);
		attendanceAPI.getByClass(selectedClass._id)
			.then((r) => setAttendanceList(r.data.attendance || []))
			.catch(() => setAttendanceList([]))
			.finally(() => setLoadingAtt(false));
	}, [selectedClass]);

	const course = courses.find((c) => c._id === selectedCourse);
	const present = attendanceList.filter((a) => a.status === "present").length;
	const late    = attendanceList.filter((a) => a.status === "late").length;
	const absent  = attendanceList.filter((a) => a.status === "absent").length;
	const total   = attendanceList.length;

	return (
		<div className="space-y-6">
			<Toast message={toast?.msg} type={toast?.type} onClose={() => setToast(null)} />
			<div>
				<h2 className="text-2xl font-bold text-slate-900">Attendance</h2>
				<p className="text-slate-500 mt-1">Select a course and class to mark or review attendance.</p>
			</div>

			{/* Selector row */}
			<div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
				<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
					<div>
						<label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">Course</label>
						<select value={selectedCourse} onChange={(e) => { setSelectedCourse(e.target.value); setSelectedClass(null); }}
							className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-violet-500 outline-none">
							<option value="">Select course...</option>
							{courses.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
						</select>
					</div>
					<div>
						<label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">Class Session</label>
						<select value={selectedClass?._id || ""} onChange={(e) => setSelectedClass(classesForCourse.find((c) => c._id === e.target.value) || null)}
							disabled={!selectedCourse || loadingClasses}
							className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-violet-500 outline-none disabled:bg-slate-50">
							<option value="">{loadingClasses ? "Loading..." : "Select class session..."}</option>
							{classesForCourse.map((c) => <option key={c._id} value={c._id}>{formatDate(c.date)} • {formatTime(c.startTime)}{c.topic ? ` — ${c.topic}` : ""}</option>)}
						</select>
					</div>
				</div>
			</div>

			{selectedClass && (
				<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
					{/* Attendance sheet */}
					<div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
						<div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
							<div>
								<h3 className="font-semibold text-slate-900">Attendance Sheet</h3>
								<p className="text-xs text-slate-400">{formatDate(selectedClass.date)} • {formatTime(selectedClass.startTime)} – {formatTime(selectedClass.endTime)}</p>
							</div>
						<AttendanceStatusButton classId={selectedClass._id} markedClassIds={markedClassIds} onClick={() => openAttendanceModal(selectedClass)} size="normal" />
						</div>
						{loadingAtt ? <Spinner /> : attendanceList.length === 0 ? (
							<div className="p-6">
								<EmptyState icon="check" title="No attendance recorded" desc="Click 'Mark Attendance' to start marking." />
							</div>
						) : (
							<div className="divide-y divide-slate-100">
								{attendanceList.map((a) => (
									<div key={a._id} className="flex items-center gap-4 px-6 py-3.5">
										<div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-sm font-bold text-slate-600 flex-shrink-0">
											{(a.student?.name || "?").charAt(0).toUpperCase()}
										</div>
										<div className="flex-1 min-w-0">
											<div className="font-medium text-slate-900 text-sm truncate">{a.student?.name}</div>
											<div className="text-xs text-slate-400 truncate">{a.student?.email}</div>
										</div>
										<Badge status={a.status} />
									</div>
								))}
							</div>
						)}
					</div>

					{/* Summary */}
					<div className="space-y-4">
						<div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
							<h4 className="font-semibold text-slate-900 mb-4">Session Summary</h4>
							<div className="space-y-3">
								{[
									{ label: "Present", count: present, total, color: "bg-emerald-500" },
									{ label: "Late",    count: late,    total, color: "bg-amber-400" },
									{ label: "Absent",  count: absent,  total, color: "bg-red-400" },
								].map(({ label, count, total: t, color }) => (
									<div key={label}>
										<div className="flex justify-between text-xs font-medium text-slate-600 mb-1">
											<span>{label}</span>
											<span>{count}/{t}</span>
										</div>
										<div className="h-2 rounded-full bg-slate-100 overflow-hidden">
											<div className={`h-full rounded-full ${color} transition-all`} style={{ width: t ? `${(count / t) * 100}%` : "0%" }} />
										</div>
									</div>
								))}
							</div>
							{total > 0 && (
								<div className="mt-4 pt-4 border-t border-slate-100 text-center">
									<div className="text-2xl font-bold text-slate-900">{Math.round((present / total) * 100)}%</div>
									<div className="text-xs text-slate-400">Attendance rate</div>
								</div>
							)}
						</div>
					</div>
				</div>
			)}

			<AttendanceModal open={attendanceModal.open} isEdit={attendanceModal.isEdit} classItem={attendanceModal.classItem} records={attendanceRecords} saving={attendanceSaving} onClose={onCloseAttendance} onSave={async () => { await onSaveAttendance(); if (selectedClass) { attendanceAPI.getByClass(selectedClass._id).then((r) => setAttendanceList(r.data.attendance || [])).catch(() => {}); } }} onSetStatus={setAttStatus} formatDate={formatDate} formatTime={formatTime} />
		</div>
	);
}

// ─── Sub-modals ──────────────────────────────────────────────────────────────
const DAYS = [
	{ id: 1, short: "Mon", long: "Monday" },
	{ id: 2, short: "Tue", long: "Tuesday" },
	{ id: 3, short: "Wed", long: "Wednesday" },
	{ id: 4, short: "Thu", long: "Thursday" },
	{ id: 5, short: "Fri", long: "Friday" },
	{ id: 6, short: "Sat", long: "Saturday" },
	{ id: 0, short: "Sun", long: "Sunday" },
];

function WeeklyScheduleForm({ courses, weeklyForm, setWeeklyForm, toggleDay, onSubmit, submitting, hideCourseSelector, semesterStart, semesterEnd }) {
	const hasSemester = semesterStart && semesterEnd;
	return (
		<form onSubmit={onSubmit} className="space-y-4">
			{!hasSemester && (
				<div className="flex items-start gap-2 p-3 rounded-xl bg-amber-50 border border-amber-200">
					<svg className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
					<p className="text-xs text-amber-700 font-medium">Set semester start &amp; end dates above first. The recurring schedule will be generated within that range.</p>
				</div>
			)}
			{hasSemester && (
				<div className="flex items-center gap-2 p-2.5 rounded-xl bg-emerald-50 border border-emerald-200">
					<svg className="w-4 h-4 text-emerald-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
					<p className="text-xs text-emerald-700 font-medium">
						Semester: {new Date(semesterStart).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })} → {new Date(semesterEnd).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
					</p>
				</div>
			)}
			{!hideCourseSelector && (
				<div>
					<label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">Course *</label>
					<select required value={weeklyForm.courseId} onChange={(e) => setWeeklyForm({ ...weeklyForm, courseId: e.target.value })}
						className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-violet-500 outline-none">
						<option value="">Select course...</option>
						{courses.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
					</select>
				</div>
			)}
			<div>
				<label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-2">Days of the Week *</label>
				<div className="flex flex-wrap gap-2">
					{DAYS.map((d) => {
						const active = weeklyForm.daysOfWeek.includes(d.id);
						return (
							<button key={d.id} type="button" onClick={() => toggleDay(d.id)}
								className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${active ? "bg-violet-600 text-white border-violet-600" : "bg-white text-slate-600 border-slate-300 hover:border-violet-400"}`}>
								{d.short}
							</button>
						);
					})}
				</div>
			</div>
			<div className="grid grid-cols-2 gap-3">
				<div>
					<label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">Start Time</label>
					<input type="time" value={weeklyForm.startTime} onChange={(e) => setWeeklyForm({ ...weeklyForm, startTime: e.target.value })}
						className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-violet-500 outline-none" />
				</div>
				<div>
					<label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">End Time</label>
					<input type="time" value={weeklyForm.endTime} onChange={(e) => setWeeklyForm({ ...weeklyForm, endTime: e.target.value })}
						className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-violet-500 outline-none" />
				</div>
			</div>
			<div>
				<label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">Topic <span className="font-normal text-slate-400">(optional, same for all)</span></label>
				<input type="text" placeholder="e.g. Lecture" value={weeklyForm.topic} onChange={(e) => setWeeklyForm({ ...weeklyForm, topic: e.target.value })}
					className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-violet-500 outline-none" />
			</div>
			<div>
				<label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">Room <span className="font-normal text-slate-400">(optional)</span></label>
				<input type="text" placeholder="e.g. Room 204" value={weeklyForm.room} onChange={(e) => setWeeklyForm({ ...weeklyForm, room: e.target.value })}
					className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-violet-500 outline-none" />
			</div>
			<button type="submit" disabled={submitting || !weeklyForm.daysOfWeek.length}
				className="w-full py-2.5 rounded-xl bg-violet-600 text-white font-semibold text-sm hover:bg-violet-700 disabled:opacity-50 transition-colors">
				{submitting ? "Generating…" : "Generate Schedule"}
			</button>
		</form>
	);
}

function CreateCourseModal({ open, onClose, newCourse, setNewCourse, onSubmit, submitting }) {
	return (
		<Modal open={open} onClose={onClose} title="Create New Course" subtitle="Add a course to start managing students and classes"
			footer={
				<div className="flex justify-end gap-3">
					<button onClick={onClose} className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 text-sm font-medium hover:bg-slate-50">Cancel</button>
					<button onClick={onSubmit} disabled={submitting} className="px-5 py-2.5 rounded-xl bg-violet-600 text-white text-sm font-semibold hover:bg-violet-700 disabled:opacity-50">
						{submitting ? "Creating…" : "Create Course"}
					</button>
				</div>
			}>
			<form onSubmit={onSubmit} className="space-y-5">
				<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
					<div>
						<label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">Course Name *</label>
						<input required type="text" value={newCourse.name} onChange={(e) => setNewCourse({ ...newCourse, name: e.target.value })}
							className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-violet-500 outline-none"
							placeholder="e.g. Mathematics 101" />
					</div>
					<div>
						<label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">Course Code *</label>
						<input required type="text" value={newCourse.code} onChange={(e) => setNewCourse({ ...newCourse, code: e.target.value.toUpperCase() })}
							className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-violet-500 outline-none"
							placeholder="e.g. MATH101" />
					</div>
				</div>
				<div>
					<label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">Term / Semester Label</label>
					<input type="text" value={newCourse.term} onChange={(e) => setNewCourse({ ...newCourse, term: e.target.value })}
						className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-violet-500 outline-none"
						placeholder="e.g. Spring 2026" />
				</div>
				{/* Semester date range */}
				<div className="rounded-xl bg-violet-50 border border-violet-100 p-4 space-y-3">
					<p className="text-xs font-semibold text-violet-700 uppercase tracking-wide">Semester Date Range</p>
					<p className="text-xs text-slate-500 -mt-1">Used to auto-generate a weekly recurring schedule later.</p>
					<div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
						<div>
							<label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">Start Date</label>
							<input type="date" value={newCourse.semesterStart} onChange={(e) => setNewCourse({ ...newCourse, semesterStart: e.target.value })}
								className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-violet-500 outline-none bg-white" />
						</div>
						<div>
							<label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">End Date</label>
							<input type="date" value={newCourse.semesterEnd} onChange={(e) => setNewCourse({ ...newCourse, semesterEnd: e.target.value })}
								className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-violet-500 outline-none bg-white" />
						</div>
					</div>
				</div>
				<div>
					<label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">Description</label>
					<textarea rows={3} value={newCourse.description} onChange={(e) => setNewCourse({ ...newCourse, description: e.target.value })}
						className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-violet-500 outline-none resize-none"
						placeholder="Brief description of the course..." />
				</div>
			</form>
		</Modal>
	);
}

function CourseDetailModal({ open, onClose, course, courseTab, setCourseTab, students, classesByCourse, notesByCourse, scheduleForm, setScheduleForm, onScheduleClass, onDeleteClass, onAddStudents, onRemoveStudent, submitting, openAttendanceModal, formatDate, formatTime, onSaveSemesterDates, onCreateRecurring, onDeleteRecurringGroup, weeklyForm, setWeeklyForm, toggleDay, markedClassIds }) {
	const [selectedStudents, setSelectedStudents] = useState([]);
	const [localSemester, setLocalSemester] = useState({ start: "", end: "" });
	const [scheduleTabMode, setScheduleTabMode] = useState("single");
	if (!course) return null;

	// Sync semester fields when course changes
	if (localSemester._courseId !== course._id) {
		localSemester._courseId = course._id;
		localSemester.start = course.semesterStart ? course.semesterStart.substring(0, 10) : "";
		localSemester.end   = course.semesterEnd   ? course.semesterEnd.substring(0, 10)   : "";
	}

	const enrolled = course.students || [];
	const available = students.filter((s) => !enrolled.some((e) => (e._id || e) === s._id));
	const classes = classesByCourse[course._id] || [];
	const notes   = notesByCourse[course._id] || [];

	const Icon2 = ({ d, className = "w-4 h-4" }) => (
		<svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
			<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d={d} />
		</svg>
	);

	const TABS = [
		{ id: "students", label: "Students", count: enrolled.length },
		{ id: "schedule", label: "Schedule",  count: classes.length },
		{ id: "notes",    label: "Notes",     count: notes.length },
	];

	return (
		<Modal open={open} onClose={onClose} title={course.name} subtitle={`${course.code}${course.term ? ` • ${course.term}` : ""}`}>
			{/* Tabs */}
			<div className="flex border-b border-slate-200 mb-5 -mt-2">
				{TABS.map((t) => (
					<button key={t.id} onClick={() => setCourseTab(t.id)}
						className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors -mb-px ${courseTab === t.id ? "border-violet-600 text-violet-700" : "border-transparent text-slate-500 hover:text-slate-700"}`}>
						{t.label} <span className={`ml-1.5 text-xs px-1.5 py-0.5 rounded-full ${courseTab === t.id ? "bg-violet-100 text-violet-700" : "bg-slate-100 text-slate-500"}`}>{t.count}</span>
					</button>
				))}
			</div>

			{/* Students tab */}
			{courseTab === "students" && (
				<div className="space-y-5">
					{enrolled.length === 0 ? (
						<div className="text-center py-8 text-slate-500 text-sm">No students enrolled yet.</div>
					) : (
						<div className="space-y-2">
							{enrolled.map((s) => (
								<div key={s._id || s} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
									<div className="w-8 h-8 rounded-lg bg-violet-100 text-violet-700 flex items-center justify-center text-sm font-bold flex-shrink-0">
										{(s.name || "?").charAt(0).toUpperCase()}
									</div>
									<div className="flex-1 min-w-0">
										<div className="text-sm font-medium text-slate-900 truncate">{s.name}</div>
										<div className="text-xs text-slate-400 truncate">{s.email}</div>
									</div>
									<button onClick={() => onRemoveStudent(course._id, s._id)} className="p-1.5 rounded-lg hover:bg-red-100 text-slate-400 hover:text-red-600 transition-colors">
										<Icon2 d="M6 18L18 6M6 6l12 12" />
									</button>
								</div>
							))}
						</div>
					)}

					{available.length > 0 && (
						<div className="mt-4 pt-4 border-t border-slate-100">
							<label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-2">Add Students</label>
							<div className="max-h-40 overflow-y-auto space-y-1.5 mb-3 border border-slate-200 rounded-xl p-2">
								{available.map((s) => (
									<label key={s._id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 cursor-pointer">
										<input type="checkbox" value={s._id}
											checked={selectedStudents.includes(s._id)}
											onChange={(e) => setSelectedStudents((p) => e.target.checked ? [...p, s._id] : p.filter((x) => x !== s._id))}
											className="rounded text-violet-600" />
										<span className="text-sm text-slate-700">{s.name} <span className="text-slate-400 text-xs">({s.email})</span></span>
									</label>
								))}
							</div>
							<button disabled={!selectedStudents.length || submitting}
								onClick={() => { onAddStudents(course._id, selectedStudents); setSelectedStudents([]); }}
								className="w-full py-2 rounded-xl bg-violet-600 text-white text-sm font-semibold hover:bg-violet-700 disabled:opacity-40 transition-colors">
								{submitting ? "Adding…" : `Add ${selectedStudents.length || ""} Student${selectedStudents.length !== 1 ? "s" : ""}`}
							</button>
						</div>
					)}
				</div>
			)}

			{/* Schedule tab */}
			{courseTab === "schedule" && (
				<div className="space-y-5">
					{/* ── Semester dates ── */}
					<div className="rounded-xl bg-violet-50 border border-violet-100 p-4 space-y-3">
						<div className="flex items-center justify-between">
							<p className="text-xs font-bold text-violet-700 uppercase tracking-wide">Semester Date Range</p>
							{(course.semesterStart || course.semesterEnd) && (
								<span className="text-xs text-violet-600 font-medium">
									{course.semesterStart ? new Date(course.semesterStart).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "–"}
									{" → "}
									{course.semesterEnd   ? new Date(course.semesterEnd).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "–"}
								</span>
							)}
						</div>
						<div className="grid grid-cols-2 gap-3">
							<div>
								<label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">Start Date</label>
								<input type="date" value={localSemester.start}
									onChange={(e) => setLocalSemester((p) => ({ ...p, start: e.target.value }))}
									className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-violet-500 outline-none bg-white" />
							</div>
							<div>
								<label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">End Date</label>
								<input type="date" value={localSemester.end}
									onChange={(e) => setLocalSemester((p) => ({ ...p, end: e.target.value }))}
									className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-violet-500 outline-none bg-white" />
							</div>
						</div>
						<button
							onClick={() => onSaveSemesterDates(course._id, localSemester.start, localSemester.end)}
							disabled={submitting}
							className="w-full py-2 rounded-xl bg-violet-600 text-white text-sm font-semibold hover:bg-violet-700 disabled:opacity-50 transition-colors">
							Save Semester Dates
						</button>
					</div>

					{/* ── Mode toggle ── */}
					<div className="flex rounded-xl border border-slate-200 overflow-hidden">
						{[{ id: "single", label: "Add Single Class" }, { id: "weekly", label: "Weekly Recurring" }].map((t) => (
							<button key={t.id} onClick={() => setScheduleTabMode(t.id)}
								className={`flex-1 py-2.5 text-xs font-bold uppercase tracking-wide transition-colors ${scheduleTabMode === t.id ? "bg-violet-600 text-white" : "bg-white text-slate-500 hover:text-slate-700"}`}>
								{t.label}
							</button>
						))}
					</div>

					{/* ── Single class form ── */}
					{scheduleTabMode === "single" && (
						<form onSubmit={(e) => onScheduleClass(e, course._id)} className="grid grid-cols-2 sm:grid-cols-3 gap-3">
							<div className="col-span-2 sm:col-span-3">
								<label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">Date *</label>
								<input type="date" required value={scheduleForm.date} onChange={(e) => setScheduleForm({ ...scheduleForm, date: e.target.value })}
									className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-violet-500 outline-none" />
							</div>
							<div>
								<label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">Start</label>
								<input type="time" value={scheduleForm.startTime} onChange={(e) => setScheduleForm({ ...scheduleForm, startTime: e.target.value })}
									className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-violet-500 outline-none" />
							</div>
							<div>
								<label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">End</label>
								<input type="time" value={scheduleForm.endTime} onChange={(e) => setScheduleForm({ ...scheduleForm, endTime: e.target.value })}
									className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-violet-500 outline-none" />
							</div>
							<div>
								<label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">Room</label>
								<input type="text" placeholder="Room" value={scheduleForm.room} onChange={(e) => setScheduleForm({ ...scheduleForm, room: e.target.value })}
									className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-violet-500 outline-none" />
							</div>
							<div className="col-span-2 sm:col-span-3">
								<label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">Topic</label>
								<input type="text" placeholder="e.g. Introduction to Calculus" value={scheduleForm.topic} onChange={(e) => setScheduleForm({ ...scheduleForm, topic: e.target.value })}
									className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-violet-500 outline-none" />
							</div>
							<button type="submit" disabled={submitting} className="col-span-2 sm:col-span-3 py-2.5 rounded-xl bg-violet-600 text-white text-sm font-semibold hover:bg-violet-700 disabled:opacity-50">
								{submitting ? "Scheduling…" : "Add Class"}
							</button>
						</form>
					)}

					{/* ── Weekly recurring form ── */}
					{scheduleTabMode === "weekly" && (
						<WeeklyScheduleForm
							courses={[]}
							hideCourseSelector
							weeklyForm={{ ...weeklyForm, courseId: course._id }}
							setWeeklyForm={(upd) => setWeeklyForm(typeof upd === "function" ? upd : upd)}
							toggleDay={toggleDay}
							onSubmit={(e) => onCreateRecurring(e, course._id)}
							submitting={submitting}
							semesterStart={course.semesterStart}
							semesterEnd={course.semesterEnd}
						/>
					)}

					{/* ── Class list ── */}
					{classes.length === 0 ? (
						<p className="text-center text-sm text-slate-400 py-4">No classes scheduled yet.</p>
					) : (() => {
						// Group by recurringGroupId for display
						const groups = {};
						const singles = [];
						classes.forEach((cl) => {
							if (cl.recurringGroupId) {
								if (!groups[cl.recurringGroupId]) groups[cl.recurringGroupId] = [];
								groups[cl.recurringGroupId].push(cl);
							} else {
								singles.push(cl);
							}
						});
						return (
							<div className="space-y-3 pt-2 border-t border-slate-100">
								{/* Recurring groups */}
								{Object.entries(groups).map(([gid, gclasses]) => (
									<div key={gid} className="rounded-xl border border-violet-200 bg-violet-50 overflow-hidden">
										<div className="flex items-center justify-between px-3 py-2 border-b border-violet-200">
											<div className="flex items-center gap-2">
												<span className="text-xs font-bold text-violet-700 uppercase tracking-wide">Weekly Recurring</span>
												<span className="text-xs text-violet-500 bg-violet-100 px-2 py-0.5 rounded-full">{gclasses.length} classes</span>
											</div>
											<button onClick={() => onDeleteRecurringGroup(gid, course._id)}
												className="text-xs text-red-500 hover:text-red-700 font-semibold hover:underline">
												Delete all
											</button>
										</div>
										<div className="divide-y divide-violet-100 max-h-40 overflow-y-auto">
											{gclasses.map((cl) => (
												<div key={cl._id} className="flex items-center justify-between px-3 py-2">
													<span className="text-xs text-slate-700">{formatDate(cl.date)} • {formatTime(cl.startTime)}–{formatTime(cl.endTime)}{cl.room && ` • ${cl.room}`}</span>
													<AttendanceStatusButton classId={cl._id} markedClassIds={markedClassIds} onClick={() => openAttendanceModal(cl)} size="xs" />
												</div>
											))}
										</div>
									</div>
								))}
								{/* Singles */}
								{singles.map((cl) => (
									<div key={cl._id} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
										<div>
											<div className="text-sm font-medium text-slate-900">{formatDate(cl.date)} • {formatTime(cl.startTime)}–{formatTime(cl.endTime)}</div>
											{cl.topic && <div className="text-xs text-slate-500 mt-0.5">{cl.topic}</div>}
										</div>
										<div className="flex items-center gap-2">
											<AttendanceStatusButton classId={cl._id} markedClassIds={markedClassIds} onClick={() => openAttendanceModal(cl)} size="xs" />
											<button onClick={() => onDeleteClass(cl._id, course._id)} className="p-1.5 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-500">
												<Icon2 d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
											</button>
										</div>
									</div>
								))}
							</div>
						);
					})()}
				</div>
			)}

			{/* Notes tab */}
			{courseTab === "notes" && (
				<div className="space-y-3">
					{notes.length === 0 ? (
						<p className="text-center text-sm text-slate-400 py-8">No notes uploaded for this course yet.</p>
					) : (
						notes.map((n) => (
							<div key={n._id} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
								<div className="w-9 h-9 rounded-lg bg-red-50 border border-red-100 flex items-center justify-center flex-shrink-0">
									<Icon2 d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" className="w-4 h-4 text-red-400" />
								</div>
								<div className="flex-1 min-w-0">
									<div className="text-sm font-medium text-slate-900 truncate">{n.title}</div>
									<div className="text-xs text-slate-400">{new Date(n.createdAt).toLocaleDateString()}</div>
								</div>
								{n.fileUrl && (
									<a href={n.fileUrl} target="_blank" rel="noopener noreferrer" download className="p-1.5 rounded-lg bg-violet-50 text-violet-600 hover:bg-violet-100 border border-violet-200">
										<Icon2 d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
									</a>
								)}
							</div>
						))
					)}
					<p className="text-xs text-slate-400 text-center pt-2">Go to the Notes tab to upload new files.</p>
				</div>
			)}
		</Modal>
	);
}

// ── OTP session toggle button ─────────────────────────────────────────────────
function OtpSessionButton({ classId, active, starting, onStart, onOpen }) {
	if (active) {
		return (
			<button onClick={onOpen}
				className="flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-50 text-amber-700 text-xs font-semibold hover:bg-amber-100 border border-amber-300 transition-colors whitespace-nowrap animate-pulse">
				<span className="w-2 h-2 rounded-full bg-amber-500 flex-shrink-0" />
				Live OTP
			</button>
		);
	}
	return (
		<button onClick={onStart} disabled={starting}
			className="flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-50 text-slate-600 text-xs font-semibold hover:bg-amber-50 hover:text-amber-700 border border-slate-200 hover:border-amber-300 transition-colors whitespace-nowrap disabled:opacity-50">
			<svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
				<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
			</svg>
			{starting ? "Starting…" : "OTP"}
		</button>
	);
}

// ── OTP projector display modal (teacher) ─────────────────────────────────────
function OtpDisplayModal({ open, classItem, initialSession, onEnd, onClose, formatDate, formatTime }) {
	const [session, setSession]     = useState(null);
	const [secsLeft, setSecsLeft]   = useState(30);
	const [error, setError]         = useState("");
	const pollRef  = useRef(null);
	const timerRef = useRef(null);

	// Start polling when modal opens
	useEffect(() => {
		if (!open || !classItem) return;
		if (initialSession) setSession(initialSession);

		const fetchOtp = async () => {
			try {
				const res = await otpAPI.getCurrentOtp(classItem._id);
				setSession(res.data);
				setError("");
			} catch (err) {
				if (err.response?.status === 404) {
					setError("Session ended");
					clearInterval(pollRef.current);
					clearInterval(timerRef.current);
				}
			}
		};

		fetchOtp();
		pollRef.current = setInterval(fetchOtp, 4000);

		return () => {
			clearInterval(pollRef.current);
			clearInterval(timerRef.current);
		};
	}, [open, classItem]);

	// Client-side countdown (smooth) — re-syncs every poll
	useEffect(() => {
		if (!session?.otpExpiresAt) return;
		clearInterval(timerRef.current);
		const update = () => {
			const ms = new Date(session.otpExpiresAt) - Date.now();
			setSecsLeft(Math.max(0, Math.ceil(ms / 1000)));
		};
		update();
		timerRef.current = setInterval(update, 500);
		return () => clearInterval(timerRef.current);
	}, [session?.otpExpiresAt]);

	if (!open || !classItem) return null;

	const circumference = 2 * Math.PI * 26;
	const dashOffset = circumference * (1 - secsLeft / 30);
	const otp = session?.otp || "------";

	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
			<div className="relative bg-gradient-to-br from-slate-900 to-violet-950 rounded-3xl shadow-2xl w-full max-w-lg p-8 text-white">
				{/* Header */}
				<div className="text-center mb-6">
					<div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 border border-amber-400/40 mb-3">
						<span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
						<span className="text-amber-300 text-xs font-bold uppercase tracking-widest">Live Session</span>
					</div>
					<h2 className="text-xl font-bold text-white">{classItem.course?.name || "Class"}</h2>
					<p className="text-slate-400 text-sm mt-1">{formatDate(classItem.date)} · {formatTime(classItem.startTime)}–{formatTime(classItem.endTime)}</p>
				</div>

				{error ? (
					<div className="text-center py-8 text-red-400 text-sm font-medium">{error}</div>
				) : (
					<>
						{/* OTP digits */}
						<div className="flex justify-center gap-3 mb-6">
							{otp.split("").map((digit, i) => (
								<div key={i} className="w-14 h-16 flex items-center justify-center text-4xl font-mono font-black bg-white/10 border border-white/20 rounded-2xl text-white tracking-wider shadow-inner">
									{digit}
								</div>
							))}
						</div>

						{/* Countdown ring + seconds */}
						<div className="flex flex-col items-center gap-1 mb-6">
							<svg width="72" height="72" viewBox="0 0 60 60">
								<circle cx="30" cy="30" r="26" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="4" />
								<circle cx="30" cy="30" r="26" fill="none"
									stroke={secsLeft <= 5 ? "#f87171" : "#a78bfa"}
									strokeWidth="4"
									strokeDasharray={circumference}
									strokeDashoffset={dashOffset}
									transform="rotate(-90 30 30)"
									strokeLinecap="round"
									style={{ transition: "stroke-dashoffset 0.4s linear, stroke 0.3s" }}
								/>
								<text x="30" y="35" textAnchor="middle" fill={secsLeft <= 5 ? "#f87171" : "#a78bfa"} fontSize="14" fontWeight="bold">{secsLeft}</text>
							</svg>
							<p className="text-xs text-slate-400">New code in {secsLeft}s</p>
						</div>

						{/* Check-in count */}
						<div className="bg-white/5 border border-white/10 rounded-2xl p-4 mb-6">
							<div className="flex items-center justify-between mb-3">
								<span className="text-sm font-semibold text-slate-300">Checked In</span>
								<span className="text-2xl font-black text-emerald-400">{session?.checkedInCount || 0}</span>
							</div>
							{session?.checkedIn?.length > 0 && (
								<div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto">
									{session.checkedIn.map((s) => (
										<span key={s._id || s} className="px-2 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-medium border border-emerald-500/30">
											{s.name || "Student"}
										</span>
									))}
								</div>
							)}
						</div>

						<p className="text-center text-xs text-slate-500 mb-6">
							Show this code on the projector · Students must be within {session?.maxDistanceMeters || 200} m
						</p>
					</>
				)}

				{/* Actions */}
				<div className="flex gap-3">
					<button onClick={onClose}
						className="flex-1 py-3 rounded-xl border border-white/20 text-white text-sm font-semibold hover:bg-white/10 transition-colors">
						Hide
					</button>
					<button onClick={() => onEnd(classItem._id)}
						className="flex-1 py-3 rounded-xl bg-red-500 hover:bg-red-600 text-white text-sm font-bold transition-colors">
						End Session
					</button>
				</div>
			</div>
		</div>
	);
}

// ── Smart attendance button — shows status & switches label based on whether it's already marked ──
function AttendanceStatusButton({ classId, markedClassIds, onClick, size = "sm" }) {
	const count = markedClassIds?.[classId];
	const isMarked = count > 0;
	if (size === "xs") {
		return isMarked ? (
			<button onClick={onClick}
				className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 text-xs font-semibold hover:bg-emerald-100 border border-emerald-200 transition-colors whitespace-nowrap">
				<svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
				Edit
			</button>
		) : (
			<button onClick={onClick}
				className="px-2.5 py-1.5 rounded-lg bg-violet-50 text-violet-600 text-xs font-semibold hover:bg-violet-100 border border-violet-200 transition-colors whitespace-nowrap">
				Attend
			</button>
		);
	}
	if (size === "normal") {
		return isMarked ? (
			<button onClick={onClick}
				className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-50 text-emerald-700 text-sm font-semibold hover:bg-emerald-100 border border-emerald-300 transition-colors">
				<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
				Marked · Edit
			</button>
		) : (
			<button onClick={onClick}
				className="px-4 py-2 rounded-xl bg-violet-600 text-white text-sm font-semibold hover:bg-violet-700 transition-colors">
				Mark Attendance
			</button>
		);
	}
	// default "sm"
	return isMarked ? (
		<button onClick={onClick}
			className="flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 text-xs font-semibold hover:bg-emerald-100 border border-emerald-200 transition-colors whitespace-nowrap">
			<svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
			Marked · Edit
		</button>
	) : (
		<button onClick={onClick}
			className="flex-shrink-0 px-3 py-1.5 rounded-lg bg-violet-50 text-violet-700 text-xs font-semibold hover:bg-violet-100 border border-violet-200 transition-colors whitespace-nowrap">
			Mark Attendance
		</button>
	);
}

function AttendanceModal({ open, isEdit, classItem, records, saving, onClose, onSave, onSetStatus, formatDate, formatTime }) {
	if (!classItem) return null;
	const present = records.filter((r) => r.status === "present").length;
	const late    = records.filter((r) => r.status === "late").length;
	const absent  = records.filter((r) => r.status === "absent").length;

	return (
		<Modal
			open={open}
			onClose={onClose}
			title={
				<div className="flex items-center gap-2">
					{isEdit ? (
						<>
							<span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700 border border-emerald-200">
								<svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
								Already Marked
							</span>
							<span className="text-slate-800 font-bold">Edit Attendance</span>
						</>
					) : "Mark Attendance"}
				</div>
			}
			subtitle={`${classItem.course?.name || ""} • ${formatDate(classItem.date)} • ${formatTime(classItem.startTime)}–${formatTime(classItem.endTime)}`}
			footer={
				<div className="flex items-center justify-between">
					<div className="flex gap-4 text-sm">
						<span className="text-emerald-600 font-semibold">✓ {present} Present</span>
						<span className="text-amber-500 font-semibold">⏱ {late} Late</span>
						<span className="text-red-500 font-semibold">✗ {absent} Absent</span>
					</div>
					<div className="flex gap-3">
						<button onClick={onClose} className="px-4 py-2 rounded-xl border border-slate-300 text-slate-700 text-sm font-medium hover:bg-slate-50">Cancel</button>
						<button onClick={onSave} disabled={saving} className={`px-5 py-2 rounded-xl text-white text-sm font-semibold disabled:opacity-50 transition-colors ${isEdit ? "bg-emerald-600 hover:bg-emerald-700" : "bg-violet-600 hover:bg-violet-700"}`}>
							{saving ? "Saving…" : isEdit ? "Update Attendance" : "Save Attendance"}
						</button>
					</div>
				</div>
			}>
			{isEdit && (
				<div className="mb-4 flex items-start gap-2.5 p-3 rounded-xl bg-emerald-50 border border-emerald-200">
					<svg className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
					<p className="text-xs text-emerald-800 font-medium">Attendance has already been marked for this class. You can adjust individual records and click <strong>Update Attendance</strong> to save changes.</p>
				</div>
			)}
			{records.length === 0 ? (
				<div className="text-center py-8 text-slate-400 text-sm">No students enrolled in this course.</div>
			) : (
				<div className="space-y-2">
					{records.map((r, i) => (
						<div key={r.studentId} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
							<div className="w-8 h-8 rounded-lg bg-violet-100 text-violet-700 flex items-center justify-center text-sm font-bold flex-shrink-0">
								{(r.name || "?").charAt(0).toUpperCase()}
							</div>
							<div className="flex-1 min-w-0">
								<div className="text-sm font-medium text-slate-900 truncate">{r.name}</div>
								<div className="text-xs text-slate-400 truncate">{r.email}</div>
							</div>
							<div className="flex gap-1.5 flex-shrink-0">
								{[
									{ v: "present", label: "P", active: "bg-emerald-500 text-white", inactive: "bg-white text-slate-500 border border-slate-300 hover:border-emerald-300 hover:text-emerald-600" },
									{ v: "late",    label: "L", active: "bg-amber-400 text-white",  inactive: "bg-white text-slate-500 border border-slate-300 hover:border-amber-300 hover:text-amber-600" },
									{ v: "absent",  label: "A", active: "bg-red-500 text-white",   inactive: "bg-white text-slate-500 border border-slate-300 hover:border-red-300 hover:text-red-600" },
								].map(({ v, label, active, inactive }) => (
									<button key={v} onClick={() => onSetStatus(i, v)}
										className={`w-8 h-8 rounded-lg text-xs font-bold transition-all ${r.status === v ? active : inactive}`}
										title={v.charAt(0).toUpperCase() + v.slice(1)}>
										{label}
									</button>
								))}
							</div>
						</div>
					))}
				</div>
			)}
		</Modal>
	);
}
