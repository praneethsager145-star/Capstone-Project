import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

const Navbar = () => {
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const [isScrolled, setIsScrolled] = useState(false);
	const location = useLocation();

	useEffect(() => {
		const handleScroll = () => setIsScrolled(window.scrollY > 20);
		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	const isActive = (path) => location.pathname === path;

	// Check if current page has colored hero (About/Contact)
	const hasColoredHero = ["/about", "/contact"].includes(location.pathname);
	const shouldUseWhiteText = !isScrolled && hasColoredHero;

	return (
		<nav
			className={`fixed w-full top-0 z-50 transition-all duration-500 ${
				isScrolled
					? "glass-effect shadow-large"
					: hasColoredHero
					? "bg-white/10 backdrop-blur-md"
					: "bg-transparent"
			}`}
		>
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="flex justify-between items-center h-20">
					{/* Logo */}
					<Link to="/" className="flex items-center space-x-3 group">
						<div className="relative">
							<div
								className={`absolute inset-0 rounded-2xl blur-xl opacity-40 group-hover:opacity-60 transition-opacity duration-500 ${
									shouldUseWhiteText
										? "bg-white"
										: "bg-gradient-to-r from-indigo-600 to-purple-600"
								}`}
							></div>
							<div
								className={`relative p-2.5 rounded-2xl ${
									shouldUseWhiteText
										? "bg-white shadow-lg"
										: "bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-700 shadow-glow"
								}`}
							>
								<svg
									className={`w-7 h-7 ${
										shouldUseWhiteText
											? "text-indigo-600"
											: "text-white"
									}`}
									fill="none"
									stroke="currentColor"
									viewBox="0 0 24 24"
									strokeWidth="2.5"
								>
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
									/>
								</svg>
							</div>
						</div>
						<span
							className={`text-2xl font-display font-bold ${
								shouldUseWhiteText
									? "text-white"
									: "bg-gradient-to-r from-indigo-700 via-purple-700 to-indigo-700 bg-clip-text text-transparent"
							}`}
						>
							SmartCurriculum
						</span>
					</Link>

					{/* Desktop Menu */}
					<div className="hidden lg:flex items-center space-x-1">
						{[
							{ path: "/", label: "Home" },
							{ path: "/about", label: "About" },
							{ path: "/contact", label: "Contact" },
						].map((item) => (
							<Link
								key={item.path}
								to={item.path}
								className={`relative px-5 py-2.5 rounded-xl font-medium transition-all duration-300 ${
									shouldUseWhiteText
										? isActive(item.path)
											? "text-white font-semibold"
											: "text-white/90 hover:text-white"
										: isActive(item.path)
										? "text-indigo-700"
										: "text-slate-700 hover:text-indigo-600"
								}`}
							>
								{item.label}
								{isActive(item.path) && (
									<span
										className={`absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 rounded-full ${
											shouldUseWhiteText
												? "bg-white"
												: "bg-gradient-to-r from-indigo-600 to-purple-600"
										}`}
									></span>
								)}
							</Link>
						))}
						<div className="ml-8 flex items-center space-x-3">
							<Link
								to="/login"
								className={`px-6 py-2.5 font-semibold rounded-xl transition-all duration-300 ${
									shouldUseWhiteText
										? "text-white hover:bg-white/20"
										: "text-indigo-700 hover:bg-indigo-50"
								}`}
							>
								Login
							</Link>
							<Link
								to="/signup"
								className={
									shouldUseWhiteText
										? "btn-secondary"
										: "btn-primary"
								}
							>
								<span>Get Started</span>
							</Link>
						</div>
					</div>

					{/* Mobile Menu Button */}
					<button
						onClick={() => setIsMenuOpen(!isMenuOpen)}
						className={`lg:hidden p-2.5 rounded-xl transition-all duration-300 ${
							shouldUseWhiteText
								? "hover:bg-white/20"
								: "hover:bg-slate-100"
						}`}
					>
						<svg
							className={`w-6 h-6 ${
								shouldUseWhiteText
									? "text-white"
									: "text-slate-700"
							}`}
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
						>
							{isMenuOpen ? (
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M6 18L18 6M6 6l12 12"
								/>
							) : (
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M4 6h16M4 12h16M4 18h16"
								/>
							)}
						</svg>
					</button>
				</div>

				{/* Mobile Menu */}
				{isMenuOpen && (
					<div className="lg:hidden py-6 space-y-2 animate-fade-in-up glass-effect rounded-2xl mt-4 mb-4 px-4">
						{[
							{ path: "/", label: "Home" },
							{ path: "/about", label: "About" },
							{ path: "/contact", label: "Contact" },
						].map((item) => (
							<Link
								key={item.path}
								to={item.path}
								className={`block px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
									isActive(item.path)
										? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-glow"
										: "text-slate-700 hover:bg-slate-100"
								}`}
								onClick={() => setIsMenuOpen(false)}
							>
								{item.label}
							</Link>
						))}
						<div className="pt-4 space-y-2">
							<Link
								to="/login"
								className="block px-6 py-3 text-center text-indigo-700 font-semibold rounded-xl hover:bg-indigo-50 transition-all duration-300"
								onClick={() => setIsMenuOpen(false)}
							>
								Login
							</Link>
							<Link
								to="/signup"
								className="block px-6 py-3 text-center bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold shadow-glow hover:shadow-glow-lg transition-all duration-300"
								onClick={() => setIsMenuOpen(false)}
							>
								Get Started
							</Link>
						</div>
					</div>
				)}
			</div>
		</nav>
	);
};

export default Navbar;
