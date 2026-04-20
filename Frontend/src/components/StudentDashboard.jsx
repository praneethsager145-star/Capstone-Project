import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { resumeAPI, authAPI, classesAPI, attendanceAPI, notesAPI, otpAPI, coursesAPI } from "../services/api";
import AiDoubtChat from "./AiDoubtChat";

// ─── Shared primitives ───────────────────────────────────────────────────────
const Icon = ({ d, className = "w-5 h-5" }) => (
	<svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
		<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d={d} />
	</svg>
);

const ICONS = {
	home:     "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6",
	calendar: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
	check:    "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4",
	file:     "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
	user:     "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z",
	upload:   "M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12",
	download: "M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4",
	book:     "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253",
	clock:    "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
	trash:    "M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16",
	eye:      "M15 12a3 3 0 11-6 0 3 3 0 016 0zM2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z",
	refresh:  "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15",
	trend:    "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6",
	room:     "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4",
	check2:   "M5 13l4 4L19 7",
	info:     "M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
	edit:     "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z",
	close:    "M6 18L18 6M6 6l12 12",
	phone:    "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z",
	building: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4",
};

const Toast = ({ message, type = "success", onClose }) => {
	if (!message) return null;
	const s = type === "success" ? "bg-emerald-50 border-emerald-200 text-emerald-800" : "bg-red-50 border-red-200 text-red-800";
	return (
		<div className={`fixed top-4 right-4 z-[9999] flex items-center gap-3 px-4 py-3 rounded-xl border shadow-lg ${s} max-w-sm`}>
			<Icon d={type === "success" ? ICONS.check2 : ICONS.info} className="w-4 h-4 flex-shrink-0" />
			<span className="text-sm font-medium">{message}</span>
			<button onClick={onClose} className="ml-2 opacity-60 hover:opacity-100"><Icon d={ICONS.close} className="w-4 h-4" /></button>
		</div>
	);
};

const StatCard = ({ label, value, sub, icon, color }) => {
	const C = {
		sky:    { bg: "bg-sky-50",    text: "text-sky-600",    ib: "bg-sky-100",    val: "text-sky-700" },
		violet: { bg: "bg-violet-50", text: "text-violet-600", ib: "bg-violet-100", val: "text-violet-700" },
		emerald:{ bg: "bg-emerald-50",text: "text-emerald-600",ib: "bg-emerald-100",val: "text-emerald-700" },
		amber:  { bg: "bg-amber-50",  text: "text-amber-600",  ib: "bg-amber-100",  val: "text-amber-700" },
	}[color] || {};
	return (
		<div className={`rounded-2xl ${C.bg} p-5 border border-white shadow-sm`}>
			<div className="flex items-center justify-between mb-3">
				<div className={`w-10 h-10 rounded-xl ${C.ib} flex items-center justify-center`}>
					<Icon d={ICONS[icon]} className={`w-5 h-5 ${C.text}`} />
				</div>
				<Icon d={ICONS.trend} className={`w-4 h-4 ${C.text} opacity-40`} />
			</div>
			<div className={`text-2xl font-bold ${C.val}`}>{value}</div>
			<div className="text-sm font-medium text-slate-600 mt-0.5">{label}</div>
			{sub && <div className="text-xs text-slate-400 mt-1">{sub}</div>}
		</div>
	);
};

const Spinner = () => (
	<div className="flex items-center justify-center py-16">
		<div className="w-8 h-8 border-[3px] border-sky-200 border-t-sky-600 rounded-full animate-spin" />
	</div>
);

const EmptyState = ({ icon, title, desc }) => (
	<div className="flex flex-col items-center justify-center py-12 text-center">
		<div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mb-4">
			<Icon d={ICONS[icon]} className="w-8 h-8 text-slate-400" />
		</div>
		<h3 className="text-base font-semibold text-slate-700 mb-1">{title}</h3>
		<p className="text-sm text-slate-500 max-w-xs">{desc}</p>
	</div>
);

