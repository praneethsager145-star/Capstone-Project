import { Link } from "react-router-dom";

const Home = () => {
	return (
		<div className="min-h-screen">
			{/* Hero Section - Premium Design */}
			<section className="relative pt-24 pb-32 overflow-hidden">
				{/* Advanced Background */}
				<div className="absolute inset-0">
					<div className="absolute inset-0 bg-gradient-to-br from-white via-indigo-50/30 to-purple-50/30"></div>
					<div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-indigo-400/20 to-purple-400/20 rounded-full blur-3xl animate-float"></div>
					<div
						className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-purple-400/20 to-pink-400/20 rounded-full blur-3xl animate-float"
						style={{ animationDelay: "2s" }}
					></div>
					<div
						className="absolute inset-0"
						style={{
							backgroundImage:
								"radial-gradient(circle at 20% 50%, rgba(99, 102, 241, 0.05) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(139, 92, 246, 0.05) 0%, transparent 50%)",
						}}
					></div>
				</div>

				<div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
						{/* Left Content */}
						<div className="space-y-8 animate-fade-in-up">
							<div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10 border border-indigo-200/50">
								<span className="w-2 h-2 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 animate-pulse mr-2"></span>
								<span className="text-sm font-semibold gradient-text">
									AI-Powered Education Platform
								</span>
							</div>

							<h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold leading-tight">
								<span className="block text-slate-900">
									Transform Your
								</span>
								<span className="block gradient-text">
									Education System
								</span>
							</h1>

							<p className="text-xl md:text-2xl text-slate-600 leading-relaxed font-normal">
								Revolutionize institutional management with
								automated attendance tracking, intelligent
								curriculum activities, and AI-powered insights
								that drive success.
							</p>

							<div className="flex flex-col sm:flex-row gap-4 pt-4">
								<Link to="/signup" className="btn-primary">
									<span className="flex items-center justify-center gap-2">
										Get Started Free
										<svg
											className="w-5 h-5"
											fill="none"
											stroke="currentColor"
											viewBox="0 0 24 24"
										>
											<path
												strokeLinecap="round"
												strokeLinejoin="round"
												strokeWidth={2}
												d="M13 7l5 5m0 0l-5 5m5-5H6"
											/>
										</svg>
									</span>
								</Link>
								<Link to="/about" className="btn-secondary">
									<span>Learn More</span>
								</Link>
							</div>

							{/* Stats */}
							<div className="grid grid-cols-3 gap-8 pt-8">
								<div>
									<p className="text-4xl font-display font-bold gradient-text">
										500+
									</p>
									<p className="text-slate-600 text-sm mt-1">
										Institutions
									</p>
								</div>
								<div>
									<p className="text-4xl font-display font-bold gradient-text">
										50K+
									</p>
									<p className="text-slate-600 text-sm mt-1">
										Active Users
									</p>
								</div>
								<div>
									<p className="text-4xl font-display font-bold gradient-text">
										99.9%
									</p>
									<p className="text-slate-600 text-sm mt-1">
										Uptime SLA
									</p>
								</div>
							</div>
						</div>

						{/* Right Content - Hero Visual */}
						<div
							className="hidden lg:block animate-fade-in"
							style={{ animationDelay: "0.2s" }}
						>
							<div className="relative">
								{/* Floating Elements */}
								<div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-3xl opacity-20 blur-2xl animate-float"></div>
								<div
									className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl opacity-20 blur-2xl animate-float"
									style={{ animationDelay: "1s" }}
								></div>

								{/* Main Card */}
								<div className="relative glass-effect rounded-3xl p-8 shadow-2xl">
									<img
										src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900&h=700&fit=crop"
										alt="Smart Learning Environment"
										className="rounded-2xl w-full"
									/>

									{/* Floating Badge */}
									<div className="absolute -bottom-6 -left-6 bg-gradient-to-br from-indigo-600 to-purple-600 text-white p-6 rounded-2xl shadow-2xl transform hover:scale-105 transition-all duration-500">
										<p className="text-2xl font-display font-bold">
											AI-Powered
										</p>
										<p className="text-indigo-100">
											Intelligent Automation
										</p>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* Features Section - Premium Design */}
			<section className="py-24 relative">
				<div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-50/50 to-transparent"></div>

				<div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="text-center mb-20 animate-fade-in-up">
						<h2 className="section-title">
							Powerful Features for Modern Education
						</h2>
						<p className="section-subtitle max-w-3xl mx-auto">
							Everything you need to manage your educational
							institution efficiently with cutting-edge technology
						</p>
					</div>

					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
						{/* Feature 1 */}
						<div
							className="card p-8 animate-fade-in-up"
							style={{ animationDelay: "0.1s" }}
						>
							<div className="feature-icon">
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
										d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
									/>
								</svg>
							</div>
							<h3 className="text-2xl font-display font-bold text-slate-900 mb-4">
								Automated Attendance
							</h3>
							<p className="text-slate-600 leading-relaxed">
								Track attendance in real-time with automated
								marking, instant notifications, and
								comprehensive reporting. Eliminate manual
								paperwork.
							</p>
						</div>

						{/* Feature 2 */}
						<div
							className="card p-8 animate-fade-in-up"
							style={{ animationDelay: "0.2s" }}
						>
							<div
								className="feature-icon"
								style={{
									background:
										"linear-gradient(135deg, #8b5cf6 0%, #d946ef 100%)",
								}}
							>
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
										d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
									/>
								</svg>
							</div>
							<h3 className="text-2xl font-display font-bold text-slate-900 mb-4">
								Curriculum Management
							</h3>
							<p className="text-slate-600 leading-relaxed">
								Create, schedule, and manage curriculum
								activities effortlessly. Upload materials, set
								deadlines, and track student progress.
							</p>
						</div>

						{/* Feature 3 */}
						<div
							className="card p-8 animate-fade-in-up"
							style={{ animationDelay: "0.3s" }}
						>
							<div
								className="feature-icon"
								style={{
									background:
										"linear-gradient(135deg, #d946ef 0%, #ec4899 100%)",
								}}
							>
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
										d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
									/>
								</svg>
							</div>
							<h3 className="text-2xl font-display font-bold text-slate-900 mb-4">
								AI-Powered Insights
							</h3>
							<p className="text-slate-600 leading-relaxed">
								Leverage GenAI for automated feedback, smart
								summaries, activity suggestions, and predictive
								analytics for better decisions.
							</p>
						</div>

						{/* Feature 4 */}
						<div
							className="card p-8 animate-fade-in-up"
							style={{ animationDelay: "0.4s" }}
						>
							<div
								className="feature-icon"
								style={{
									background:
										"linear-gradient(135deg, #10b981 0%, #059669 100%)",
								}}
							>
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
										d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
									/>
								</svg>
							</div>
							<h3 className="text-2xl font-display font-bold text-slate-900 mb-4">
								Performance Analytics
							</h3>
							<p className="text-slate-600 leading-relaxed">
								Comprehensive dashboards with real-time
								analytics, attendance trends, activity
								completion rates, and performance metrics.
							</p>
						</div>

						{/* Feature 5 */}
						<div
							className="card p-8 animate-fade-in-up"
							style={{ animationDelay: "0.5s" }}
						>
							<div
								className="feature-icon"
								style={{
									background:
										"linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
								}}
							>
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
										d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
									/>
								</svg>
							</div>
							<h3 className="text-2xl font-display font-bold text-slate-900 mb-4">
								Real-Time Notifications
							</h3>
							<p className="text-slate-600 leading-relaxed">
								Instant alerts for attendance updates,
								assignment deadlines, new activities, and
								important announcements to all stakeholders.
							</p>
						</div>

						{/* Feature 6 */}
						<div
							className="card p-8 animate-fade-in-up"
							style={{ animationDelay: "0.6s" }}
						>
							<div
								className="feature-icon"
								style={{
									background:
										"linear-gradient(135deg, #ec4899 0%, #be185d 100%)",
								}}
							>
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
										d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
									/>
								</svg>
							</div>
							<h3 className="text-2xl font-display font-bold text-slate-900 mb-4">
								Secure & Scalable
							</h3>
							<p className="text-slate-600 leading-relaxed">
								Enterprise-grade security with encrypted data
								storage, role-based access control, and scalable
								cloud infrastructure.
							</p>
						</div>
					</div>
				</div>
			</section>

			{/* Stats Section - Premium Design */}
			<section className="py-24 relative overflow-hidden">
				<div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600"></div>
				<div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-20"></div>

				<div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="grid grid-cols-2 md:grid-cols-4 gap-8">
						<div className="text-center animate-fade-in-up">
							<div className="mb-4">
								<p className="text-5xl md:text-6xl font-display font-bold text-white mb-2">
									500+
								</p>
								<p className="text-indigo-100 font-medium">
									Active Institutions
								</p>
							</div>
						</div>
						<div
							className="text-center animate-fade-in-up"
							style={{ animationDelay: "0.1s" }}
						>
							<div className="mb-4">
								<p className="text-5xl md:text-6xl font-display font-bold text-white mb-2">
									50K+
								</p>
								<p className="text-indigo-100 font-medium">
									Students Enrolled
								</p>
							</div>
						</div>
						<div
							className="text-center animate-fade-in-up"
							style={{ animationDelay: "0.2s" }}
						>
							<div className="mb-4">
								<p className="text-5xl md:text-6xl font-display font-bold text-white mb-2">
									2M+
								</p>
								<p className="text-indigo-100 font-medium">
									Attendance Records
								</p>
							</div>
						</div>
						<div
							className="text-center animate-fade-in-up"
							style={{ animationDelay: "0.3s" }}
						>
							<div className="mb-4">
								<p className="text-5xl md:text-6xl font-display font-bold text-white mb-2">
									99.9%
								</p>
								<p className="text-indigo-100 font-medium">
									System Uptime
								</p>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* How It Works - Premium Design */}
			<section className="py-24 relative">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="text-center mb-20 animate-fade-in-up">
						<h2 className="section-title">How It Works</h2>
						<p className="section-subtitle max-w-2xl mx-auto">
							Get started in three simple steps and transform your
							institution
						</p>
					</div>

					<div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
						{/* Connector Lines */}
						<div className="hidden md:block absolute top-24 left-0 right-0 h-0.5 bg-gradient-to-r from-indigo-200 via-purple-200 to-pink-200"></div>

						{/* Step 1 */}
						<div className="relative text-center animate-fade-in-up">
							<div className="relative inline-block mb-8">
								<div className="absolute inset-0 bg-gradient-to-br from-indigo-400 to-purple-400 rounded-full blur-2xl opacity-30"></div>
								<div className="relative w-24 h-24 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-full flex items-center justify-center mx-auto shadow-2xl">
									<span className="text-4xl font-display font-bold text-white">
										1
									</span>
								</div>
							</div>
							<h3 className="text-2xl font-display font-bold text-slate-900 mb-4">
								Sign Up
							</h3>
							<p className="text-slate-600 leading-relaxed">
								Create your account and choose your role -
								Student, Teacher, or Administrator. Quick and
								easy setup process.
							</p>
						</div>

						{/* Step 2 */}
						<div
							className="relative text-center animate-fade-in-up"
							style={{ animationDelay: "0.2s" }}
						>
							<div className="relative inline-block mb-8">
								<div className="absolute inset-0 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full blur-2xl opacity-30"></div>
								<div className="relative w-24 h-24 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center mx-auto shadow-2xl">
									<span className="text-4xl font-display font-bold text-white">
										2
									</span>
								</div>
							</div>
							<h3 className="text-2xl font-display font-bold text-slate-900 mb-4">
								Configure
							</h3>
							<p className="text-slate-600 leading-relaxed">
								Set up your institution details, add courses,
								subjects, and invite team members to your
								platform.
							</p>
						</div>

						{/* Step 3 */}
						<div
							className="relative text-center animate-fade-in-up"
							style={{ animationDelay: "0.4s" }}
						>
							<div className="relative inline-block mb-8">
								<div className="absolute inset-0 bg-gradient-to-br from-pink-400 to-indigo-400 rounded-full blur-2xl opacity-30"></div>
								<div className="relative w-24 h-24 bg-gradient-to-br from-pink-600 to-indigo-600 rounded-full flex items-center justify-center mx-auto shadow-2xl">
									<span className="text-4xl font-display font-bold text-white">
										3
									</span>
								</div>
							</div>
							<h3 className="text-2xl font-display font-bold text-slate-900 mb-4">
								Manage & Grow
							</h3>
							<p className="text-slate-600 leading-relaxed">
								Start managing attendance, creating activities,
								and tracking performance with powerful AI-driven
								insights.
							</p>
						</div>
					</div>
				</div>
			</section>

			{/* CTA Section - Premium Design */}
			<section className="py-32 relative overflow-hidden">
				<div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-indigo-900 to-purple-900"></div>
				<div className="absolute inset-0">
					<div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl animate-float"></div>
					<div
						className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-float"
						style={{ animationDelay: "2s" }}
					></div>
				</div>

				<div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
					<div className="animate-fade-in-up">
						<h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6 leading-tight">
							Ready to Transform Your <br />
							<span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
								Educational Institution?
							</span>
						</h2>
						<p className="text-xl md:text-2xl text-slate-300 mb-12 max-w-3xl mx-auto leading-relaxed">
							Join hundreds of educational institutions already
							using Smart Curriculum to streamline operations and
							enhance student success.
						</p>
						<div className="flex flex-col sm:flex-row gap-6 justify-center">
							<Link to="/signup" className="btn-primary text-lg">
								<span className="flex items-center justify-center gap-2">
									Start Free Trial
									<svg
										className="w-5 h-5"
										fill="none"
										stroke="currentColor"
										viewBox="0 0 24 24"
									>
										<path
											strokeLinecap="round"
											strokeLinejoin="round"
											strokeWidth={2}
											d="M13 7l5 5m0 0l-5 5m5-5H6"
										/>
									</svg>
								</span>
							</Link>
							<Link
								to="/contact"
								className="btn-secondary text-lg"
							>
								<span>Contact Sales</span>
							</Link>
						</div>

						{/* Trust Indicators */}
						<div className="mt-16 pt-16 border-t border-white/10">
							<p className="text-slate-400 text-sm mb-8">
								TRUSTED BY LEADING INSTITUTIONS
							</p>
							<div className="flex flex-wrap justify-center items-center gap-12 opacity-50">
								<div className="text-white font-semibold text-lg">
									University A
								</div>
								<div className="text-white font-semibold text-lg">
									College B
								</div>
								<div className="text-white font-semibold text-lg">
									Institute C
								</div>
								<div className="text-white font-semibold text-lg">
									Academy D
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
		</div>
	);
};

export default Home;
