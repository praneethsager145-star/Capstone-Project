import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const GoogleAuthSuccess = () => {
	const navigate = useNavigate();
	const [searchParams] = useSearchParams();
	const { user, setUser, setToken } = useAuth();

	useEffect(() => {
		const handleGoogleAuth = async () => {
			const token = searchParams.get("token");
			console.log("GoogleAuthSuccess - Token:", token);
			console.log(
				"GoogleAuthSuccess - All params:",
				Object.fromEntries(searchParams)
			);

			if (token) {
				try {
					// Store token
					localStorage.setItem("token", token);

					// Update context token
					if (setToken) {
						setToken(token);
					}

					// Fetch user profile
					const response = await fetch(
						"http://localhost:5000/api/auth/profile",
						{
							headers: {
								Authorization: `Bearer ${token}`,
							},
						}
					);

					console.log("Profile response status:", response.status);

					if (!response.ok) {
						throw new Error(
							`HTTP error! status: ${response.status}`
						);
					}

					const data = await response.json();
					console.log("Profile data:", data);

					if (data.user) {
						// Store user in localStorage
						localStorage.setItem("user", JSON.stringify(data.user));

						// Update context
						setUser(data.user);

						console.log("Redirecting to dashboard...");

						// Small delay to ensure state updates
						setTimeout(() => {
							navigate("/dashboard", { replace: true });
						}, 100);
					} else {
						console.error("No user data in response");
						navigate("/login?error=no_user_data", {
							replace: true,
						});
					}
				} catch (err) {
					console.error("Error in GoogleAuthSuccess:", err);
					navigate("/login?error=authentication_failed", {
						replace: true,
					});
				}
			} else {
				console.log("No token found in URL");
				navigate("/login?error=no_token", { replace: true });
			}
		};

		handleGoogleAuth();
	}, [searchParams, navigate, setUser, setToken]);

	return (
		<div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-indigo-50/30 to-purple-50/20">
			<div className="text-center">
				<div className="w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
				<p className="text-slate-600 font-medium">
					Completing Google Sign In...
				</p>
			</div>
		</div>
	);
};

export default GoogleAuthSuccess;