const Badge = ({ status }) => {
	const map = {
		present: "bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200",
		absent:  "bg-red-100 text-red-700 ring-1 ring-red-200",
		late:    "bg-amber-100 text-amber-700 ring-1 ring-amber-200",
	};
	return <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize ${map[status] || "bg-slate-100 text-slate-500"}`}>{status}</span>;
};

const COURSE_COLORS = [
	{ gradient: "from-violet-500 to-indigo-500", bg: "bg-violet-100", text: "text-violet-700" },
	{ gradient: "from-sky-500 to-cyan-500",       bg: "bg-sky-100",    text: "text-sky-700" },
	{ gradient: "from-emerald-500 to-teal-500",   bg: "bg-emerald-100",text: "text-emerald-700" },
	{ gradient: "from-amber-500 to-orange-500",   bg: "bg-amber-100",  text: "text-amber-700" },
	{ gradient: "from-pink-500 to-rose-500",      bg: "bg-pink-100",   text: "text-pink-700" },
];

const formatDate  = (d) => new Date(d).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
const formatTime  = (t) => {
	if (!t) return "";
	const [h, m] = t.split(":");
	const hr = parseInt(h, 10);
	return `${hr > 12 ? hr - 12 : hr || 12}:${m} ${hr >= 12 ? "PM" : "AM"}`;
};

// ─── Main component ──────────────────────────────────────────────────────────
export default function StudentDashboard({ user, activeTab }) {
	const navigate = useNavigate();
	const [toast, setToast] = useState(null);

	// Resume state
	const [resumes, setResumes]         = useState([]);
	const [resumeLoading, setResumeLoading] = useState(false);
	const [uploading, setUploading]     = useState(false);
	const [selectedFile, setSelectedFile] = useState(null);

	// Curriculum state
	const [timetable, setTimetable]     = useState([]);
	const [attendance, setAttendance]   = useState([]);
	const [notes, setNotes]             = useState([]);
	const [currLoading, setCurrLoading] = useState(true);

	// OTP check-in
	const [otpModal, setOtpModal]             = useState({ open: false, classItem: null });
	const [otpCode, setOtpCode]               = useState("");
	const [otpSubmitting, setOtpSubmitting]   = useState(false);
	const [otpSuccess, setOtpSuccess]         = useState(null); // { message, distance }

	// Notes filter
	const [filterCourse, setFilterCourse] = useState("all");

	// Profile editing
	const [isEditingProfile, setIsEditingProfile] = useState(false);
	const [profileData, setProfileData] = useState({
		name: user?.name || "", phoneNumber: user?.phoneNumber || "",
		institution: user?.institution || "", department: user?.department || "", bio: user?.bio || "",
	});

	const showToast = (msg, type = "success") => {
		setToast({ msg, type });
		setTimeout(() => setToast(null), 3500);
	};

	const handleOtpCheckIn = () => {
		if (otpCode.length !== 6) { showToast("Enter the 6-digit OTP", "error"); return; }
		if (!navigator.geolocation) { showToast("Geolocation not supported by your browser", "error"); return; }
		setOtpSubmitting(true);
		navigator.geolocation.getCurrentPosition(
			async (pos) => {
				try {
					const res = await otpAPI.checkIn({
						otp: otpCode,
						studentLat: pos.coords.latitude,
						studentLng: pos.coords.longitude,
					});
					setOtpSuccess({ message: res.data.message, distance: res.data.distance });
					setOtpCode("");
				} catch (err) {
					showToast(err.response?.data?.message || "Check-in failed", "error");
				} finally { setOtpSubmitting(false); }
			},
			(err) => {
				setOtpSubmitting(false);
				showToast(`Location denied: ${err.message}. Please allow location access and try again.`, "error");
			},
			{ enableHighAccuracy: true, timeout: 10000 }
		);
	};

	useEffect(() => {
		fetchResumes();
		fetchCurriculumData();
	}, []);

	const fetchResumes = async () => {
		setResumeLoading(true);
		try {
			const r = await resumeAPI.getMyResumes();
			setResumes(r.data.resumes || []);
			if ((r.data.resumes || []).some((x) => x.status === "processing")) {
				setTimeout(fetchResumes, 3000);
			}
		} catch { setResumes([]); }
		setResumeLoading(false);
	};

	const fetchCurriculumData = async () => {
		setCurrLoading(true);
		const [tRes, aRes, nRes] = await Promise.allSettled([
			classesAPI.getMyTimetable(),
			attendanceAPI.getMyAttendance(),
			notesAPI.getMyNotes(),
		]);
		setTimetable(tRes.status === "fulfilled" ? tRes.value.data.classes || [] : []);
		setAttendance(aRes.status === "fulfilled" ? aRes.value.data.attendance || [] : []);
		setNotes(nRes.status === "fulfilled" ? nRes.value.data.notes || [] : []);
		setCurrLoading(false);
	};

	const handleUploadResume = async () => {
		if (!selectedFile) return;
		setUploading(true);
		try {
			const fd = new FormData();
			fd.append("resume", selectedFile);
			await resumeAPI.uploadResume(fd);
			showToast("Resume uploaded! Analyzing...");
			setSelectedFile(null);
			fetchResumes();
		} catch (err) {
			showToast(err.response?.data?.message || "Upload failed", "error");
		}
		setUploading(false);
	};

	const handleDeleteResume = async (id) => {
		try {
			await resumeAPI.deleteResume(id);
			showToast("Resume deleted");
			setResumes((p) => p.filter((r) => r._id !== id));
		} catch (err) {
			showToast(err.response?.data?.message || "Delete failed", "error");
		}
	};

	const handleProfileUpdate = async () => {
		try {
			await authAPI.updateProfile(profileData);
			showToast("Profile updated!");
			setIsEditingProfile(false);
		} catch (err) {
			showToast(err.response?.data?.message || "Update failed", "error");
		}
	};

	// Attendance stats
	const attPresent = attendance.filter((a) => a.status === "present").length;
	const attLate    = attendance.filter((a) => a.status === "late").length;
	const attAbsent  = attendance.filter((a) => a.status === "absent").length;
	const attTotal   = attendance.length;
	const attRate    = attTotal ? Math.round((attPresent / attTotal) * 100) : 0;

	const today = new Date(); today.setHours(0, 0, 0, 0);
	const todayClasses = timetable.filter((c) => { const d = new Date(c.date); d.setHours(0,0,0,0); return d.getTime() === today.getTime(); });
	const upcoming     = timetable.filter((c) => new Date(c.date) >= today).slice(0, 5);

	// ═══════════════════════════════════════════════════════════════════════
	// ── OVERVIEW ──────────────────────────────────────────────────────────
	// ═══════════════════════════════════════════════════════════════════════
	if (activeTab === "overview") return (
		<div className="space-y-6">
			<Toast message={toast?.msg} type={toast?.type} onClose={() => setToast(null)} />

			<div>
				<h2 className="text-2xl font-bold text-slate-900">
					Good {new Date().getHours() < 12 ? "morning" : new Date().getHours() < 17 ? "afternoon" : "evening"}, {user?.name?.split(" ")[0]} 👋
				</h2>
				<p className="text-slate-500 mt-1">Here's your academic overview for today.</p>
			</div>

			{/* Stats */}
			<div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
				<StatCard label="Today's Classes"  value={todayClasses.length}              sub="Scheduled for today"     icon="calendar" color="sky" />
				<StatCard label="Attendance Rate"  value={`${attRate}%`}                    sub={`${attPresent}/${attTotal} classes`} icon="check"  color="emerald" />
				<StatCard label="Course Notes"     value={notes.length}                     sub="Available to download"   icon="file"     color="violet" />
				<StatCard label="My Resumes"       value={resumes.length}                   sub="Uploaded for analysis"   icon="user"     color="amber" />
			</div>

			<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
				{/* Today's schedule */}
				<div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
					<div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
						<div className="flex items-center gap-2">
							<Icon d={ICONS.calendar} className="w-5 h-5 text-sky-500" />
							<h3 className="font-semibold text-slate-900">Today's Classes</h3>
						</div>
						<span className="text-xs text-slate-400">{new Date().toLocaleDateString("en-US", { month: "long", day: "numeric" })}</span>
					</div>
					<div className="p-6">
						{currLoading ? <Spinner /> : todayClasses.length === 0 ? (
							<EmptyState icon="calendar" title="No classes today" desc="You're free! Check your timetable for upcoming classes." />
						) : (
							<div className="space-y-3">
								{todayClasses.map((cl, i) => {
									const col = COURSE_COLORS[i % COURSE_COLORS.length];
									return (
										<div key={cl._id} className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-100">
											<div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${col.gradient} flex items-center justify-center flex-shrink-0 shadow-sm`}>
												<Icon d={ICONS.book} className="w-5 h-5 text-white" />
											</div>
											<div className="flex-1 min-w-0">
												<div className="font-semibold text-slate-900 text-sm truncate">{cl.course?.name}</div>
												<div className="text-xs text-slate-500">{formatTime(cl.startTime)} – {formatTime(cl.endTime)} {cl.room && `• ${cl.room}`}</div>
											</div>
											{cl.topic && <span className="text-xs text-slate-400 hidden sm:block truncate max-w-[80px]">{cl.topic}</span>}
										</div>
									);
								})}
							</div>
						)}
					</div>
				</div>

				{/* Recent notes */}
				<div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
					<div className="px-6 py-4 border-b border-slate-100 flex items-center gap-2">
						<Icon d={ICONS.file} className="w-5 h-5 text-violet-500" />
						<h3 className="font-semibold text-slate-900">Recent Notes</h3>
					</div>
					<div className="p-4">
						{currLoading ? <Spinner /> : notes.length === 0 ? (
							<EmptyState icon="file" title="No notes yet" desc="Your teacher will share notes here when available." />
						) : (
							<div className="space-y-2 max-h-72 overflow-y-auto pr-1">
								{notes.slice(0, 6).map((n) => (
									<div key={n._id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors">
										<div className="w-9 h-9 rounded-lg bg-red-50 border border-red-100 flex items-center justify-center flex-shrink-0">
											<Icon d={ICONS.file} className="w-4 h-4 text-red-400" />
										</div>
										<div className="flex-1 min-w-0">
											<div className="text-sm font-medium text-slate-900 truncate">{n.title}</div>
											<div className="text-xs text-slate-400 truncate">{n.course?.name}</div>
										</div>
										{n.fileUrl && (
											<a href={n.fileUrl} target="_blank" rel="noopener noreferrer" download className="flex-shrink-0 p-1.5 rounded-lg bg-violet-50 text-violet-600 hover:bg-violet-100 border border-violet-200">
												<Icon d={ICONS.download} className="w-4 h-4" />
											</a>
										)}
									</div>
								))}
							</div>
						)}
					</div>
				</div>
			</div>

			{/* Attendance summary mini */}
			<div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
				<div className="flex items-center gap-2 mb-4">
					<Icon d={ICONS.check} className="w-5 h-5 text-emerald-500" />
					<h3 className="font-semibold text-slate-900">Attendance Overview</h3>
					<div className="ml-auto text-2xl font-bold text-slate-900">{attRate}%</div>
				</div>
				<div className="h-2.5 rounded-full bg-slate-100 overflow-hidden flex gap-0.5">
					{attPresent > 0 && <div className="h-full bg-emerald-500 rounded-full transition-all" style={{ width: `${(attPresent / (attTotal || 1)) * 100}%` }} />}
					{attLate    > 0 && <div className="h-full bg-amber-400 transition-all"  style={{ width: `${(attLate    / (attTotal || 1)) * 100}%` }} />}
					{attAbsent  > 0 && <div className="h-full bg-red-400 transition-all"    style={{ width: `${(attAbsent  / (attTotal || 1)) * 100}%` }} />}
				</div>
				<div className="flex gap-6 mt-3 text-sm">
					<span className="flex items-center gap-1.5 text-emerald-600 font-medium"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />Present: {attPresent}</span>
					<span className="flex items-center gap-1.5 text-amber-500 font-medium"><span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" />Late: {attLate}</span>
					<span className="flex items-center gap-1.5 text-red-500 font-medium"><span className="w-2.5 h-2.5 rounded-full bg-red-400 inline-block" />Absent: {attAbsent}</span>
				</div>
			</div>
		</div>
	);

	// ═══════════════════════════════════════════════════════════════════════
	// ── TIMETABLE ─────────────────────────────────────────────────────────
	// ═══════════════════════════════════════════════════════════════════════
	if (activeTab === "timetable") {
		const grouped = {};
		timetable.forEach((cl) => {
			const key = new Date(cl.date).toDateString();
			if (!grouped[key]) grouped[key] = [];
			grouped[key].push(cl);
		});

		return (
			<div className="space-y-6">
				<Toast message={toast?.msg} type={toast?.type} onClose={() => setToast(null)} />
				<div className="flex items-center justify-between">
					<div>
						<h2 className="text-2xl font-bold text-slate-900">My Timetable</h2>
						<p className="text-slate-500 mt-1">{timetable.length} class{timetable.length !== 1 ? "es" : ""} scheduled</p>
					</div>
					<div className="flex items-center gap-2">
						<button onClick={() => { setOtpCode(""); setOtpSuccess(null); setOtpModal({ open: true, classItem: null }); }}
							className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold shadow-sm transition-colors">
							<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
							</svg>
							Enter OTP
						</button>
						<button onClick={fetchCurriculumData} className="p-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-500 hover:text-slate-700">
							<Icon d={ICONS.refresh} className="w-4 h-4" />
						</button>
					</div>
				</div>

				<OtpCheckInModal
					open={otpModal.open}
					classItem={otpModal.classItem}
					otpCode={otpCode}
					setOtpCode={setOtpCode}
					onSubmit={handleOtpCheckIn}
					submitting={otpSubmitting}
					success={otpSuccess}
					onClose={() => { setOtpModal({ open: false, classItem: null }); setOtpSuccess(null); setOtpCode(""); }}
					formatDate={formatDate}
					formatTime={formatTime}
				/>

				{currLoading ? <Spinner /> : timetable.length === 0 ? (
					<div className="bg-white rounded-2xl border border-slate-200 p-12">
						<EmptyState icon="calendar" title="No classes in your timetable" desc="Your teacher will schedule classes once you're enrolled in a course." />
					</div>
				) : (
					<div className="space-y-5">
						{Object.entries(grouped).map(([dateStr, classes]) => {
							const d = new Date(dateStr);
							const isToday = d.toDateString() === new Date().toDateString();
							const isPast  = d < new Date(); d.setHours(0, 0, 0, 0);
							return (
								<div key={dateStr} className={`bg-white rounded-2xl border shadow-sm overflow-hidden ${isToday ? "border-sky-300 ring-1 ring-sky-300" : isPast ? "border-slate-200 opacity-70" : "border-slate-200"}`}>
									<div className={`px-6 py-3.5 border-b ${isToday ? "bg-sky-50 border-sky-200" : "bg-slate-50 border-slate-200"} flex items-center gap-3`}>
										<div className={`w-10 h-10 rounded-xl ${isToday ? "bg-sky-600 text-white" : "bg-white text-slate-700 border border-slate-200"} flex flex-col items-center justify-center flex-shrink-0`}>
											<div className="text-[10px] font-bold uppercase leading-none">{d.toLocaleDateString("en-US", { month: "short" })}</div>
											<div className="text-sm font-bold leading-none">{d.getDate()}</div>
										</div>
										<div>
											<div className={`font-bold text-sm ${isToday ? "text-sky-800" : "text-slate-900"}`}>
												{d.toLocaleDateString("en-US", { weekday: "long" })}
												{isToday && <span className="ml-2 px-2 py-0.5 rounded-full bg-sky-200 text-sky-800 text-xs font-semibold">Today</span>}
											</div>
											<div className="text-xs text-slate-400">{classes.length} class{classes.length !== 1 ? "es" : ""}</div>
										</div>
									</div>
									<div className="divide-y divide-slate-100">
										{classes.map((cl, i) => {
											const col = COURSE_COLORS[i % COURSE_COLORS.length];
											return (
												<div key={cl._id} className="flex items-center gap-4 px-6 py-4">
													<div className="flex-shrink-0 text-center w-16">
														<div className="text-xs font-semibold text-slate-700">{formatTime(cl.startTime)}</div>
														<div className="text-xs text-slate-400">{formatTime(cl.endTime)}</div>
													</div>
													<div className={`w-1 h-10 rounded-full bg-gradient-to-b ${col.gradient} flex-shrink-0`} />
													<div className="flex-1 min-w-0">
														<div className="font-semibold text-slate-900 text-sm">{cl.course?.name}</div>
														<div className="text-xs text-slate-500 flex items-center gap-2 mt-0.5">
															<span className="font-mono text-slate-400">{cl.course?.code}</span>
															{cl.room && <><span>•</span><Icon d={ICONS.room} className="w-3 h-3" /><span>{cl.room}</span></>}
														</div>
														{cl.topic && <div className="text-xs text-slate-400 mt-0.5">{cl.topic}</div>}
													</div>
													{isToday && (
														<button
															onClick={() => { setOtpCode(""); setOtpSuccess(null); setOtpModal({ open: true, classItem: cl }); }}
															className="flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-50 text-amber-700 text-xs font-semibold hover:bg-amber-100 border border-amber-200 transition-colors whitespace-nowrap">
															<svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
																<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
															</svg>
															Check In
														</button>
													)}
												</div>
											);
										})}
									</div>
								</div>
							);
						})}
					</div>
				)}
			</div>
		);
	}

	// ═══════════════════════════════════════════════════════════════════════
	// ── ATTENDANCE ────────────────────────────────────────────────────────
	// ═══════════════════════════════════════════════════════════════════════
	if (activeTab === "attendance") return (
		<div className="space-y-6">
			<Toast message={toast?.msg} type={toast?.type} onClose={() => setToast(null)} />
			<div>
				<h2 className="text-2xl font-bold text-slate-900">My Attendance</h2>
				<p className="text-slate-500 mt-1">Track your attendance across all courses.</p>
			</div>

			{/* Summary cards */}
			<div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
				<StatCard label="Attendance Rate" value={`${attRate}%`}        sub="Overall"            icon="trend"    color="emerald" />
				<StatCard label="Present"          value={attPresent}           sub={`out of ${attTotal}`} icon="check2"  color="sky" />
				<StatCard label="Late"             value={attLate}              sub="sessions"           icon="clock"    color="amber" />
				<StatCard label="Absent"           value={attAbsent}            sub="sessions"           icon="info"     color="violet" />
			</div>

			{/* Progress bar */}
			{attTotal > 0 && (
				<div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
					<div className="flex items-center justify-between mb-3">
						<h3 className="font-semibold text-slate-900">Attendance Breakdown</h3>
						<span className="text-sm font-semibold text-slate-500">{attTotal} sessions total</span>
					</div>
					<div className="h-4 rounded-full bg-slate-100 overflow-hidden flex gap-0.5">
						{attPresent > 0 && <div className="h-full bg-emerald-500 rounded-l-full transition-all" style={{ width: `${(attPresent / attTotal) * 100}%` }} />}
						{attLate    > 0 && <div className="h-full bg-amber-400 transition-all"                  style={{ width: `${(attLate    / attTotal) * 100}%` }} />}
						{attAbsent  > 0 && <div className="h-full bg-red-400 rounded-r-full transition-all"    style={{ width: `${(attAbsent  / attTotal) * 100}%` }} />}
					</div>
					<div className="flex gap-6 mt-3">
						{[
							{ label: "Present", val: attPresent, pct: attTotal ? Math.round((attPresent/attTotal)*100) : 0, color: "bg-emerald-500 text-emerald-600" },
							{ label: "Late",    val: attLate,    pct: attTotal ? Math.round((attLate/attTotal)*100)    : 0, color: "bg-amber-400 text-amber-600" },
							{ label: "Absent",  val: attAbsent,  pct: attTotal ? Math.round((attAbsent/attTotal)*100)  : 0, color: "bg-red-400 text-red-600" },
						].map(({ label, val, pct, color }) => (
							<div key={label} className="flex items-center gap-2">
								<div className={`w-3 h-3 rounded-full ${color.split(" ")[0]}`} />
								<span className={`text-sm font-semibold ${color.split(" ")[1]}`}>{label}</span>
								<span className="text-xs text-slate-400">{val} ({pct}%)</span>
							</div>
						))}
					</div>
				</div>
			)}

			{/* Records table */}
			<div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
				<div className="px-6 py-4 border-b border-slate-100">
					<h3 className="font-semibold text-slate-900">Attendance Records</h3>
				</div>
				{currLoading ? <Spinner /> : attendance.length === 0 ? (
					<div className="p-6">
						<EmptyState icon="check" title="No attendance records" desc="Attendance records will appear here once your teacher marks them." />
					</div>
				) : (
					<div className="divide-y divide-slate-100">
						{attendance.map((a) => (
							<div key={a._id} className="flex items-center gap-4 px-6 py-3.5 hover:bg-slate-50 transition-colors">
								<div className="flex-shrink-0 w-14 text-center">
									<div className="text-xs font-semibold text-slate-400 uppercase">
										{a.class?.date ? new Date(a.class.date).toLocaleDateString("en-US", { month: "short" }) : "–"}
									</div>
									<div className="text-lg font-bold text-slate-700 leading-none">
										{a.class?.date ? new Date(a.class.date).getDate() : "–"}
									</div>
								</div>
								<div className="flex-1 min-w-0">
									<div className="font-medium text-slate-900 text-sm truncate">{a.class?.course?.name || "Course"}</div>
									<div className="text-xs text-slate-400">
										{a.class?.startTime && `${formatTime(a.class.startTime)} – ${formatTime(a.class.endTime)}`}
										{a.class?.course?.code && ` • ${a.class.course.code}`}
									</div>
								</div>
								<Badge status={a.status} />
							</div>
						))}
					</div>
				)}
			</div>
		</div>
	);

	// ═══════════════════════════════════════════════════════════════════════
	// ── NOTES ─────────────────────────────────────────────────────────────
	// ═══════════════════════════════════════════════════════════════════════
	if (activeTab === "notes") {
		const courses = [...new Map(notes.map((n) => [n.course?._id, n.course])).values()].filter(Boolean);
		const filtered = filterCourse === "all" ? notes : notes.filter((n) => (n.course?._id || n.course) === filterCourse);

		return (
			<div className="space-y-6">
				<Toast message={toast?.msg} type={toast?.type} onClose={() => setToast(null)} />
				<div className="flex items-center justify-between flex-wrap gap-3">
					<div>
						<h2 className="text-2xl font-bold text-slate-900">Course Notes</h2>
						<p className="text-slate-500 mt-1">Notes shared by your teachers — click to download</p>
					</div>
					<select value={filterCourse} onChange={(e) => setFilterCourse(e.target.value)}
						className="text-sm border border-slate-300 rounded-xl px-3 py-2 focus:ring-2 focus:ring-sky-500 outline-none">
						<option value="all">All Courses</option>
						{courses.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
					</select>
				</div>

				{currLoading ? <Spinner /> : filtered.length === 0 ? (
					<div className="bg-white rounded-2xl border border-slate-200 p-12">
						<EmptyState icon="file" title="No notes yet" desc="Your teachers will share notes here once you're enrolled in their courses." />
					</div>
				) : (
					<div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
						{filtered.map((n, i) => {
							const col = COURSE_COLORS[i % COURSE_COLORS.length];
							const ext = n.fileName?.split(".").pop()?.toUpperCase() || "FILE";
							return (
								<div key={n._id} className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300 transition-all overflow-hidden group">
									<div className={`h-1.5 bg-gradient-to-r ${col.gradient}`} />
									<div className="p-5">
										<div className="flex items-start gap-3 mb-4">
											<div className="w-12 h-12 rounded-xl bg-red-50 border border-red-100 flex items-center justify-center flex-shrink-0">
												<Icon d={ICONS.file} className="w-6 h-6 text-red-400" />
											</div>
											<div className="flex-1 min-w-0">
												<div className="font-semibold text-slate-900 text-sm leading-snug line-clamp-2">{n.title}</div>
												{n.description && <div className="text-xs text-slate-400 mt-0.5 line-clamp-1">{n.description}</div>}
											</div>
										</div>
										<div className="flex items-center justify-between pt-3 border-t border-slate-100">
											<div>
												<div className={`text-xs font-semibold ${col.text} truncate`}>{n.course?.name}</div>
												<div className="text-xs text-slate-400">{n.uploadedBy?.name} • {new Date(n.createdAt).toLocaleDateString()}</div>
											</div>
											{n.fileUrl ? (
												<a href={n.fileUrl} target="_blank" rel="noopener noreferrer" download
													className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-50 text-sky-700 text-xs font-semibold hover:bg-sky-100 border border-sky-200 transition-colors flex-shrink-0 ml-2">
													<Icon d={ICONS.download} className="w-3.5 h-3.5" />
													{ext}
												</a>
											) : (
												<span className="text-xs text-slate-400 px-2">{ext}</span>
											)}
										</div>
									</div>
								</div>
							);
						})}
					</div>
				)}
			</div>
		);
	}

	// ═══════════════════════════════════════════════════════════════════════
	// ── ATTENDANCE PLANNER ────────────────────────────────────────────────
	// ═══════════════════════════════════════════════════════════════════════
	if (activeTab === "calculator") return (
		<div className="space-y-6">
			<Toast message={toast?.msg} type={toast?.type} onClose={() => setToast(null)} />
			<div>
				<h2 className="text-2xl font-bold text-slate-900">Attendance Planner</h2>
				<p className="text-slate-500 mt-1">Calculate how many classes you need to attend to meet your minimum requirement.</p>
			</div>
			<AttendanceCalculator currentAttended={attPresent + attLate} currentHeld={attTotal} attendanceRecords={attendance} standalone />
		</div>
	);

	// ═══════════════════════════════════════════════════════════════════════
	// ── RESUMES ───────────────────────────────────────────────────────────
	// ═══════════════════════════════════════════════════════════════════════
	if (activeTab === "resumes") return (
		<div className="space-y-6">
			<Toast message={toast?.msg} type={toast?.type} onClose={() => setToast(null)} />

			<div>
				<h2 className="text-2xl font-bold text-slate-900">My Resumes</h2>
				<p className="text-slate-500 mt-1">Upload your resume for AI-powered analysis and feedback.</p>
			</div>

			<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
				{/* Upload card */}
				<div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
					<div className="px-6 py-4 border-b border-slate-100">
						<h3 className="font-semibold text-slate-900">Upload Resume</h3>
						<p className="text-xs text-slate-400 mt-0.5">PDF only • Max 10MB</p>
					</div>
					<div className="p-6 space-y-4">
						<label className="flex flex-col items-center justify-center w-full h-32 rounded-xl border-2 border-dashed border-slate-300 hover:border-amber-400 bg-slate-50 hover:bg-amber-50 cursor-pointer transition-colors group">
							<Icon d={ICONS.upload} className="w-8 h-8 text-slate-400 group-hover:text-amber-500 mb-1 transition-colors" />
							<span className="text-sm text-slate-500 group-hover:text-amber-700 transition-colors">
								{selectedFile ? selectedFile.name : "Click to select PDF"}
							</span>
							{selectedFile && <span className="text-xs text-slate-400 mt-1">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</span>}
							<input type="file" accept=".pdf" className="hidden" onChange={(e) => {
								const f = e.target.files[0];
								if (f?.type === "application/pdf") setSelectedFile(f);
								else showToast("Please select a PDF file", "error");
							}} />
						</label>
						<button onClick={handleUploadResume} disabled={!selectedFile || uploading}
							className="w-full py-2.5 rounded-xl bg-amber-500 text-white font-semibold text-sm hover:bg-amber-600 disabled:opacity-40 transition-colors">
							{uploading ? "Uploading & Analyzing…" : "Upload & Analyze"}
						</button>
					</div>
				</div>

				{/* Resume list */}
				<div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
					<div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
						<h3 className="font-semibold text-slate-900">My Resumes</h3>
						<span className="text-xs text-slate-400">{resumes.length} uploaded</span>
					</div>
					{resumeLoading ? <Spinner /> : resumes.length === 0 ? (
						<div className="p-6">
							<EmptyState icon="user" title="No resumes yet" desc="Upload your first resume to get AI-powered analysis and suggestions." />
						</div>
					) : (
						<div className="divide-y divide-slate-100">
							{resumes.map((r, i) => {
								const score = r.analysis?.score ?? r.analysis?.overallScore;
								const scoreColor = score >= 80 ? "text-emerald-600" : score >= 60 ? "text-amber-600" : "text-red-500";
								const barColor   = score >= 80 ? "bg-emerald-500" : score >= 60 ? "bg-amber-400" : "bg-red-400";
								return (
									<div key={r._id} className="flex items-center gap-4 px-6 py-4 hover:bg-slate-50 transition-colors">
										<div className="w-10 h-10 rounded-xl bg-red-50 border border-red-100 flex items-center justify-center flex-shrink-0 relative">
											<Icon d={ICONS.file} className="w-5 h-5 text-red-400" />
											<span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-slate-700 text-white text-[10px] font-bold flex items-center justify-center">{i + 1}</span>
										</div>
										<div className="flex-1 min-w-0">
											<div className="font-medium text-slate-900 text-sm truncate">{r.filename || r.fileName}</div>
											<div className="text-xs text-slate-400">{new Date(r.createdAt).toLocaleDateString()}</div>
											{score != null && (
												<div className="mt-1.5 flex items-center gap-2">
													<div className="h-1.5 flex-1 rounded-full bg-slate-200 overflow-hidden">
														<div className={`h-full rounded-full ${barColor}`} style={{ width: `${score}%` }} />
													</div>
													<span className={`text-xs font-bold ${scoreColor}`}>{score}/100</span>
												</div>
											)}
											{r.status === "processing" && (
												<div className="flex items-center gap-1.5 mt-1">
													<div className="w-3 h-3 border-2 border-amber-400 border-t-transparent rounded-full animate-spin" />
													<span className="text-xs text-amber-600 font-medium">Analyzing…</span>
												</div>
											)}
											{r.status === "failed" && (
												<span className="text-xs text-red-500 font-medium">Analysis failed</span>
											)}
										</div>
										<div className="flex items-center gap-1.5 flex-shrink-0">
											{r.analysis && (
												<button onClick={() => navigate(`/resume-analysis/${r._id}`)}
													className="px-3 py-1.5 rounded-lg bg-amber-50 text-amber-700 text-xs font-semibold hover:bg-amber-100 border border-amber-200 transition-colors">
													View
												</button>
											)}
											{r.fileUrl && (
												<a href={r.fileUrl} target="_blank" rel="noopener noreferrer"
													className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-500 transition-colors">
													<Icon d={ICONS.eye} className="w-4 h-4" />
												</a>
											)}
											<button onClick={() => handleDeleteResume(r._id)}
												className="p-1.5 rounded-lg bg-slate-100 hover:bg-red-100 text-slate-500 hover:text-red-600 transition-colors">
												<Icon d={ICONS.trash} className="w-4 h-4" />
											</button>
										</div>
									</div>
								);
							})}
						</div>
					)}
				</div>
			</div>

			{/* Profile card */}
			<div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
				<div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
					<h3 className="font-semibold text-slate-900">Profile</h3>
					<button onClick={() => setIsEditingProfile(!isEditingProfile)}
						className="flex items-center gap-1.5 text-sm text-sky-600 hover:text-sky-700 font-medium">
						<Icon d={isEditingProfile ? ICONS.close : ICONS.edit} className="w-4 h-4" />
						{isEditingProfile ? "Cancel" : "Edit"}
					</button>
				</div>
				<div className="p-6">
					{isEditingProfile ? (
						<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
							{[
								{ key: "name",        label: "Full Name",       type: "text" },
								{ key: "phoneNumber", label: "Phone",           type: "tel" },
								{ key: "institution", label: "Institution",     type: "text" },
								{ key: "department",  label: "Department",      type: "text" },
							].map(({ key, label, type }) => (
								<div key={key}>
									<label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">{label}</label>
									<input type={type} value={profileData[key]} onChange={(e) => setProfileData({ ...profileData, [key]: e.target.value })}
										className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-sky-500 outline-none" />
								</div>
							))}
							<div className="sm:col-span-2">
								<label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">Bio</label>
								<textarea rows={2} value={profileData.bio} onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
									className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-sky-500 outline-none resize-none" />
							</div>
							<div className="sm:col-span-2 flex gap-3">
								<button onClick={handleProfileUpdate} className="px-5 py-2.5 rounded-xl bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700">Save Changes</button>
								<button onClick={() => setIsEditingProfile(false)} className="px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 text-sm font-medium hover:bg-slate-50">Cancel</button>
							</div>
						</div>
					) : (
						<div className="flex items-start gap-5">
							<div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-sky-500 to-indigo-500 flex items-center justify-center text-white text-2xl font-bold shadow-md flex-shrink-0">
								{user?.name?.charAt(0).toUpperCase()}
							</div>
							<div className="flex-1 min-w-0 space-y-2">
								<div className="font-bold text-slate-900 text-lg">{user?.name}</div>
								<div className="text-sm text-slate-500">{user?.email}</div>
								<div className="flex flex-wrap gap-3 mt-3">
									{user?.institution && (
										<div className="flex items-center gap-1.5 text-xs text-slate-600 bg-slate-100 rounded-lg px-2.5 py-1.5">
											<Icon d={ICONS.building} className="w-3.5 h-3.5 text-slate-400" />
											{user.institution}{user.department && ` • ${user.department}`}
										</div>
									)}
									{user?.phoneNumber && (
										<div className="flex items-center gap-1.5 text-xs text-slate-600 bg-slate-100 rounded-lg px-2.5 py-1.5">
											<Icon d={ICONS.phone} className="w-3.5 h-3.5 text-slate-400" />
											{user.phoneNumber}
										</div>
									)}
								</div>
								{user?.bio && <p className="text-sm text-slate-500 mt-2">{user.bio}</p>}
							</div>
						</div>
					)}
				</div>
			</div>
		</div>
	);

	if (activeTab === "ai") return <AiDoubtChat user={user} />;

	return null;
}

