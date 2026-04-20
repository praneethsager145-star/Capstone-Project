import { Link } from "react-router-dom";

const About = () => {
	return (
		<div className="min-h-screen">
			{/* Hero Section */}
			<section className="relative bg-gradient-to-br from-primary-600 to-secondary-600 text-white pt-32 pb-20">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="text-center animate-slide-up">
						<h1 className="text-5xl md:text-6xl font-bold mb-6">
							About SmartCurriculum
						</h1>
						<p className="text-xl md:text-2xl text-primary-100 max-w-3xl mx-auto">
							Transforming education through intelligent
							automation and data-driven insights
						</p>
					</div>
				</div>
			</section>

			{/* Mission Section */}
			<section className="py-20 bg-white">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
						<div className="animate-fade-in">
							<h2 className="text-4xl font-bold text-gray-900 mb-6">
								Our Mission
							</h2>
							<p className="text-lg text-gray-600 mb-4 leading-relaxed">
								The primary objective of SmartCurriculum is to
								revolutionize academic activity tracking and
								attendance management by replacing traditional
								manual processes with a modern, data-driven
								digital platform.
							</p>
							<p className="text-lg text-gray-600 mb-4 leading-relaxed">
								We aim to simplify curriculum activity
								management, automate attendance tracking, and
								enhance communication between educators and
								students through innovative technology
								solutions.
							</p>
							<p className="text-lg text-gray-600 leading-relaxed">
								By leveraging the MERN stack (MongoDB,
								Express.js, React.js, Node.js) and GenAI
								features, we provide institutions with tools
								that streamline workflows, reduce manual
								intervention, and improve overall academic
								transparency.
							</p>
						</div>
						<div className="animate-fade-in">
							<img
								src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=600&fit=crop"
								alt="Students collaborating"
								className="rounded-2xl shadow-2xl"
							/>
						</div>
					</div>
				</div>
			</section>

			{/* Key Features Section */}
			<section className="py-20 bg-gray-50">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="text-center mb-16">
						<h2 className="section-title">
							What Makes Us Different
						</h2>
						<p className="section-subtitle">
							Innovative features designed for modern education
						</p>
					</div>

					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
						<div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-shadow">
							<div className="w-14 h-14 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mb-4">
								<svg
									className="w-8 h-8"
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
							<h3 className="text-xl font-bold text-gray-900 mb-3">
								Real-Time Processing
							</h3>
							<p className="text-gray-600">
								Instant attendance marking, live activity
								updates, and real-time synchronization across
								all devices.
							</p>
						</div>

						<div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-shadow">
							<div className="w-14 h-14 bg-secondary-100 text-secondary-600 rounded-lg flex items-center justify-center mb-4">
								<svg
									className="w-8 h-8"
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
							<h3 className="text-xl font-bold text-gray-900 mb-3">
								AI-Powered Automation
							</h3>
							<p className="text-gray-600">
								Leverage GenAI for automated feedback, smart
								summaries, and intelligent activity suggestions.
							</p>
						</div>

						<div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-shadow">
							<div className="w-14 h-14 bg-green-100 text-green-600 rounded-lg flex items-center justify-center mb-4">
								<svg
									className="w-8 h-8"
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
							<h3 className="text-xl font-bold text-gray-900 mb-3">
								Enterprise Security
							</h3>
							<p className="text-gray-600">
								Encrypted data storage, secure authentication,
								and role-based access control for maximum
								protection.
							</p>
						</div>

						<div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-shadow">
							<div className="w-14 h-14 bg-orange-100 text-orange-600 rounded-lg flex items-center justify-center mb-4">
								<svg
									className="w-8 h-8"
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
							<h3 className="text-xl font-bold text-gray-900 mb-3">
								Advanced Analytics
							</h3>
							<p className="text-gray-600">
								Comprehensive dashboards with attendance trends,
								performance metrics, and predictive insights.
							</p>
						</div>

						<div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-shadow">
							<div className="w-14 h-14 bg-pink-100 text-pink-600 rounded-lg flex items-center justify-center mb-4">
								<svg
									className="w-8 h-8"
									fill="none"
									stroke="currentColor"
									viewBox="0 0 24 24"
								>
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth={2}
										d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z"
									/>
								</svg>
							</div>
							<h3 className="text-xl font-bold text-gray-900 mb-3">
								Seamless Communication
							</h3>
							<p className="text-gray-600">
								Instant notifications, automated reminders, and
								direct messaging between teachers and students.
							</p>
						</div>

						<div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-shadow">
							<div className="w-14 h-14 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center mb-4">
								<svg
									className="w-8 h-8"
									fill="none"
									stroke="currentColor"
									viewBox="0 0 24 24"
								>
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth={2}
										d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"
									/>
								</svg>
							</div>
							<h3 className="text-xl font-bold text-gray-900 mb-3">
								Scalable Architecture
							</h3>
							<p className="text-gray-600">
								Built on MERN stack to support growth from small
								institutions to large universities seamlessly.
							</p>
						</div>
					</div>
				</div>
			</section>

			{/* Technology Stack */}
			<section className="py-20 bg-white">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="text-center mb-16">
						<h2 className="section-title">Our Technology Stack</h2>
						<p className="section-subtitle">
							Built with cutting-edge technologies for optimal
							performance
						</p>
					</div>

					<div className="grid grid-cols-2 md:grid-cols-4 gap-8">
						<div className="text-center p-6 bg-gray-50 rounded-xl hover:shadow-lg transition-shadow">
							<div className="w-20 h-20 mx-auto mb-4 bg-green-100 rounded-lg flex items-center justify-center">
								<svg
									className="w-12 h-12 text-green-600"
									viewBox="0 0 24 24"
									fill="currentColor"
								>
									<path d="M17.193 9.555c-1.264-5.58-4.252-7.414-4.573-8.115-.28-.394-.53-.954-.735-1.44-.036.495-.055.685-.523 1.184-.723.566-4.438 3.682-4.74 10.02-.282 5.912 4.27 9.435 4.888 9.884l.07.05A73.49 73.49 0 0111.91 24h.481c.114-1.032.284-2.056.51-3.07.417-.296.604-.463.85-.693a11.342 11.342 0 003.639-8.464c.01-.814-.103-1.662-.197-2.218zm-5.336 8.195s0-8.291.275-8.29c.213 0 .49 10.695.49 10.695-.381-.045-.765-1.76-.765-2.405z" />
								</svg>
							</div>
							<h3 className="font-bold text-gray-900">MongoDB</h3>
							<p className="text-sm text-gray-600">Database</p>
						</div>

						<div className="text-center p-6 bg-gray-50 rounded-xl hover:shadow-lg transition-shadow">
							<div className="w-20 h-20 mx-auto mb-4 bg-gray-100 rounded-lg flex items-center justify-center">
								<svg
									className="w-12 h-12 text-gray-700"
									viewBox="0 0 24 24"
									fill="currentColor"
								>
									<path d="M24 18.588a1.529 1.529 0 01-1.895-.72l-3.45-4.771-.5-.667-4.003 5.444a1.466 1.466 0 01-1.802.708l5.158-6.92-4.798-6.251a1.595 1.595 0 011.9.666l3.576 4.83 3.596-4.81a1.435 1.435 0 011.788-.668L21.708 7.9l-2.522 3.283a.666.666 0 000 .994l4.804 6.412zM.002 11.576l.42-2.075c1.154-4.103 5.858-5.81 9.094-3.27 1.895 1.489 2.368 3.597 2.275 5.973H1.116C.943 16.447 4.005 19.009 7.92 17.7a4.078 4.078 0 002.582-2.876c.207-.666.548-.78 1.174-.588a5.417 5.417 0 01-2.589 3.957 6.272 6.272 0 01-7.306-.933 6.575 6.575 0 01-1.64-3.858c0-.235-.08-.455-.134-.666A88.33 88.33 0 010 11.577zm1.127-.286h9.654c-.06-3.076-2.001-5.258-4.59-5.278-2.882-.04-4.944 2.094-5.071 5.264z" />
								</svg>
							</div>
							<h3 className="font-bold text-gray-900">
								Express.js
							</h3>
							<p className="text-sm text-gray-600">Backend</p>
						</div>

						<div className="text-center p-6 bg-gray-50 rounded-xl hover:shadow-lg transition-shadow">
							<div className="w-20 h-20 mx-auto mb-4 bg-blue-100 rounded-lg flex items-center justify-center">
								<svg
									className="w-12 h-12 text-blue-600"
									viewBox="0 0 24 24"
									fill="currentColor"
								>
									<path d="M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z" />
								</svg>
							</div>
							<h3 className="font-bold text-gray-900">
								React.js
							</h3>
							<p className="text-sm text-gray-600">Frontend</p>
						</div>

						<div className="text-center p-6 bg-gray-50 rounded-xl hover:shadow-lg transition-shadow">
							<div className="w-20 h-20 mx-auto mb-4 bg-green-100 rounded-lg flex items-center justify-center">
								<svg
									className="w-12 h-12 text-green-700"
									viewBox="0 0 24 24"
									fill="currentColor"
								>
									<path d="M11.998,24c-0.321,0-0.641-0.084-0.922-0.247l-2.936-1.737c-0.438-0.245-0.224-0.332-0.08-0.383 c0.585-0.203,0.703-0.25,1.328-0.604c0.065-0.037,0.151-0.023,0.218,0.017l2.256,1.339c0.082,0.045,0.197,0.045,0.272,0l8.795-5.076 c0.082-0.047,0.134-0.141,0.134-0.238V6.921c0-0.099-0.053-0.192-0.137-0.242l-8.791-5.072c-0.081-0.047-0.189-0.047-0.271,0 L3.075,6.68C2.99,6.729,2.936,6.825,2.936,6.921v10.15c0,0.097,0.054,0.189,0.139,0.235l2.409,1.392 c1.307,0.654,2.108-0.116,2.108-0.89V7.787c0-0.142,0.114-0.253,0.256-0.253h1.115c0.139,0,0.255,0.112,0.255,0.253v10.021 c0,1.745-0.95,2.745-2.604,2.745c-0.508,0-0.909,0-2.026-0.551L2.28,18.675c-0.57-0.329-0.922-0.945-0.922-1.604V6.921 c0-0.659,0.353-1.275,0.922-1.603l8.795-5.082c0.557-0.315,1.296-0.315,1.848,0l8.794,5.082c0.57,0.329,0.924,0.944,0.924,1.603 v10.15c0,0.659-0.354,1.273-0.924,1.604l-8.794,5.078C12.643,23.916,12.324,24,11.998,24z M19.099,13.993 c0-1.9-1.284-2.406-3.987-2.763c-2.731-0.361-3.009-0.548-3.009-1.187c0-0.528,0.235-1.233,2.258-1.233 c1.807,0,2.473,0.389,2.747,1.607c0.024,0.115,0.129,0.199,0.247,0.199h1.141c0.071,0,0.138-0.031,0.186-0.081 c0.048-0.054,0.074-0.123,0.067-0.196c-0.177-2.098-1.571-3.076-4.388-3.076c-2.508,0-4.004,1.058-4.004,2.833 c0,1.925,1.488,2.457,3.895,2.695c2.88,0.282,3.103,0.703,3.103,1.269c0,0.983-0.789,1.402-2.642,1.402 c-2.327,0-2.839-0.584-3.011-1.742c-0.02-0.124-0.126-0.215-0.253-0.215h-1.137c-0.141,0-0.254,0.112-0.254,0.253 c0,1.482,0.806,3.248,4.655,3.248C17.501,17.007,19.099,15.91,19.099,13.993z" />
								</svg>
							</div>
							<h3 className="font-bold text-gray-900">Node.js</h3>
							<p className="text-sm text-gray-600">Runtime</p>
						</div>
					</div>
				</div>
			</section>

			{/* Team Values */}
			<section className="py-20 bg-gradient-to-br from-primary-600 to-secondary-600 text-white">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="text-center mb-16">
						<h2 className="text-4xl md:text-5xl font-bold mb-4">
							Our Core Values
						</h2>
						<p className="text-xl text-primary-100">
							The principles that guide everything we do
						</p>
					</div>

					<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
						<div className="text-center">
							<div className="w-16 h-16 bg-white text-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
								<svg
									className="w-8 h-8"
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
							<h3 className="text-2xl font-bold mb-3">
								Innovation
							</h3>
							<p className="text-primary-100">
								Continuously evolving with cutting-edge
								technology to provide the best solutions for
								modern education.
							</p>
						</div>

						<div className="text-center">
							<div className="w-16 h-16 bg-white text-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
								<svg
									className="w-8 h-8"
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
							<h3 className="text-2xl font-bold mb-3">
								Collaboration
							</h3>
							<p className="text-primary-100">
								Fostering seamless communication and teamwork
								between educators, students, and administrators.
							</p>
						</div>

						<div className="text-center">
							<div className="w-16 h-16 bg-white text-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
								<svg
									className="w-8 h-8"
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
							<h3 className="text-2xl font-bold mb-3">
								Excellence
							</h3>
							<p className="text-primary-100">
								Delivering high-quality, reliable solutions that
								exceed expectations and drive academic success.
							</p>
						</div>
					</div>
				</div>
			</section>

			{/* CTA Section */}
			<section className="py-20 bg-white">
				<div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
					<h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
						Ready to Get Started?
					</h2>
					<p className="text-xl text-gray-600 mb-8">
						Join the institutions already transforming their
						academic management with SmartCurriculum.
					</p>
					<div className="flex flex-col sm:flex-row gap-4 justify-center">
						<Link to="/signup" className="btn-primary text-lg">
							Create Account
						</Link>
						<Link to="/contact" className="btn-outline text-lg">
							Contact Us
						</Link>
					</div>
				</div>
			</section>
		</div>
	);
};

export default About;
