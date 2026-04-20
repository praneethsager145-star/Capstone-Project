import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Signup = () => {
	const navigate = useNavigate();
	const { register } = useAuth();

	const [formData, setFormData] = useState({
		fullName: "",
		email: "",
		password: "",
		confirmPassword: "",
		institution: "",
		department: "",
		phoneNumber: "",
		agreeToTerms: false,
	});
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState(null);
	const [success, setSuccess] = useState(false);

	const handleChange = (e) => {
		const { name, value, type, checked } = e.target;
		setFormData((prev) => ({
			...prev,
			[name]: type === "checkbox" ? checked : value,
		}));
		setError(null);
	};

	const handleSubmit = async (e) => {
		e.preventDefault();

		// Validation
		if (formData.password !== formData.confirmPassword) {
			setError("Passwords do not match!");
			return;
		}

		if (formData.password.length < 6) {
			setError("Password must be at least 6 characters long");
			return;
		}

		if (!formData.agreeToTerms) {
			setError("Please agree to the terms and conditions");
			return;
		}

		setIsLoading(true);
		setError(null);

		try {
			const result = await register({
				name: formData.fullName,
				email: formData.email,
				password: formData.password,
				role: "student",
				institution: formData.institution,
				department: formData.department,
				phoneNumber: formData.phoneNumber,
			});

			if (result.success) {
				setSuccess(true);
				setTimeout(() => {
					navigate("/dashboard");
				}, 1500);
			} else {
				setError(result.error || "Registration failed");
			}
		} catch (err) {
			setError("An unexpected error occurred");
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center p-4 relative overflow-hidden">
			{/* Animated Background Blobs */}
			<div className="absolute inset-0 overflow-hidden pointer-events-none">
				<div className="absolute -top-40 -right-40 w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
				<div className="absolute -bottom-40 -left-40 w-96 h-96 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
				<div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
			</div>

			{/* Main Content */}
			<div className="relative w-full max-w-6xl mx-auto">
				<div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
					{/* Left Side - Branding */}
					<div className="hidden lg:block space-y-8 animate-fade-in">
						{/* Logo/Badge */}
						<div className="inline-flex items-center gap-3 px-6 py-3 bg-white/90 backdrop-blur-sm rounded-full shadow-xl shadow-purple-500/10 border border-purple-100">
							<div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center">
								<svg
									className="w-5 h-5 text-white"
									fill="currentColor"
									viewBox="0 0 20 20"
								>
									<path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
								</svg>
							</div>
							<span className="text-sm font-bold text-slate-900">
								Smart Curriculum Platform
							</span>
						</div>

						{/* Headline */}
						<div className="space-y-6">
							<h1 className="text-5xl lg:text-6xl xl:text-7xl font-black leading-tight tracking-tight">
								<span className="block text-slate-900 mb-2">
									Transform Your
								</span>
								<span className="block bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
									Learning Journey
								</span>
							</h1>
							<div className="h-1.5 w-20 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full"></div>
							<p className="text-xl text-slate-600 leading-relaxed max-w-md">
								Join thousands of educators and students already
								using our platform to achieve extraordinary
								results.
							</p>
						</div>

						{/* Features Grid */}
						<div className="grid grid-cols-1 gap-4 pt-4">
							<div className="flex items-center gap-4 p-4 rounded-2xl bg-white/70 backdrop-blur-sm border border-slate-200/60 hover:shadow-lg transition-all duration-300">
								<div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-purple-500/30">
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
											d="M13 10V3L4 14h7v7l9-11h-7z"
										/>
									</svg>
								</div>
								<div>
									<h3 className="font-bold text-slate-900 text-base">
										Lightning Fast Setup
									</h3>
									<p className="text-sm text-slate-600">
										Get started in under 60 seconds
									</p>
								</div>
							</div>

							<div className="flex items-center gap-4 p-4 rounded-2xl bg-white/70 backdrop-blur-sm border border-slate-200/60 hover:shadow-lg transition-all duration-300">
								<div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-indigo-500/30">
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
											d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
										/>
									</svg>
								</div>
								<div>
									<h3 className="font-bold text-slate-900 text-base">
										Bank-Level Security
									</h3>
									<p className="text-sm text-slate-600">
										Your data is always protected
									</p>
								</div>
							</div>

							<div className="flex items-center gap-4 p-4 rounded-2xl bg-white/70 backdrop-blur-sm border border-slate-200/60 hover:shadow-lg transition-all duration-300">
								<div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-500 to-pink-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-pink-500/30">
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
											d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
										/>
									</svg>
								</div>
								<div>
									<h3 className="font-bold text-slate-900 text-base">
										Global Community
									</h3>
									<p className="text-sm text-slate-600">
										Learn together, grow together
									</p>
								</div>
							</div>
						</div>
					</div>

					{/* Right Side - Signup Form */}
					<div className="w-full max-w-md mx-auto lg:mx-0 animate-fade-in animation-delay-200">
						<div className="bg-white rounded-3xl shadow-2xl shadow-slate-900/10 border border-slate-200/60 p-8 sm:p-10">
							{/* Header */}
							<div className="text-center mb-8">
								<div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-600 to-indigo-600 mb-4 shadow-lg shadow-purple-500/30">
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
											d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
										/>
									</svg>
								</div>
								<h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-2">
									Create Account
								</h2>
								<p className="text-slate-600 text-sm">
									Start your journey today — it's free!
								</p>
							</div>

							{success ? (
								<div className="text-center py-8">
									<div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 mb-5 shadow-2xl shadow-green-500/40">
										<svg
											className="w-8 h-8 text-white"
											fill="none"
											stroke="currentColor"
											viewBox="0 0 24 24"
										>
											<path
												strokeLinecap="round"
												strokeLinejoin="round"
												strokeWidth={3}
												d="M5 13l4 4L19 7"
											/>
										</svg>
									</div>
									<h3 className="text-xl font-bold text-slate-900 mb-2">
										Welcome Aboard!
									</h3>
									<p className="text-slate-600">
										Redirecting to your dashboard...
									</p>
								</div>
							) : (
								<form
									onSubmit={handleSubmit}
									className="space-y-5"
								>
									{/* Error Message */}
									{error && (
										<div className="p-4 rounded-xl bg-red-50 border border-red-200 animate-fade-in">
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
									)}

									{/* Full Name */}
									<div>
										<label
											htmlFor="fullName"
											className="block text-sm font-semibold text-slate-900 mb-2"
										>
											Full Name
										</label>
										<input
											id="fullName"
											name="fullName"
											type="text"
											required
											value={formData.fullName}
											onChange={handleChange}
											className="block w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-purple-600/20 focus:border-purple-600 transition-all duration-200"
											placeholder="John Doe"
										/>
									</div>

									{/* Email */}
									<div>
										<label
											htmlFor="email"
											className="block text-sm font-semibold text-slate-900 mb-2"
										>
											Email Address
										</label>
										<input
											id="email"
											name="email"
											type="email"
											required
											value={formData.email}
											onChange={handleChange}
											className="block w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-purple-600/20 focus:border-purple-600 transition-all duration-200"
											placeholder="you@example.com"
										/>
									</div>

									{/* Password */}
									<div>
										<label
											htmlFor="password"
											className="block text-sm font-semibold text-slate-900 mb-2"
										>
											Password
										</label>
										<input
											id="password"
											name="password"
											type="password"
											required
											value={formData.password}
											onChange={handleChange}
											className="block w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-purple-600/20 focus:border-purple-600 transition-all duration-200"
											placeholder="••••••••••"
										/>
										<p className="mt-1.5 text-xs text-slate-500">
											Minimum 6 characters
										</p>
									</div>

									{/* Confirm Password */}
									<div>
										<label
											htmlFor="confirmPassword"
											className="block text-sm font-semibold text-slate-900 mb-2"
										>
											Confirm Password
										</label>
										<input
											id="confirmPassword"
											name="confirmPassword"
											type="password"
											required
											value={formData.confirmPassword}
											onChange={handleChange}
											className="block w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-purple-600/20 focus:border-purple-600 transition-all duration-200"
											placeholder="••••••••••"
										/>
									</div>

									{/* Optional Fields Collapsible */}
									<details className="group">
										<summary className="flex items-center gap-2 cursor-pointer text-sm font-semibold text-purple-600 hover:text-purple-700 transition-colors">
											<svg
												className="w-4 h-4 transition-transform group-open:rotate-90"
												fill="none"
												stroke="currentColor"
												viewBox="0 0 24 24"
											>
												<path
													strokeLinecap="round"
													strokeLinejoin="round"
													strokeWidth={2}
													d="M9 5l7 7-7 7"
												/>
											</svg>
											Additional Information (Optional)
										</summary>
										<div className="mt-4 space-y-4 pl-6">
											{/* Institution */}
											<div>
												<label
													htmlFor="institution"
													className="block text-sm font-medium text-slate-700 mb-1.5"
												>
													Institution
												</label>
												<input
													id="institution"
													name="institution"
													type="text"
													value={formData.institution}
													onChange={handleChange}
													className="block w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-600/20 focus:border-purple-600 transition-all duration-200 text-sm"
													placeholder="Your university or company"
												/>
											</div>

											{/* Department */}
											<div>
												<label
													htmlFor="department"
													className="block text-sm font-medium text-slate-700 mb-1.5"
												>
													Department
												</label>
												<input
													id="department"
													name="department"
													type="text"
													value={formData.department}
													onChange={handleChange}
													className="block w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-600/20 focus:border-purple-600 transition-all duration-200 text-sm"
													placeholder="e.g., Computer Science"
												/>
											</div>

											{/* Phone */}
											<div>
												<label
													htmlFor="phoneNumber"
													className="block text-sm font-medium text-slate-700 mb-1.5"
												>
													Phone Number
												</label>
												<input
													id="phoneNumber"
													name="phoneNumber"
													type="tel"
													value={formData.phoneNumber}
													onChange={handleChange}
													className="block w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-600/20 focus:border-purple-600 transition-all duration-200 text-sm"
													placeholder="+1 (555) 123-4567"
												/>
											</div>
										</div>
									</details>

									{/* Terms Checkbox */}
									<div className="flex items-start gap-3">
										<input
											id="agreeToTerms"
											name="agreeToTerms"
											type="checkbox"
											checked={formData.agreeToTerms}
											onChange={handleChange}
											className="w-4 h-4 mt-0.5 text-purple-600 border-slate-300 rounded focus:ring-4 focus:ring-purple-600/20 transition-all cursor-pointer"
										/>
										<label
											htmlFor="agreeToTerms"
											className="text-sm text-slate-600 cursor-pointer"
										>
											I agree to the{" "}
											<Link
												to="/terms"
												className="font-semibold text-purple-600 hover:text-purple-700 transition-colors"
											>
												Terms of Service
											</Link>{" "}
											and{" "}
											<Link
												to="/privacy"
												className="font-semibold text-purple-600 hover:text-purple-700 transition-colors"
											>
												Privacy Policy
											</Link>
										</label>
									</div>

									{/* Submit Button */}
									<button
										type="submit"
										disabled={isLoading}
										className="relative w-full py-3.5 px-6 bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-600 bg-[length:200%_100%] text-white font-bold text-base rounded-xl shadow-lg shadow-purple-500/30 hover:shadow-xl hover:shadow-purple-500/40 focus:outline-none focus:ring-4 focus:ring-purple-600/20 disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-300 hover:-translate-y-0.5 hover:bg-[position:100%_0] group"
									>
										{isLoading ? (
											<span className="flex items-center justify-center">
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
												Creating account...
											</span>
										) : (
											<span className="flex items-center justify-center">
												Create Account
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
											</span>
										)}
									</button>
								</form>
							)}

							{/* Sign In Link */}
							<p className="mt-8 text-center text-sm text-slate-600">
								Already have an account?{" "}
								<Link
									to="/login"
									className="font-semibold text-purple-600 hover:text-purple-700 transition-colors"
								>
									Sign in →
								</Link>
							</p>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Signup;