// ─── Attendance Goal Calculator ──────────────────────────────────────────────
const CALC_DAYS = [
	{ id: 1, label: "Mon" },
	{ id: 2, label: "Tue" },
	{ id: 3, label: "Wed" },
	{ id: 4, label: "Thu" },
	{ id: 5, label: "Fri" },
	{ id: 6, label: "Sat" },
	{ id: 0, label: "Sun" },
];

// Parse a "YYYY-MM-DD" string as a LOCAL midnight Date (avoids UTC-shift bugs)
function parseLocalDate(str) {
	if (!str) return null;
	const [y, m, d] = str.split("-").map(Number);
	return new Date(y, m - 1, d);
}

function countWeekdays(start, end, days) {
	if (!start || !end || days.length === 0) return 0;
	// Accept both Date objects and "YYYY-MM-DD" strings
	const cur  = start instanceof Date ? new Date(start) : parseLocalDate(start);
	const endD = end   instanceof Date ? new Date(end)   : parseLocalDate(end);
	if (!cur || !endD) return 0;
	cur.setHours(0, 0, 0, 0);
	endD.setHours(23, 59, 59, 999);
	let count = 0;
	while (cur <= endD) {
		if (days.includes(cur.getDay())) count++;
		cur.setDate(cur.getDate() + 1);
	}
	return count;
}

