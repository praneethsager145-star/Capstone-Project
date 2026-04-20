import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import AdminDashboard from "../components/AdminDashboard";
import TeacherDashboard from "../components/TeacherDashboard";
import StudentDashboard from "../components/StudentDashboard";

// ─── Icons ─────────────────────────────────────────────────────────────────
const Icon = ({ d, className = "w-5 h-5" }) => (
	<svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
		<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d={d} />
	</svg>
);

const ICONS = {
	overview:    "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6",
	courses:     "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253",
	schedule:    "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
	attendance:  "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4",
	notes:       "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
	timetable:   "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
	resumes:     "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z",
	calculator:  "M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 11h.01M12 11h.01M15 11h.01M4 19h16a2 2 0 002-2V7a2 2 0 00-2-2H4a2 2 0 00-2 2v10a2 2 0 002 2z",
	ai:          "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z",
	users:       "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z",
	logout:      "M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1",
	menu:        "M4 6h16M4 12h16M4 18h16",
	close:       "M6 18L18 6M6 6l12 12",
	bell:        "M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9",
	chevron:     "M9 5l7 7-7 7",
	search:      "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0",
};

const TEACHER_NAV = [
	{ id: "overview",    label: "Overview",   icon: "overview" },
	{ id: "courses",     label: "Courses",    icon: "courses" },
	{ id: "schedule",    label: "Schedule",   icon: "schedule" },
	{ id: "attendance",  label: "Attendance", icon: "attendance" },
	{ id: "notes",       label: "Notes",      icon: "notes" },
	{ id: "ai",          label: "AI Tutor",   icon: "ai" },
];

const STUDENT_NAV = [
	{ id: "overview",    label: "Overview",   icon: "overview" },
	{ id: "timetable",   label: "Timetable",  icon: "timetable" },
	{ id: "attendance",  label: "Attendance", icon: "attendance" },
	{ id: "calculator",  label: "Att. Planner", icon: "calculator" },
	{ id: "notes",       label: "Notes",      icon: "notes" },
	{ id: "resumes",     label: "Resumes",    icon: "resumes" },
	{ id: "ai",          label: "AI Tutor",   icon: "ai" },
];

const ADMIN_NAV = [
	{ id: "overview",    label: "Overview",   icon: "overview" },
	{ id: "users",       label: "Users",      icon: "users" },
];

const ROLE_ACCENT = {
	teacher: { from: "from-violet-600", to: "to-indigo-600", text: "text-violet-600", bg: "bg-violet-50", border: "border-violet-200", badge: "bg-violet-100 text-violet-700", dot: "bg-violet-500" },
	student: { from: "from-sky-600",    to: "to-indigo-600", text: "text-sky-600",    bg: "bg-sky-50",    border: "border-sky-200",    badge: "bg-sky-100 text-sky-700",    dot: "bg-sky-500" },
	admin:   { from: "from-rose-600",   to: "to-orange-500", text: "text-rose-600",   bg: "bg-rose-50",   border: "border-rose-200",   badge: "bg-rose-100 text-rose-700",  dot: "bg-rose-500" },
};

