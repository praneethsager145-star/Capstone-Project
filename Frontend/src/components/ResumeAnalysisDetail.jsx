import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

const ResumeAnalysisDetail = () => {
	const { id } = useParams();
	const navigate = useNavigate();
	const { user, logout } = useAuth();
	const [resume, setResume] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	const handleLogout = async () => {
		await logout();
		navigate("/login");
	};

	useEffect(() => {
		window.scrollTo(0, 0);
		fetchResumeDetails();
	}, [id]);

	const fetchResumeDetails = async () => {
		try {
			const token = localStorage.getItem("token");
			const response = await axios.get(
				`http://localhost:5000/api/resumes/${id}`,
				{
					headers: { Authorization: `Bearer ${token}` },
				}
			);
			console.log("Resume data received:", response.data.resume);
			setResume(response.data.resume);
		} catch (err) {
			setError(
				err.response?.data?.message || "Failed to fetch resume details"
			);
		} finally {
			setLoading(false);
		}
	};

	if (loading) {
		return (
			<div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50/30 flex items-center justify-center">
				<div className="text-center">
					<div className="w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
					<p className="text-slate-600 font-medium">
						Loading analysis...
					</p>
				</div>
			</div>
		);
	}

	if (error || !resume) {
		return (
			<div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50/30 flex items-center justify-center">
				<div className="text-center">
					<div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
						<svg
							className="w-8 h-8 text-red-600"
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
						>
							<path
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth={2}
								d="M6 18L18 6M6 6l12 12"
							/>
						</svg>
					</div>
					<h2 className="text-2xl font-bold text-slate-900 mb-2">
						Error
					</h2>
					<p className="text-slate-600 mb-6">
						{error || "Resume not found"}
					</p>
					<button
						onClick={() => navigate("/dashboard")}
						className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition-colors"
					>
						Back to Dashboard
					</button>
				</div>
			</div>
		);
	}

	const score = resume.analysis?.overallScore || 0;
	const getScoreColor = (score) => {
		if (score >= 80) return "from-green-500 to-emerald-500";
		if (score >= 60) return "from-yellow-500 to-orange-500";
		return "from-red-500 to-pink-500";
	};

	const getScoreLabel = (score) => {
		if (score >= 80) return "Excellent";
		if (score >= 60) return "Good";
		return "Needs Improvement";
	};

	return (
		<div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-purple-50/20">
			{/* Modern Header with Glassmorphism - Same as Dashboard */}
			<header className="sticky top-0 z-50 backdrop-blur-xl bg-white/70 border-b border-slate-200/60 shadow-sm">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="flex items-center justify-between h-20">
						{/* Brand Section */}
						<div className="flex items-center gap-4">
							<div className="relative">
								<div className="absolute inset-0 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl blur-lg opacity-40"></div>
								<div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center shadow-lg transform hover:scale-105 transition-transform">
									<svg
										className="w-7 h-7 text-white"
										fill="none"
										stroke="currentColor"
										viewBox="0 0 24 24"
									>
										<path
											strokeLinecap="round"
											strokeLinejoin="round"
											strokeWidth={2}
											d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
										/>
									</svg>
								</div>
							</div>
							<div>
								<h1 className="text-2xl font-display font-bold bg-gradient-to-r from-slate-900 via-indigo-900 to-purple-900 bg-clip-text text-transparent">
									Smart Curriculum
								</h1>
								<div className="flex items-center gap-2 mt-0.5">
									<span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-gradient-to-r from-indigo-100 to-purple-100 text-indigo-700">
										{user?.role === "admin"
											? "Admin"
											: user?.role === "teacher"
											? "Teacher"
											: "Student"}
									</span>
									<span className="text-sm text-slate-600 hidden sm:inline">
										Welcome, {user?.name?.split(" ")[0]}
									</span>
								</div>
							</div>
						</div>

						{/* User Actions */}
						<div className="flex items-center gap-3">
							{/* Back Button */}
							<button
								onClick={() => navigate("/dashboard")}
								className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm transition-all"
							>
								<svg
									className="w-4 h-4"
									fill="none"
									stroke="currentColor"
									viewBox="0 0 24 24"
								>
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth={2}
										d="M15 19l-7-7 7-7"
									/>
								</svg>
								<span className="hidden sm:inline">Back</span>
							</button>

							{/* View PDF Button */}
							{resume?.fileUrl && (
								<a
									href={resume.fileUrl}
									target="_blank"
									rel="noopener noreferrer"
									className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
								>
									<svg
										className="w-4 h-4"
										fill="none"
										stroke="currentColor"
										viewBox="0 0 24 24"
									>
										<path
											strokeLinecap="round"
											strokeLinejoin="round"
											strokeWidth={2}
											d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
										/>
										<path
											strokeLinecap="round"
											strokeLinejoin="round"
											strokeWidth={2}
											d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
										/>
									</svg>
									<span className="hidden sm:inline">
										View PDF
									</span>
								</a>
							)}

							{/* Notification Bell */}
							<button className="relative p-2.5 rounded-xl hover:bg-slate-100 transition-colors group">
								<svg
									className="w-6 h-6 text-slate-600 group-hover:text-indigo-600 transition-colors"
									fill="none"
									stroke="currentColor"
									viewBox="0 0 24 24"
								>
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth={2}
										d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
									/>
								</svg>
								<span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white"></span>
							</button>

							{/* User Profile Menu */}
							<div className="hidden sm:flex items-center gap-3 pl-3 border-l border-slate-200">
								<div className="text-right">
									<div className="text-sm font-semibold text-slate-900">
										{user?.name}
									</div>
									<div className="text-xs text-slate-500">
										{user?.email}
									</div>
								</div>
								<div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white font-bold text-sm shadow-md ring-2 ring-white">
									{user?.name?.charAt(0).toUpperCase()}
								</div>
							</div>

							{/* Logout Button */}
							<button
								onClick={handleLogout}
								className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
							>
								<svg
									className="w-4 h-4"
									fill="none"
									stroke="currentColor"
									viewBox="0 0 24 24"
								>
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth={2}
										d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
									/>
								</svg>
								<span className="hidden sm:inline">Logout</span>
							</button>
						</div>
					</div>
				</div>
			</header>

			{/* Content */}
			<div className="max-w-6xl mx-auto px-6 py-8">
				{/* Invalid Resume Alert - Show if validation failed */}
				{resume?.status === "failed" && (
					<>
						<div className="mb-6 bg-red-50 border-2 border-red-200 rounded-2xl p-6 shadow-lg">
							<div className="flex items-start gap-4">
								<div className="flex-shrink-0">
									<div className="w-12 h-12 rounded-xl bg-red-500 flex items-center justify-center">
										<svg
											className="w-7 h-7 text-white"
											fill="none"
											stroke="currentColor"
											viewBox="0 0 24 24"
										>
											<path
												strokeLinecap="round"
												strokeLinejoin="round"
												strokeWidth={2}
												d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
											/>
										</svg>
									</div>
								</div>
								<div className="flex-1">
									<h3 className="text-xl font-bold text-red-900 mb-2">
										Invalid Resume Document
									</h3>
									<p className="text-red-800 leading-relaxed mb-3">
										The uploaded file was not recognized as
										a valid CV/Resume document.
									</p>
									{resume?.errorMessage && (
										<div className="bg-red-100 border border-red-300 rounded-xl p-4">
											<p className="text-sm font-semibold text-red-900 mb-1">
												Reason:
											</p>
											<p className="text-sm text-red-800">
												{resume.errorMessage}
											</p>
										</div>
									)}
									<div className="mt-4 p-4 bg-white rounded-xl border border-red-200">
										<p className="text-sm font-semibold text-slate-900 mb-2">
											📋 Please upload a document that
											includes:
										</p>
										<ul className="text-sm text-slate-700 space-y-1 ml-4">
											<li>
												• Professional work experience
												or employment history
											</li>
											<li>
												• Educational background
												(degrees, certifications)
											</li>
											<li>
												• Contact information (email,
												phone)
											</li>
											<li>
												• Professional skills and
												competencies
											</li>
										</ul>
										<p className="text-sm text-slate-600 mt-3 italic">
											❌ Avoid uploading: Research papers,
											academic reports, invoices,
											quotations, or other non-resume
											documents.
										</p>
									</div>
								</div>
							</div>
						</div>

						{/* File Info Card for Failed Resumes */}
						<div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6">
							<div className="flex items-center gap-4">
								<div className="w-14 h-14 rounded-xl bg-gradient-to-br from-slate-400 to-slate-500 flex items-center justify-center shadow-lg">
									<svg
										className="w-7 h-7 text-white"
										fill="none"
										stroke="currentColor"
										viewBox="0 0 24 24"
									>
										<path
											strokeLinecap="round"
											strokeLinejoin="round"
											strokeWidth={2}
											d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
										/>
									</svg>
								</div>
								<div className="flex-1">
									<h2 className="text-lg font-bold text-slate-900 mb-1">
										{resume.fileName}
									</h2>
									<div className="flex items-center gap-3 text-sm text-slate-600">
										<span>
											Uploaded:{" "}
											{new Date(
												resume.uploadedAt
											).toLocaleDateString("en-US", {
												year: "numeric",
												month: "long",
												day: "numeric",
											})}
										</span>
										<span className="px-2 py-1 rounded-lg bg-red-100 text-red-700 font-semibold text-xs">
											Validation Failed
										</span>
									</div>
								</div>
							</div>
						</div>
					</>
				)}

				{/* Resume Info Card - Only show for valid resumes */}
				{resume?.status !== "failed" && (
					<>
						<div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8 mb-6">
							<div className="flex items-start justify-between mb-6">
								<div className="flex items-center gap-4">
									<div className="w-16 h-16 rounded-xl bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center shadow-lg">
										<svg
											className="w-8 h-8 text-white"
											fill="none"
											stroke="currentColor"
											viewBox="0 0 24 24"
										>
											<path
												strokeLinecap="round"
												strokeLinejoin="round"
												strokeWidth={2}
												d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
											/>
										</svg>
									</div>
									<div>
										<h1 className="text-2xl font-bold text-slate-900 mb-1">
											{resume.fileName}
										</h1>
										<div className="flex items-center gap-4 text-sm text-slate-600">
											<span>
												Uploaded:{" "}
												{new Date(
													resume.uploadedAt
												).toLocaleDateString("en-US", {
													year: "numeric",
													month: "long",
													day: "numeric",
												})}
											</span>
											{resume.analyzedAt && (
												<>
													<span className="text-slate-300">
														•
													</span>
													<span>
														Analyzed:{" "}
														{new Date(
															resume.analyzedAt
														).toLocaleDateString(
															"en-US",
															{
																year: "numeric",
																month: "long",
																day: "numeric",
															}
														)}
													</span>
												</>
											)}
										</div>
									</div>
								</div>
								<div className="text-right">
									<div
										className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r ${getScoreColor(
											score
										)} text-white font-bold text-xl shadow-lg`}
									>
										<svg
											className="w-6 h-6"
											fill="none"
											stroke="currentColor"
											viewBox="0 0 24 24"
										>
											<path
												strokeLinecap="round"
												strokeLinejoin="round"
												strokeWidth={2}
												d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
											/>
										</svg>
										{score}/100
									</div>
									<p className="text-sm text-slate-600 mt-2 font-medium">
										{getScoreLabel(score)}
									</p>
								</div>
							</div>

							{/* Score Progress Bar */}
							<div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
								<div
									className={`h-full rounded-full transition-all duration-1000 bg-gradient-to-r ${getScoreColor(
										score
									)}`}
									style={{ width: `${score}%` }}
								></div>
							</div>
						</div>

						{/* Analysis Sections */}
						<div className="grid md:grid-cols-2 gap-6">
							{/* Strengths */}
							{resume.analysis?.strengths &&
								resume.analysis.strengths.length > 0 && (
									<div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6">
										<div className="flex items-center gap-3 mb-6">
											<div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
												<svg
													className="w-6 h-6 text-white"
													fill="none"
													stroke="currentColor"
													viewBox="0 0 24 24"
												>
													<path
														strokeLinecap="round"
														strokeLinejoin="round"
														strokeWidth={2}
														d="M5 13l4 4L19 7"
													/>
												</svg>
											</div>
											<h2 className="text-xl font-bold text-slate-900">
												Strengths
											</h2>
										</div>
										<ul className="space-y-3">
											{resume.analysis.strengths.map(
												(strength, idx) => (
													<li
														key={idx}
														className="flex items-start gap-3"
													>
														<div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
															<svg
																className="w-4 h-4 text-green-600"
																fill="none"
																stroke="currentColor"
																viewBox="0 0 24 24"
															>
																<path
																	strokeLinecap="round"
																	strokeLinejoin="round"
																	strokeWidth={
																		2
																	}
																	d="M5 13l4 4L19 7"
																/>
															</svg>
														</div>
														<p className="text-slate-700 leading-relaxed">
															{strength}
														</p>
													</li>
												)
											)}
										</ul>
									</div>
								)}

							{/* Weaknesses */}
							{resume.analysis?.weaknesses &&
								resume.analysis.weaknesses.length > 0 && (
									<div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6">
										<div className="flex items-center gap-3 mb-6">
											<div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center">
												<svg
													className="w-6 h-6 text-white"
													fill="none"
													stroke="currentColor"
													viewBox="0 0 24 24"
												>
													<path
														strokeLinecap="round"
														strokeLinejoin="round"
														strokeWidth={2}
														d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
													/>
												</svg>
											</div>
											<h2 className="text-xl font-bold text-slate-900">
												Areas to Improve
											</h2>
										</div>
										<ul className="space-y-3">
											{resume.analysis.weaknesses.map(
												(weakness, idx) => (
													<li
														key={idx}
														className="flex items-start gap-3"
													>
														<div className="w-6 h-6 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0 mt-0.5">
															<svg
																className="w-4 h-4 text-orange-600"
																fill="none"
																stroke="currentColor"
																viewBox="0 0 24 24"
															>
																<path
																	strokeLinecap="round"
																	strokeLinejoin="round"
																	strokeWidth={
																		2
																	}
																	d="M6 18L18 6M6 6l12 12"
																/>
															</svg>
														</div>
														<p className="text-slate-700 leading-relaxed">
															{weakness}
														</p>
													</li>
												)
											)}
										</ul>
									</div>
								)}

							{/* Suggestions */}
							{resume.analysis?.suggestions &&
								resume.analysis.suggestions.length > 0 && (
									<div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6 md:col-span-2">
										<div className="flex items-center gap-3 mb-6">
											<div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
												<svg
													className="w-6 h-6 text-white"
													fill="none"
													stroke="currentColor"
													viewBox="0 0 24 24"
												>
													<path
														strokeLinecap="round"
														strokeLinejoin="round"
														strokeWidth={2}
														d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
													/>
												</svg>
											</div>
											<h2 className="text-xl font-bold text-slate-900">
												Suggestions for Improvement
											</h2>
										</div>
										<ul className="grid md:grid-cols-2 gap-4">
											{resume.analysis.suggestions.map(
												(suggestion, idx) => (
													<li
														key={idx}
														className="flex items-start gap-3 p-4 rounded-xl bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-100"
													>
														<div className="w-6 h-6 rounded-full bg-indigo-200 flex items-center justify-center flex-shrink-0 mt-0.5">
															<span className="text-indigo-700 font-bold text-xs">
																{idx + 1}
															</span>
														</div>
														<p className="text-slate-700 leading-relaxed">
															{suggestion}
														</p>
													</li>
												)
											)}
										</ul>
									</div>
								)}
						</div>

						{/* Additional Info */}
						{resume.analysis?.skills &&
							resume.analysis.skills.length > 0 && (
								<div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6 mt-6">
									<h3 className="text-lg font-bold text-slate-900 mb-4">
										Detected Skills
									</h3>
									<div className="flex flex-wrap gap-2">
										{resume.analysis.skills.map(
											(skill, idx) => (
												<span
													key={idx}
													className="px-3 py-1.5 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium"
												>
													{skill}
												</span>
											)
										)}
									</div>
								</div>
							)}
					</>
				)}
			</div>
		</div>
	);
};

export default ResumeAnalysisDetail;
