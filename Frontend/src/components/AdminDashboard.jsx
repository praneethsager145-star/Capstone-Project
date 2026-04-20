import { useState, useEffect } from "react";
import { userAPI } from "../services/api";

const AdminDashboard = ({ user }) => {
	const [users, setUsers] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);
	const [successMessage, setSuccessMessage] = useState("");

	useEffect(() => {
		fetchUsers();
	}, []);

	const fetchUsers = async () => {
		try {
			setLoading(true);
			const response = await userAPI.getAllUsers();
			setUsers(response.data.users);
			setError(null);
		} catch (err) {
			setError(err.response?.data?.message || "Failed to load users");
		} finally {
			setLoading(false);
		}
	};

	const handleRoleChange = async (userId, newRole) => {
		try {
			await userAPI.updateUserRole(userId, newRole);
			setSuccessMessage(`User role updated to ${newRole}`);
			setTimeout(() => setSuccessMessage(""), 3000);
			fetchUsers(); // Refresh user list
		} catch (err) {
			setError(err.response?.data?.message || "Failed to update role");
		}
	};

	const handleToggleStatus = async (userId, currentStatus) => {
		try {
			if (currentStatus) {
				await userAPI.deactivateUser(userId);
				setSuccessMessage("User deactivated");
			} else {
				await userAPI.activateUser(userId);
				setSuccessMessage("User activated");
			}
			setTimeout(() => setSuccessMessage(""), 3000);
			fetchUsers(); // Refresh user list
		} catch (err) {
			setError(err.response?.data?.message || "Failed to update status");
		}
	};

	return (
		<div className="space-y-6">
			{/* Welcome Banner */}
			<div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 p-8 shadow-2xl">
				<div className="absolute inset-0 bg-black/10"></div>
				<div className="absolute -right-20 -top-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
				<div className="absolute -left-20 -bottom-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>

				<div className="relative z-10">
					<div className="flex items-center justify-between">
						<div>
							<h1 className="text-3xl font-display font-bold text-white mb-2">
								Admin Dashboard
							</h1>
							<p className="text-indigo-100 text-lg">
								Manage users and monitor system activity
							</p>
						</div>
						<div className="hidden sm:block">
							<div className="w-20 h-20 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
								<svg
									className="w-10 h-10 text-white"
									fill="none"
									stroke="currentColor"
									viewBox="0 0 24 24"
								>
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth={2}
										d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
									/>
								</svg>
							</div>
						</div>
					</div>
				</div>
			</div>

			{/* Success/Error Messages */}
			{successMessage && (
				<div className="p-4 rounded-xl bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 animate-fade-in shadow-lg">
					<div className="flex items-center gap-3">
						<div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center">
							<svg
								className="w-5 h-5 text-white"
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
						<span className="text-sm font-semibold text-green-700">
							{successMessage}
						</span>
					</div>
				</div>
			)}

			{error && (
				<div className="p-4 rounded-xl bg-gradient-to-r from-red-50 to-pink-50 border-2 border-red-200 animate-fade-in shadow-lg">
					<div className="flex items-center gap-3">
						<div className="w-10 h-10 rounded-full bg-red-500 flex items-center justify-center">
							<svg
								className="w-5 h-5 text-white"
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
						</div>
						<span className="text-sm font-semibold text-red-700">
							{error}
						</span>
					</div>
				</div>
			)}

			{/* Statistics Grid - Modern Cards */}
			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
				{/* Total Users Card */}
				<div className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-200 hover:border-indigo-300">
					<div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-500/10 to-transparent rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>
					<div className="relative">
						<div className="flex items-center justify-between mb-4">
							<div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-600 flex items-center justify-center shadow-lg">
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
							<span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full">
								All Users
							</span>
						</div>
						<div className="space-y-1">
							<div className="text-3xl font-bold text-slate-900">
								{users.length}
							</div>
							<div className="text-sm text-slate-600">
								Total Users
							</div>
						</div>
					</div>
				</div>

				{/* Active Users Card */}
				<div className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-200 hover:border-green-300">
					<div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-500/10 to-transparent rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>
					<div className="relative">
						<div className="flex items-center justify-between mb-4">
							<div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center shadow-lg">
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
										d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
									/>
								</svg>
							</div>
							<span className="text-xs font-semibold text-green-600 bg-green-50 px-2.5 py-1 rounded-full">
								Active
							</span>
						</div>
						<div className="space-y-1">
							<div className="text-3xl font-bold text-slate-900">
								{users.filter((u) => u.isActive).length}
							</div>
							<div className="text-sm text-slate-600">
								Active Users
							</div>
						</div>
					</div>
				</div>

				{/* Students Card */}
				<div className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-200 hover:border-blue-300">
					<div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-transparent rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>
					<div className="relative">
						<div className="flex items-center justify-between mb-4">
							<div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg">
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
										d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
									/>
								</svg>
							</div>
							<span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full">
								Students
							</span>
						</div>
						<div className="space-y-1">
							<div className="text-3xl font-bold text-slate-900">
								{
									users.filter((u) => u.role === "student")
										.length
								}
							</div>
							<div className="text-sm text-slate-600">
								Student Accounts
							</div>
						</div>
					</div>
				</div>

				{/* Teachers/Admins Card */}
				<div className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-200 hover:border-purple-300">
					<div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-500/10 to-transparent rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>
					<div className="relative">
						<div className="flex items-center justify-between mb-4">
							<div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center shadow-lg">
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
										d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
									/>
								</svg>
							</div>
							<span className="text-xs font-semibold text-purple-600 bg-purple-50 px-2.5 py-1 rounded-full">
								Staff
							</span>
						</div>
						<div className="space-y-1">
							<div className="text-3xl font-bold text-slate-900">
								{
									users.filter(
										(u) =>
											u.role === "teacher" ||
											u.role === "admin"
									).length
								}
							</div>
							<div className="text-sm text-slate-600">
								Teachers & Admins
							</div>
						</div>
					</div>
				</div>
			</div>

			{/* User Management Table */}
			<div className="rounded-2xl bg-white shadow-lg border border-slate-200 overflow-hidden">
				<div className="px-6 py-5 border-b border-slate-200 bg-gradient-to-r from-slate-50 to-white">
					<div className="flex items-center justify-between">
						<div>
							<h2 className="text-xl font-display font-bold text-slate-900">
								User Management
							</h2>
							<p className="text-sm text-slate-600 mt-1">
								Manage user roles and account status
							</p>
						</div>
						<div className="flex items-center gap-2">
							<span className="px-3 py-1.5 rounded-lg bg-indigo-50 text-indigo-700 text-sm font-semibold">
								{users.length} Users
							</span>
						</div>
					</div>
				</div>

				{loading ? (
					<div className="flex flex-col items-center justify-center py-16">
						<div className="relative">
							<div className="animate-spin rounded-full h-16 w-16 border-4 border-slate-200"></div>
							<div className="animate-spin rounded-full h-16 w-16 border-4 border-indigo-600 border-t-transparent absolute top-0"></div>
						</div>
						<p className="mt-4 text-slate-600 font-medium">
							Loading users...
						</p>
					</div>
				) : users.length === 0 ? (
					<div className="text-center py-16 px-6">
						<div className="w-20 h-20 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4">
							<svg
								className="w-10 h-10 text-slate-400"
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
						<h3 className="text-lg font-semibold text-slate-900 mb-2">
							No users found
						</h3>
						<p className="text-slate-600">
							There are no users in the system yet.
						</p>
					</div>
				) : (
					<div className="overflow-x-auto">
						<table className="min-w-full divide-y divide-slate-200">
							<thead className="bg-slate-50">
								<tr>
									<th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">
										User
									</th>
									<th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">
										Contact
									</th>
									<th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">
										Role
									</th>
									<th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">
										Institution
									</th>
									<th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">
										Status
									</th>
									<th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">
										Actions
									</th>
								</tr>
							</thead>
							<tbody className="bg-white divide-y divide-slate-100">
								{users.map((userItem) => (
									<tr
										key={userItem._id}
										className="hover:bg-slate-50/50 transition-colors"
									>
										<td className="px-6 py-4 whitespace-nowrap">
											<div className="flex items-center gap-3">
												<div className="relative">
													<div className="w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white font-bold text-sm shadow-md">
														{userItem.name
															.charAt(0)
															.toUpperCase()}
													</div>
													{userItem.isActive && (
														<div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-white"></div>
													)}
												</div>
												<div>
													<div className="text-sm font-semibold text-slate-900">
														{userItem.name}
													</div>
													<div className="text-xs text-slate-500">
														ID:{" "}
														{userItem._id.slice(-8)}
													</div>
												</div>
											</div>
										</td>
										<td className="px-6 py-4 whitespace-nowrap">
											<div className="space-y-1">
												<div className="text-sm text-slate-900 flex items-center gap-1.5">
													<svg
														className="w-3.5 h-3.5 text-slate-400"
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
													{userItem.email}
												</div>
												{userItem.phoneNumber && (
													<div className="text-xs text-slate-500 flex items-center gap-1.5">
														<svg
															className="w-3 h-3 text-slate-400"
															fill="none"
															stroke="currentColor"
															viewBox="0 0 24 24"
														>
															<path
																strokeLinecap="round"
																strokeLinejoin="round"
																strokeWidth={2}
																d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
															/>
														</svg>
														{userItem.phoneNumber}
													</div>
												)}
											</div>
										</td>
										<td className="px-6 py-4 whitespace-nowrap">
											<select
												value={userItem.role}
												onChange={(e) =>
													handleRoleChange(
														userItem._id,
														e.target.value
													)
												}
												disabled={
													userItem._id === user._id
												}
												className="text-sm font-semibold border-2 border-slate-200 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed bg-white hover:border-indigo-300 transition-colors"
											>
												<option value="student">
													👨‍🎓 Student
												</option>
												<option value="teacher">
													👨‍🏫 Teacher
												</option>
												<option value="admin">
													👑 Admin
												</option>
											</select>
										</td>
										<td className="px-6 py-4 whitespace-nowrap">
											<div className="text-sm text-slate-700">
												{userItem.institution || (
													<span className="text-slate-400 italic">
														Not specified
													</span>
												)}
											</div>
											{userItem.department && (
												<div className="text-xs text-slate-500 mt-0.5">
													{userItem.department}
												</div>
											)}
										</td>
										<td className="px-6 py-4 whitespace-nowrap">
											<span
												className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold ${
													userItem.isActive
														? "bg-green-100 text-green-700 ring-1 ring-green-200"
														: "bg-slate-100 text-slate-700 ring-1 ring-slate-200"
												}`}
											>
												<span
													className={`w-1.5 h-1.5 rounded-full ${
														userItem.isActive
															? "bg-green-500"
															: "bg-slate-400"
													}`}
												></span>
												{userItem.isActive
													? "Active"
													: "Inactive"}
											</span>
										</td>
										<td className="px-6 py-4 whitespace-nowrap">
											<button
												onClick={() =>
													handleToggleStatus(
														userItem._id,
														userItem.isActive
													)
												}
												disabled={
													userItem._id === user._id
												}
												className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all disabled:opacity-40 disabled:cursor-not-allowed transform hover:scale-105 ${
													userItem.isActive
														? "bg-red-100 text-red-700 hover:bg-red-200 hover:shadow-lg"
														: "bg-green-100 text-green-700 hover:bg-green-200 hover:shadow-lg"
												}`}
											>
												{userItem.isActive
													? "Deactivate"
													: "Activate"}
											</button>
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				)}
			</div>
		</div>
	);
};

export default AdminDashboard;
