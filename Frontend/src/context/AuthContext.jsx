import React, { createContext, useState, useContext, useEffect } from "react";
import { authAPI } from "../services/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
	const [user, setUser] = useState(null);
	const [token, setToken] = useState(localStorage.getItem("token"));
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	// Load user on mount if token exists
	useEffect(() => {
		const loadUser = async () => {
			if (token) {
				try {
					const response = await authAPI.getProfile();
					setUser(response.data.user);
				} catch (err) {
					console.error("Failed to load user:", err);
					// Clear invalid token
					localStorage.removeItem("token");
					localStorage.removeItem("user");
					setToken(null);
				}
			}
			setLoading(false);
		};

		loadUser();
	}, [token]);

	const register = async (userData) => {
		try {
			setError(null);
			const response = await authAPI.register(userData);
			const { token: newToken, user: newUser } = response.data;

			// Save to localStorage
			localStorage.setItem("token", newToken);
			localStorage.setItem("user", JSON.stringify(newUser));

			// Update state
			setToken(newToken);
			setUser(newUser);

			return { success: true, data: response.data };
		} catch (err) {
			const errorMessage =
				err.response?.data?.message || "Registration failed";
			setError(errorMessage);
			return { success: false, error: errorMessage };
		}
	};

	const login = async (credentials) => {
		try {
			setError(null);
			console.log("AuthContext: Attempting login...");
			const response = await authAPI.login(credentials);
			console.log("AuthContext: Login response received:", response.data);
			const { token: newToken, user: newUser } = response.data;

			// Save to localStorage
			localStorage.setItem("token", newToken);
			localStorage.setItem("user", JSON.stringify(newUser));

			// Update state
			setToken(newToken);
			setUser(newUser);

			console.log("AuthContext: Login successful, user and token saved");
			return { success: true, data: response.data };
		} catch (err) {
			console.error("AuthContext: Login error:", err);
			console.error("AuthContext: Error response:", err.response?.data);
			const errorMessage = err.response?.data?.message || "Login failed";
			setError(errorMessage);
			return { success: false, error: errorMessage };
		}
	};

	const logout = async () => {
		try {
			await authAPI.logout();
		} catch (err) {
			console.error("Logout error:", err);
		} finally {
			// Clear localStorage
			localStorage.removeItem("token");
			localStorage.removeItem("user");

			// Clear state
			setToken(null);
			setUser(null);
		}
	};

	const updateProfile = async (profileData) => {
		try {
			setError(null);
			const response = await authAPI.updateProfile(profileData);
			const updatedUser = response.data.user;

			// Update localStorage
			localStorage.setItem("user", JSON.stringify(updatedUser));

			// Update state
			setUser(updatedUser);

			return { success: true, data: response.data };
		} catch (err) {
			const errorMessage =
				err.response?.data?.message || "Profile update failed";
			setError(errorMessage);
			return { success: false, error: errorMessage };
		}
	};

	const value = {
		user,
		token,
		loading,
		error,
		register,
		login,
		logout,
		updateProfile,
		setUser,
		setToken,
		isAuthenticated: !!token,
		isAdmin: user?.role === "admin",
		isTeacher: user?.role === "teacher",
		isStudent: user?.role === "student",
	};

	return (
		<AuthContext.Provider value={value}>{children}</AuthContext.Provider>
	);
};

export const useAuth = () => {
	const context = useContext(AuthContext);
	if (!context) {
		throw new Error("useAuth must be used within AuthProvider");
	}
	return context;
};

export default AuthContext;