// ─── Shared results panel used by both Auto and Manual modes ─────────────────
function CalcResults({ result, minPct }) {
	const pctColor = (pct) => pct >= minPct ? "text-emerald-600" : pct >= minPct - 10 ? "text-amber-600" : "text-red-600";
	const barColor = (pct) => pct >= minPct ? "bg-emerald-500" : pct >= minPct - 10 ? "bg-amber-400" : "bg-red-500";

	if (!result) return (
		<div className="flex items-center gap-2 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-500">
			<svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
				<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
			</svg>
			Fill in the details above to see your results.
		</div>
	);

	return (
		<div className="space-y-4 pt-4 border-t border-slate-100">
			{/* Summary grid */}
			<div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
				{[
					{ label: "Total Classes",value: result.T, sub: "in semester",  color: "bg-slate-50 border-slate-200 text-slate-700" },
					{ label: "Held So Far",  value: result.H, sub: "as of today",  color: "bg-sky-50 border-sky-200 text-sky-700" },
					{ label: "You Attended", value: result.A, sub: `${Math.round(result.currentPct)}% so far`, color: result.currentPct >= minPct ? "bg-emerald-50 border-emerald-200 text-emerald-700" : "bg-red-50 border-red-200 text-red-700" },
					{ label: "Remaining",    value: result.R, sub: "classes left", color: "bg-violet-50 border-violet-200 text-violet-700" },
				].map(({ label, value, sub, color }) => (
					<div key={label} className={`rounded-xl border p-3 ${color}`}>
						<div className="text-2xl font-black">{value}</div>
						<div className="text-xs font-semibold mt-0.5 opacity-80">{label}</div>
						<div className="text-xs opacity-60">{sub}</div>
					</div>
				))}
			</div>

			{/* Progress bar */}
			<div>
				<div className="flex items-center justify-between mb-1.5">
					<span className="text-xs font-semibold text-slate-600">Current Attendance</span>
					<span className={`text-sm font-black tabular-nums ${pctColor(result.currentPct)}`}>{Math.round(result.currentPct)}%</span>
				</div>
				<div className="h-3 rounded-full bg-slate-100 overflow-hidden relative">
					<div className={`h-full rounded-full transition-all duration-700 ${barColor(result.currentPct)}`} style={{ width: `${Math.min(100, result.currentPct)}%` }} />
					<div className="absolute top-0 bottom-0 w-0.5 bg-slate-600/50" style={{ left: `${minPct}%` }} title={`${minPct}% target`} />
				</div>
				<div className="flex justify-between mt-1">
					<span className="text-xs text-slate-400">0%</span>
					<span className="text-xs text-slate-500 font-medium">{minPct}% target</span>
					<span className="text-xs text-slate-400">100%</span>
				</div>
			</div>

			{/* Verdict */}
			{result.isPossible ? (
				result.stillNeeded === 0 ? (
					<div className="flex items-start gap-3 p-4 rounded-xl bg-emerald-50 border border-emerald-200">
						<svg className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
						<div>
							<p className="font-bold text-emerald-800 text-sm">You've already met the {minPct}% requirement!</p>
							<p className="text-emerald-700 text-xs mt-0.5">You can afford to miss <strong>{result.canMissMore} more class{result.canMissMore !== 1 ? "es" : ""}</strong> and still stay above {minPct}%.</p>
						</div>
					</div>
				) : (
					<div className="flex items-start gap-3 p-4 rounded-xl bg-amber-50 border border-amber-200">
						<svg className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
						<div>
							<p className="font-bold text-amber-800 text-sm">Attend <strong>{result.stillNeeded} more class{result.stillNeeded !== 1 ? "es" : ""}</strong> to reach {minPct}%</p>
							<p className="text-amber-700 text-xs mt-0.5">{result.R} classes remain — you can miss at most <strong>{result.R - result.stillNeeded}</strong> of them.{result.projectedAll >= minPct && ` Attending all gives you ${Math.round(result.projectedAll)}%.`}</p>
						</div>
					</div>
				)
			) : (
				<div className="flex items-start gap-3 p-4 rounded-xl bg-red-50 border border-red-200">
					<svg className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
					<div>
						<p className="font-bold text-red-700 text-sm">Cannot reach {minPct}% this semester</p>
						<p className="text-red-600 text-xs mt-0.5">Even attending all {result.R} remaining, you'd reach only <strong>{Math.round(result.projectedAll)}%</strong>. Speak to your professor.</p>
					</div>
				</div>
			)}

			{/* Detail strip */}
			<div className="grid grid-cols-3 gap-3 text-center">
				<div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
					<div className="text-lg font-black text-slate-800">{result.minRequired}</div>
					<div className="text-xs text-slate-500 mt-0.5">Min. to attend</div>
					<div className="text-xs text-slate-400">out of {result.T}</div>
				</div>
				<div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
					<div className="text-lg font-black text-slate-800">{result.alreadyMissed}</div>
					<div className="text-xs text-slate-500 mt-0.5">Missed so far</div>
					<div className="text-xs text-slate-400">&nbsp;</div>
				</div>
				<div className={`rounded-xl p-3 border ${result.canMissMore > 0 ? "bg-emerald-50 border-emerald-100" : "bg-red-50 border-red-100"}`}>
					<div className={`text-lg font-black ${result.canMissMore > 0 ? "text-emerald-700" : "text-red-600"}`}>{result.canMissMore}</div>
					<div className="text-xs text-slate-500 mt-0.5">Can still miss</div>
					<div className="text-xs text-slate-400">without penalty</div>
				</div>
			</div>
		</div>
	);
}

