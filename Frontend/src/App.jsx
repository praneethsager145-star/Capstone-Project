import {
	BrowserRouter as Router,
	Routes,
	Route,
	useLocation,
} from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Dashboard from "./pages/Dashboard";
import ResumeAnalysisDetail from "./components/ResumeAnalysisDetail";
import GoogleAuthSuccess from "./pages/GoogleAuthSuccess";

// Routes where the public Navbar/Footer should NOT appear
const APP_ROUTES = ["/dashboard", "/resume-analysis"];

function ScrollToTop() {
	const { pathname } = useLocation();
	useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
	return null;
}

function AppShell() {
	const { pathname } = useLocation();
	const isAppRoute = APP_ROUTES.some((r) => pathname.startsWith(r));

	return (
		<div className="flex flex-col min-h-screen">
			{!isAppRoute && <Navbar />}
			<main className={isAppRoute ? "" : "flex-grow"}>
				<Routes>
					<Route path="/" element={<Home />} />
					<Route path="/login" element={<Login />} />
					<Route path="/signup" element={<Signup />} />
					<Route path="/about" element={<About />} />
					<Route path="/contact" element={<Contact />} />
					<Route path="/dashboard" element={<Dashboard />} />
					<Route path="/resume-analysis/:id" element={<ResumeAnalysisDetail />} />
					<Route path="/auth/google/success" element={<GoogleAuthSuccess />} />
				</Routes>
			</main>
			{!isAppRoute && <Footer />}
		</div>
	);
}

function App() {
	return (
		<AuthProvider>
			<Router>
				<ScrollToTop />
				<AppShell />
			</Router>
		</AuthProvider>
	);
}

export default App;