export default function Dashboard() {
	const { user, logout, loading } = useAuth();
	const navigate = useNavigate();
	const [sidebarOpen, setSidebarOpen] = useState(false);
	const [activeTab, setActiveTab] = useState("overview");

	// Don't assume role until user is loaded — avoids 403s when teacher token loads StudentDashboard
	const role = user?.role || "student";
	const navItems = role === "teacher" ? TEACHER_NAV : role === "admin" ? ADMIN_NAV : STUDENT_NAV;
	const accent = ROLE_ACCENT[role] || ROLE_ACCENT.student;

	const handleLogout = async () => {
		await logout();
		navigate("/login");
	};

	const activeLabelMap = Object.fromEntries(navItems.map((n) => [n.id, n.label]));

	// Wait for user to load before rendering role-specific dashboards (avoids 403 from wrong-role API calls)
	if (loading) {
		return (
			<div className="min-h-screen bg-slate-50 flex items-center justify-center">
				<div className="flex flex-col items-center gap-4">
					<div className="w-12 h-12 rounded-xl border-4 border-slate-200 border-t-violet-600 animate-spin" />
					<p className="text-sm text-slate-500">Loading dashboard…</p>
				</div>
			</div>
		);
	}
	if (!user) {
		navigate("/login", { replace: true });
		return null;
	}

	return (
		<div className="min-h-screen bg-slate-50 flex">
			{/* ── Overlay (mobile) ── */}
			{sidebarOpen && (
				<div
					className="fixed inset-0 bg-black/40 z-30 lg:hidden"
					onClick={() => setSidebarOpen(false)}
				/>
			)}

			{/* ── Sidebar ── */}
			<aside
				className={`fixed top-0 left-0 h-full w-64 bg-white border-r border-slate-200 z-40 flex flex-col transition-transform duration-300
					${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}
			>
				{/* Logo */}
				<div className="flex items-center gap-3 px-5 h-16 border-b border-slate-100 flex-shrink-0">
					<div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${accent.from} ${accent.to} flex items-center justify-center shadow-md`}>
						<Icon d={ICONS.courses} className="w-5 h-5 text-white" />
					</div>
					<div>
						<div className="font-bold text-slate-900 text-sm leading-tight">Smart Curriculum</div>
						<div className={`text-xs font-medium ${accent.text} leading-tight`}>
							{role.charAt(0).toUpperCase() + role.slice(1)} Portal
						</div>
					</div>
				</div>

				{/* Nav */}
				<nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
					<div className="px-3 mb-2">
						<p className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Main Menu</p>
					</div>
					{navItems.map((item) => {
						const isActive = activeTab === item.id;
						return (
							<button
								key={item.id}
								onClick={() => { setActiveTab(item.id); setSidebarOpen(false); }}
								className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all group
									${isActive
										? `${accent.bg} ${accent.text} shadow-sm ring-1 ${accent.border}`
										: "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
									}`}
							>
								<div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-all
									${isActive
										? `bg-gradient-to-br ${accent.from} ${accent.to} shadow-md`
										: "bg-slate-100 group-hover:bg-slate-200"
									}`}>
									<Icon
										d={ICONS[item.icon]}
										className={`w-4 h-4 ${isActive ? "text-white" : "text-slate-500 group-hover:text-slate-700"}`}
									/>
								</div>
								{item.label}
								{isActive && (
									<div className={`ml-auto w-1.5 h-1.5 rounded-full ${accent.dot}`} />
								)}
							</button>
						);
					})}
				</nav>

				{/* User card at bottom */}
				<div className="px-3 pb-4 flex-shrink-0">
					<div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
						<div className="flex items-center gap-3">
							<div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${accent.from} ${accent.to} flex items-center justify-center text-white text-sm font-bold shadow-sm flex-shrink-0`}>
								{user?.name?.charAt(0).toUpperCase()}
							</div>
							<div className="min-w-0 flex-1">
								<div className="text-sm font-semibold text-slate-900 truncate">{user?.name}</div>
								<div className="text-xs text-slate-500 truncate">{user?.email}</div>
							</div>
						</div>
						<button
							onClick={handleLogout}
							className="mt-3 w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-slate-100 hover:bg-red-50 text-slate-600 hover:text-red-600 text-sm font-medium transition-all"
						>
							<Icon d={ICONS.logout} className="w-4 h-4" />
							Sign out
						</button>
					</div>
				</div>
			</aside>

			{/* ── Main area ── */}
			<div className="flex-1 lg:ml-64 flex flex-col min-h-screen">
				{/* Top header */}
				<header className="sticky top-0 z-20 bg-white/80 backdrop-blur-xl border-b border-slate-200 h-16 flex items-center px-4 sm:px-6 gap-4">
					{/* Mobile menu */}
					<button
						onClick={() => setSidebarOpen(true)}
						className="lg:hidden p-2 rounded-xl hover:bg-slate-100 text-slate-600"
					>
						<Icon d={ICONS.menu} className="w-5 h-5" />
					</button>

					{/* Breadcrumb */}
					<div className="flex items-center gap-2 text-sm">
						<span className="text-slate-400 hidden sm:inline">Dashboard</span>
						<Icon d={ICONS.chevron} className="w-3.5 h-3.5 text-slate-300 hidden sm:inline" />
						<span className="font-semibold text-slate-800">
							{activeLabelMap[activeTab] || "Overview"}
						</span>
					</div>

					{/* Spacer */}
					<div className="flex-1" />

					{/* Search */}
					<div className="hidden md:flex items-center gap-2 bg-slate-100 rounded-xl px-3 py-2 w-56">
						<Icon d={ICONS.search} className="w-4 h-4 text-slate-400 flex-shrink-0" />
						<input
							type="text"
							placeholder="Search..."
							className="bg-transparent text-sm text-slate-700 placeholder-slate-400 outline-none flex-1 w-full"
						/>
					</div>

					{/* Notification */}
					<button className="relative p-2 rounded-xl hover:bg-slate-100 transition-colors">
						<Icon d={ICONS.bell} className="w-5 h-5 text-slate-600" />
						<span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white" />
					</button>

					{/* Avatar */}
					<div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${accent.from} ${accent.to} flex items-center justify-center text-white text-sm font-bold shadow-sm hidden sm:flex`}>
						{user?.name?.charAt(0).toUpperCase()}
					</div>
				</header>

				{/* Page content */}
				<main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-auto">
					{role === "admin"   && <AdminDashboard   user={user} activeTab={activeTab} />}
					{role === "teacher" && <TeacherDashboard user={user} activeTab={activeTab} />}
					{role === "student" && <StudentDashboard user={user} activeTab={activeTab} />}
				</main>
			</div>
		</div>
	);
}