function buildResult(T, H, A, minPct) {
	const R             = T - H;
	const minRequired   = Math.ceil((minPct / 100) * T);
	const currentPct    = H > 0 ? (A / H) * 100 : 0;
	const projectedAll  = T > 0 ? ((A + R) / T) * 100 : 0;
	const alreadyMissed = H - A;
	const canMissMore   = Math.max(0, (T - minRequired) - alreadyMissed);
	const stillNeeded   = Math.max(0, minRequired - A);
	const isPossible    = stillNeeded <= R;
	return { T, H, A, R, minRequired, currentPct, projectedAll, alreadyMissed, canMissMore, stillNeeded, isPossible };
}

// ─── Main Attendance Calculator ───────────────────────────────────────────────
function AttendanceCalculator({ currentAttended = 0, currentHeld = 0, attendanceRecords = [], standalone = false }) {
	const [mode, setMode] = useState("auto"); // "auto" | "manual"
	const [minPct, setMinPct] = useState(75);

	// ── Auto-mode state ──────────────────────────────────────────────────────
	const [enrolledCourses,   setEnrolledCourses]   = useState([]);
	const [selectedCourseId,  setSelectedCourseId]  = useState("");
	const [courseClasses,     setCourseClasses]      = useState([]);
	const [coursesLoading,    setCoursesLoading]     = useState(false);
	const [classesLoading,    setClassesLoading]     = useState(false);

	// ── Manual-mode state ────────────────────────────────────────────────────
	const [semStart,       setSemStart]       = useState("");
	const [semEnd,         setSemEnd]         = useState("");
	const [classDays,      setClassDays]      = useState([1, 2, 3, 4, 5]);
	const [manualAttended, setManualAttended] = useState("");
	const [manualHeld,     setManualHeld]     = useState("");

	const toggleDay = (d) => setClassDays((p) => p.includes(d) ? p.filter((x) => x !== d) : [...p, d]);

	// Fetch enrolled courses once
	useEffect(() => {
		setCoursesLoading(true);
		coursesAPI.getEnrolled()
			.then((res) => setEnrolledCourses(res.data.courses || []))
			.catch(() => {})
			.finally(() => setCoursesLoading(false));
	}, []);

	// When course selected, load all its scheduled classes
	useEffect(() => {
		if (!selectedCourseId) { setCourseClasses([]); return; }
		const course = enrolledCourses.find((c) => c._id === selectedCourseId);
		const from = course?.semesterStart
			? new Date(course.semesterStart).toISOString().split("T")[0]
			: new Date(new Date().getFullYear(), 0, 1).toISOString().split("T")[0];
		const to = course?.semesterEnd
			? new Date(course.semesterEnd).toISOString().split("T")[0]
			: undefined;
		setClassesLoading(true);
		classesAPI.getMyTimetable(from, to)
			.then((res) => {
				const all = (res.data.classes || []).filter(
					(cl) => (cl.course?._id || cl.course) === selectedCourseId
				);
				setCourseClasses(all);
			})
			.catch(() => setCourseClasses([]))
			.finally(() => setClassesLoading(false));
	}, [selectedCourseId, enrolledCourses]);

	// ── Auto result ──────────────────────────────────────────────────────────
	const autoResult = useMemo(() => {
		if (!selectedCourseId || courseClasses.length === 0) return null;
		const today = new Date(); today.setHours(23, 59, 59, 999);
		const T = courseClasses.length;
		const H = courseClasses.filter((cl) => new Date(cl.date) <= today).length;
		const A = attendanceRecords.filter((rec) => {
			const cid = rec.class?.course?._id || rec.class?.course;
			return String(cid) === selectedCourseId &&
				(rec.status === "present" || rec.status === "late");
		}).length;
		return buildResult(T, H, A, minPct);
	}, [selectedCourseId, courseClasses, minPct, attendanceRecords]);

	// ── Manual result ────────────────────────────────────────────────────────
	const manualResult = useMemo(() => {
		if (!semStart || !semEnd || classDays.length === 0) return null;
		const start = parseLocalDate(semStart), end = parseLocalDate(semEnd);
		if (!start || !end || start >= end) return null;
		const today = new Date(); today.setHours(0, 0, 0, 0);
		const effectiveToday = today < start ? new Date(start) : today > end ? new Date(end) : today;
		const T = countWeekdays(start, end, classDays);
		const H = manualHeld !== "" ? Math.min(parseInt(manualHeld) || 0, T) : countWeekdays(start, effectiveToday, classDays);
		// In manual mode default attended to 0 — the user is entering a custom scenario
		const A = manualAttended !== "" ? Math.min(parseInt(manualAttended) || 0, H) : 0;
		return buildResult(T, H, A, minPct);
	}, [semStart, semEnd, classDays, minPct, manualAttended, manualHeld]);

	const selectedCourse = enrolledCourses.find((c) => c._id === selectedCourseId);

	// ── Render ───────────────────────────────────────────────────────────────
	const inner = (
		<div className="space-y-6">
			{/* Min % slider — shared */}
			<div>
				<label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-2">
					Minimum Attendance Required
				</label>
				<div className="flex items-center gap-4">
					<input type="range" min={50} max={100} step={5} value={minPct}
						onChange={(e) => setMinPct(Number(e.target.value))}
						className="flex-1 accent-violet-600 cursor-pointer" />
					<span className="text-2xl font-black text-violet-700 w-16 text-right tabular-nums">{minPct}%</span>
				</div>
			</div>

			{/* Mode toggle */}
			<div className="flex rounded-xl border border-slate-200 overflow-hidden bg-slate-50">
				{[
					{ id: "auto",   label: "From My Courses", icon: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" },
					{ id: "manual", label: "Manual Entry",    icon: "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" },
				].map((t) => (
					<button key={t.id} onClick={() => setMode(t.id)}
						className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm font-semibold transition-colors ${mode === t.id ? "bg-white text-violet-700 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}>
						<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d={t.icon} />
						</svg>
						{t.label}
					</button>
				))}
			</div>

			{/* ── AUTO MODE ── */}
			{mode === "auto" && (
				<div className="space-y-4">
					<div>
						<label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-2">Select Course</label>
						{coursesLoading ? (
							<div className="text-sm text-slate-400 py-2">Loading courses…</div>
						) : enrolledCourses.length === 0 ? (
							<div className="text-sm text-slate-400 py-2">You're not enrolled in any courses yet.</div>
						) : (
							<select value={selectedCourseId} onChange={(e) => setSelectedCourseId(e.target.value)}
								className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-violet-500 outline-none bg-white">
								<option value="">— Choose a course —</option>
								{enrolledCourses.map((c) => (
									<option key={c._id} value={c._id}>
										{c.name} {c.code ? `(${c.code})` : ""}{c.term ? ` · ${c.term}` : ""}
									</option>
								))}
							</select>
						)}
					</div>

					{selectedCourse && (
						<div className="rounded-xl bg-sky-50 border border-sky-200 p-4 space-y-2">
							<p className="text-xs font-bold text-sky-700 uppercase tracking-wide">Auto-detected from course data</p>
							<div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
								<div>
									<span className="text-slate-500">Semester</span>
									<div className="font-semibold text-slate-800 mt-0.5">
										{selectedCourse.semesterStart
											? new Date(selectedCourse.semesterStart).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
											: "—"}
										{" → "}
										{selectedCourse.semesterEnd
											? new Date(selectedCourse.semesterEnd).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
											: "—"}
									</div>
								</div>
								{classesLoading ? (
									<div className="text-slate-400">Loading classes…</div>
								) : (
									<>
										<div>
											<span className="text-slate-500">Total Scheduled</span>
											<div className="font-semibold text-slate-800 mt-0.5">{courseClasses.length} classes</div>
										</div>
										<div>
											<span className="text-slate-500">Attendance Records</span>
											<div className="font-semibold text-slate-800 mt-0.5">
												{attendanceRecords.filter((r) => String(r.class?.course?._id || r.class?.course) === selectedCourseId).length} records found
											</div>
										</div>
									</>
								)}
							</div>
						</div>
					)}

					{selectedCourseId && !classesLoading && courseClasses.length === 0 && (
						<div className="text-sm text-slate-400 p-3 rounded-xl bg-slate-50 border border-slate-200">
							No classes scheduled for this course yet. Ask your teacher to add classes.
						</div>
					)}

					{!classesLoading && <CalcResults result={autoResult} minPct={minPct} />}
				</div>
			)}

			{/* ── MANUAL MODE ── */}
			{mode === "manual" && (
				<div className="space-y-5">
					<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
						<div>
							<label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-2">Semester Start</label>
							<input type="date" value={semStart} onChange={(e) => setSemStart(e.target.value)}
								className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-violet-500 outline-none" />
						</div>
						<div>
							<label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-2">Semester End</label>
							<input type="date" value={semEnd} onChange={(e) => setSemEnd(e.target.value)}
								className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-violet-500 outline-none" />
						</div>
					</div>

					<div>
						<label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-2">Weekly Class Days</label>
						<div className="flex flex-wrap gap-2">
							{CALC_DAYS.map((d) => (
								<button key={d.id} type="button" onClick={() => toggleDay(d.id)}
									className={`px-3.5 py-1.5 rounded-lg text-xs font-bold border transition-all ${classDays.includes(d.id) ? "bg-violet-600 text-white border-violet-600" : "bg-white text-slate-500 border-slate-200 hover:border-violet-300"}`}>
									{d.label}
								</button>
							))}
						</div>
					</div>

					<div className="grid grid-cols-2 gap-4">
						<div>
							<label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-2">
								Classes Attended
								<span className="font-normal text-slate-400 ml-1">(so far)</span>
							</label>
							<input type="number" min={0} placeholder="0"
								value={manualAttended} onChange={(e) => setManualAttended(e.target.value)}
								className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-violet-500 outline-none" />
						</div>
						<div>
							<label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-2">
								Classes Held
								<span className="font-normal text-slate-400 ml-1">(leave blank = auto)</span>
							</label>
							<input type="number" min={0} placeholder="auto-calculated"
								value={manualHeld} onChange={(e) => setManualHeld(e.target.value)}
								className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-violet-500 outline-none" />
						</div>
					</div>

					<CalcResults result={manualResult} minPct={minPct} />
				</div>
			)}
		</div>
	);

	if (standalone) {
		return <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">{inner}</div>;
	}

	return (
		<div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
			{inner}
		</div>
	);
}

// ─── OTP Check-In Modal (student) ────────────────────────────────────────────
function OtpCheckInModal({ open, classItem, otpCode, setOtpCode, onSubmit, submitting, success, onClose, formatDate, formatTime }) {
	if (!open) return null;

	return (
		<div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4">
			<div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
			<div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md p-8 z-10">
				{success ? (
					/* ── Success state ── */
					<div className="text-center space-y-4">
						<div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto">
							<svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
							</svg>
						</div>
						<h2 className="text-2xl font-black text-slate-900">Checked In!</h2>
						<p className="text-slate-600 text-sm">{success.message}</p>
						{success.distance != null && (
							<p className="text-xs text-slate-400">{success.distance} m from teacher's location</p>
						)}
						<button onClick={onClose}
							className="w-full py-3 rounded-xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition-colors mt-2">
							Done
						</button>
					</div>
				) : (
					/* ── Input state ── */
					<>
						<div className="text-center mb-6">
							<div className="w-12 h-12 rounded-2xl bg-amber-100 flex items-center justify-center mx-auto mb-3">
								<svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
								</svg>
							</div>
							<h2 className="text-xl font-black text-slate-900">Enter OTP</h2>
							{classItem ? (
								<p className="text-sm text-slate-500 mt-1">{classItem.course?.name} · {formatDate(classItem.date)} · {formatTime(classItem.startTime)}</p>
							) : (
								<p className="text-sm text-slate-500 mt-1">Enter the code shown on the projector</p>
							)}
						</div>

						{/* 6-digit OTP input */}
						<div className="flex justify-center gap-2 mb-6">
							{Array.from({ length: 6 }).map((_, idx) => (
								<input
									key={idx}
									id={`otp-${idx}`}
									type="tel"
									inputMode="numeric"
									maxLength={1}
									value={otpCode[idx] || ""}
									onChange={(e) => {
										const val = e.target.value.replace(/\D/, "");
										const arr = otpCode.split("");
										arr[idx] = val;
										setOtpCode(arr.join("").slice(0, 6));
										if (val && idx < 5) document.getElementById(`otp-${idx + 1}`)?.focus();
									}}
									onKeyDown={(e) => {
										if (e.key === "Backspace" && !otpCode[idx] && idx > 0) {
											document.getElementById(`otp-${idx - 1}`)?.focus();
										}
									}}
									onPaste={(e) => {
										const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
										setOtpCode(pasted);
										e.preventDefault();
										document.getElementById(`otp-${Math.min(pasted.length, 5)}`)?.focus();
									}}
									className="w-12 h-14 text-center text-2xl font-black border-2 border-slate-200 rounded-xl focus:border-amber-400 focus:ring-2 focus:ring-amber-200 outline-none transition-all"
								/>
							))}
						</div>

						<div className="space-y-2.5 mb-6 bg-amber-50 border border-amber-100 rounded-xl p-3">
							<div className="flex items-start gap-2">
								<svg className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
								</svg>
								<p className="text-xs text-amber-800 font-medium">Your location will be verified. Make sure you're physically in the classroom.</p>
							</div>
						</div>

						<div className="flex gap-3">
							<button onClick={onClose}
								className="flex-1 py-3 rounded-xl border border-slate-200 text-slate-600 text-sm font-semibold hover:bg-slate-50 transition-colors">
								Cancel
							</button>
							<button
								onClick={onSubmit}
								disabled={submitting || otpCode.length !== 6}
								className="flex-1 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-sm font-bold disabled:opacity-50 transition-colors">
								{submitting ? "Verifying…" : "Check In"}
							</button>
						</div>
					</>
				)}
			</div>
		</div>
	);
}
