import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Login = () => {
	const navigate = useNavigate();
	const { login, loading, error: authError } = useAuth();

	const [formData, setFormData] = useState({
		email: "",
		password: "",
		rememberMe: false,
	});
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState(null);
	const [loginSuccess, setLoginSuccess] = useState(false);

	const handleChange = (e) => {
		const { name, value, type, checked } = e.target;
		setFormData((prev) => ({
			...prev,
			[name]: type === "checkbox" ? checked : value,
		}));
		// Clear error when user types
		setError(null);
	};

	const handleSubmit = async (e) => {
		// Prevent double submission
		if (isLoading || loginSuccess) {
			return;
		}

		setIsLoading(true);
		setError(null);

		console.log("Attempting login with:", { email: formData.email });

		try {
			const result = await login({
				email: formData.email,
				password: formData.password,
			});

			console.log("Login result:", result);

			if (result && result.success) {
				console.log("Login successful, redirecting to dashboard");
				setLoginSuccess(true);
				// Small delay to ensure state updates
				setTimeout(() => {
					navigate("/dashboard", { replace: true });
				}, 100);
			} else {
				console.error(
					"Login failed:",
					result?.error || "Unknown error"
				);
				setError(
					result?.error ||
						"Login failed. Please check your credentials."
				);
				setIsLoading(false);
			}
		} catch (err) {
			console.error("Login exception:", err);
			setError(
				err.response?.data?.message ||
					err.message ||
					"Network error. Please check if the server is running."
			);
			setIsLoading(false);
		}
	};

	return (
		<div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
			{/* Advanced Background */}
			<div className="absolute inset-0">
				<div className="absolute inset-0 bg-gradient-to-br from-white via-indigo-50/30 to-purple-50/30"></div>
				<div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-indigo-400/15 to-purple-400/15 rounded-full blur-3xl"></div>
				<div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-purple-400/15 to-pink-400/15 rounded-full blur-3xl"></div>
			</div>

			<div className="relative max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
				{/* Left Side - Enterprise Branding & Value Proposition */}
				<div className="hidden lg:flex flex-col justify-center space-y-10 animate-fade-in">
					<div className="space-y-8">
						{/* Trust Badge */}
						<div className="inline-flex items-center px-5 py-2.5 rounded-full bg-white/80 backdrop-blur-sm border border-indigo-200/60 shadow-sm">
							<svg
								className="w-4 h-4 text-green-600 mr-2"
								fill="currentColor"
								viewBox="0 0 20 20"
							>
								<path
									fillRule="evenodd"
									d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
									clipRule="evenodd"
								/>
							</svg>
							<span className="text-sm font-semibold text-slate-700">
								Enterprise-Grade Security · SOC 2 Certified
							</span>
						</div>

						{/* Main Heading */}
						<div className="space-y-4">
							<h1 className="text-6xl md:text-7xl font-display font-black leading-[0.95] tracking-tight">
								<span className="block text-slate-900">
									Welcome to
								</span>
								<span className="block bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent animate-gradient">
									Smart Curriculum
								</span>
							</h1>
							<div className="h-1 w-24 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full"></div>
						</div>

						<p className="text-lg text-slate-600 leading-relaxed max-w-xl font-medium">
							Enterprise education management platform trusted by
							leading institutions worldwide. Manage curriculum,
							track progress, and leverage AI-powered analytics.
						</p>
					</div>

					{/* Enterprise Features */}
					<div className="space-y-5">
						<div className="flex items-start gap-5 p-5 rounded-2xl bg-white/60 backdrop-blur-sm border border-slate-200/60 hover:border-indigo-300 transition-all duration-300 hover:shadow-md">
							<div className="w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-600 to-indigo-700 flex items-center justify-center flex-shrink-0 shadow-lg shadow-indigo-500/30">
								<svg
									className="w-7 h-7 text-white"
									fill="none"
									stroke="currentColor"
									viewBox="0 0 24 24"
								>
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth={2.5}
										d="M13 10V3L4 14h7v7l9-11h-7z"
									/>
								</svg>
							</div>
							<div className="flex-1">
								<h3 className="font-display font-bold text-slate-900 text-lg mb-1.5">
									Lightning Fast
								</h3>
								<p className="text-slate-600 text-sm leading-relaxed">
									Real-time synchronization with 99.99% uptime
									SLA
								</p>
							</div>
						</div>

						<div className="flex items-start gap-5 p-5 rounded-2xl bg-white/60 backdrop-blur-sm border border-slate-200/60 hover:border-purple-300 transition-all duration-300 hover:shadow-md">
							<div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-600 to-purple-700 flex items-center justify-center flex-shrink-0 shadow-lg shadow-purple-500/30">
								<svg
									className="w-7 h-7 text-white"
									fill="none"
									stroke="currentColor"
									viewBox="0 0 24 24"
								>
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth={2.5}
										d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
									/>
								</svg>
							</div>
							<div className="flex-1">
								<h3 className="font-display font-bold text-slate-900 text-lg mb-1.5">
									Military-Grade Security
								</h3>
								<p className="text-slate-600 text-sm leading-relaxed">
									AES-256 encryption with multi-factor
									authentication
								</p>
							</div>
						</div>

						<div className="flex items-start gap-5 p-5 rounded-2xl bg-white/60 backdrop-blur-sm border border-slate-200/60 hover:border-pink-300 transition-all duration-300 hover:shadow-md">
							<div className="w-14 h-14 rounded-xl bg-gradient-to-br from-pink-600 to-pink-700 flex items-center justify-center flex-shrink-0 shadow-lg shadow-pink-500/30">
								<svg
									className="w-7 h-7 text-white"
									fill="none"
									stroke="currentColor"
									viewBox="0 0 24 24"
								>
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth={2.5}
										d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
									/>
								</svg>
							</div>
							<div className="flex-1">
								<h3 className="font-display font-bold text-slate-900 text-lg mb-1.5">
									AI-Powered Intelligence
								</h3>
								<p className="text-slate-600 text-sm leading-relaxed">
									Advanced analytics with predictive insights
								</p>
							</div>
						</div>
					</div>
				</div>

				{/* Right Side - Enterprise Login Form */}
				<div className="w-full max-w-lg mx-auto animate-fade-in-up">
					<div className="relative">
						{/* Premium Card with Enhanced Styling */}
						<div className="absolute inset-0 bg-gradient-to-br from-indigo-600/20 to-purple-600/20 rounded-3xl blur-2xl"></div>
						<div className="relative bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-slate-200/60 p-10 md:p-12">
							{/* Header Section */}
							<div className="text-center mb-10">
								<div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-700 mb-6 shadow-2xl shadow-indigo-500/40 animate-float">
									<svg
										className="w-10 h-10 text-white"
										fill="none"
										stroke="currentColor"
										viewBox="0 0 24 24"
									>
										<path
											strokeLinecap="round"
											strokeLinejoin="round"
											strokeWidth={2.5}
											d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
										/>
									</svg>
								</div>
								<h2 className="text-4xl font-display font-black text-slate-900 mb-3 tracking-tight">
									Welcome Back
								</h2>
								<p className="text-slate-600 font-medium">
									Sign in to access your enterprise dashboard
								</p>
							</div>

							<form
								onSubmit={(e) => {
									e.preventDefault();
									handleSubmit(e);
								}}
								className="space-y-6"
								noValidate
							>
								{/* Error Message */}
								{error && (
									<div className="p-4 rounded-xl bg-red-50 border-2 border-red-200 animate-fade-in">
										<div className="flex items-center gap-3">
											<svg
												className="w-5 h-5 text-red-600 flex-shrink-0"
												fill="none"
												stroke="currentColor"
												viewBox="0 0 24 24"
											>
												<path
													strokeLinecap="round"
													strokeLinejoin="round"
													strokeWidth={2}
													d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
												/>
											</svg>
											<span className="text-sm font-semibold text-red-700">
												{error}
											</span>
										</div>
									</div>
								)}{" "}
								{/* Email Field */}
								<div className="space-y-2.5">
									<label
										htmlFor="email"
										className="block text-sm font-bold text-slate-900 uppercase tracking-wide"
									>
										Email Address
									</label>
									<div className="relative group">
										<div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
											<svg
												className="h-5 w-5 text-slate-400 group-focus-within:text-indigo-600 transition-colors"
												fill="none"
												stroke="currentColor"
												viewBox="0 0 24 24"
											>
												<path
													strokeLinecap="round"
													strokeLinejoin="round"
													strokeWidth={2}
													d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
												/>
											</svg>
										</div>
										<input
											id="email"
											name="email"
											type="email"
											required
											value={formData.email}
											onChange={handleChange}
											className="block w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all duration-200 font-medium"
											placeholder="you@company.com"
										/>
									</div>
								</div>
								{/* Password Field */}
								<div className="space-y-2.5">
									<label
										htmlFor="password"
										className="block text-sm font-bold text-slate-900 uppercase tracking-wide"
									>
										Password
									</label>
									<div className="relative group">
										<div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
											<svg
												className="h-5 w-5 text-slate-400 group-focus-within:text-indigo-600 transition-colors"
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
										<input
											id="password"
											name="password"
											type="password"
											required
											value={formData.password}
											onChange={handleChange}
											className="block w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all duration-200 font-medium"
											placeholder="••••••••••••"
										/>
									</div>
								</div>
								{/* Remember Me & Forgot Password */}
								<div className="flex items-center justify-between">
									<div className="flex items-center">
										<input
											id="rememberMe"
											name="rememberMe"
											type="checkbox"
											checked={formData.rememberMe}
											onChange={handleChange}
											className="w-5 h-5 text-indigo-600 border-2 border-slate-300 rounded-lg focus:ring-4 focus:ring-indigo-500/20 transition-all cursor-pointer"
										/>
										<label
											htmlFor="rememberMe"
											className="ml-3 text-sm font-semibold text-slate-700 cursor-pointer"
										>
											Remember me for 30 days
										</label>
									</div>
									<Link
										to="/forgot-password"
										className="text-sm font-bold text-indigo-600 hover:text-indigo-700 transition-colors"
									>
										Forgot password?
									</Link>
								</div>
								{/* Submit Button */}
								<button
									type="submit"
									disabled={isLoading}
									className="relative w-full py-4 px-6 bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 text-white font-bold text-base rounded-xl shadow-lg shadow-indigo-500/40 hover:shadow-xl hover:shadow-indigo-500/50 focus:outline-none focus:ring-4 focus:ring-indigo-500/50 disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-300 hover:-translate-y-0.5 overflow-hidden group"
								>
									<span className="relative z-10 flex items-center justify-center">
										{isLoading ? (
											<>
												<svg
													className="animate-spin h-5 w-5 mr-3"
													fill="none"
													viewBox="0 0 24 24"
												>
													<circle
														className="opacity-25"
														cx="12"
														cy="12"
														r="10"
														stroke="currentColor"
														strokeWidth="4"
													></circle>
													<path
														className="opacity-75"
														fill="currentColor"
														d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
													></path>
												</svg>
												Authenticating...
											</>
										) : (
											<>
												Sign In to Dashboard
												<svg
													className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform"
													fill="none"
													stroke="currentColor"
													viewBox="0 0 24 24"
												>
													<path
														strokeLinecap="round"
														strokeLinejoin="round"
														strokeWidth={2.5}
														d="M13 7l5 5m0 0l-5 5m5-5H6"
													/>
												</svg>
											</>
										)}
									</span>
									<div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
								</button>
							</form>

							{/* Divider */}
							<div className="relative my-8">
								<div className="absolute inset-0 flex items-center">
									<div className="w-full border-t-2 border-slate-200"></div>
								</div>
								<div className="relative flex justify-center text-sm">
									<span className="px-4 bg-white text-slate-500 font-bold uppercase tracking-wider">
										Or continue with
									</span>
								</div>
							</div>

							{/* Social Login */}
							<button
								type="button"
								onClick={() =>
									(window.location.href =
										"http://localhost:5000/api/auth/google")
								}
								className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-white border-2 border-slate-200 rounded-xl text-slate-700 font-bold hover:bg-slate-50 hover:border-slate-300 focus:outline-none focus:ring-4 focus:ring-slate-200 transition-all duration-200 hover:-translate-y-0.5 shadow-sm hover:shadow-md"
							>
								<svg className="w-6 h-6" viewBox="0 0 24 24">
									<path
										fill="#4285F4"
										d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
									/>
									<path
										fill="#34A853"
										d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
									/>
									<path
										fill="#FBBC05"
										d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
									/>
									<path
										fill="#EA4335"
										d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
									/>
								</svg>
								Sign in with Google
							</button>

							{/* Sign Up Link */}
							<p className="mt-8 text-center text-sm text-slate-600">
								New to Smart Curriculum?{" "}
								<Link
									to="/signup"
									className="font-bold text-indigo-600 hover:text-indigo-700 transition-colors"
								>
									Create an account →
								</Link>
							</p>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Login;
