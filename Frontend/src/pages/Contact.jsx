import { useState } from "react";

const Contact = () => {
	const [formData, setFormData] = useState({
		name: "",
		email: "",
		subject: "",
		message: "",
	});

	const handleChange = (e) => {
		const { name, value } = e.target;
		setFormData((prev) => ({
			...prev,
			[name]: value,
		}));
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		console.log("Contact form submitted:", formData);
		// Add form submission logic here
		alert("Thank you for contacting us! We will get back to you soon.");
		setFormData({ name: "", email: "", subject: "", message: "" });
	};

	return (
		<div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50">
			{/* Header */}
			<section className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white pt-32 pb-16">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
					<h1 className="text-5xl md:text-6xl font-bold mb-6 animate-slide-up">
						Get in Touch
					</h1>
					<p className="text-xl text-primary-100 max-w-2xl mx-auto animate-fade-in">
						Have questions? We'd love to hear from you. Send us a
						message and we'll respond as soon as possible.
					</p>
				</div>
			</section>

			{/* Contact Section */}
			<section className="py-20">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
						{/* Contact Information */}
						<div className="lg:col-span-1 space-y-6">
							{/* Contact Card 1 */}
							<div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-shadow animate-fade-in">
								<div className="w-14 h-14 bg-primary-100 text-primary-600 rounded-xl flex items-center justify-center mb-4">
									<svg
										className="w-7 h-7"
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
								<h3 className="text-xl font-bold text-gray-900 mb-2">
									Email Us
								</h3>
								<p className="text-gray-600 mb-4">
									Our team is here to help.
								</p>
								<a
									href="mailto:info@smartcurriculum.com"
									className="text-primary-600 font-semibold hover:text-primary-700"
								>
									info@smartcurriculum.com
								</a>
								<br />
								<a
									href="mailto:support@smartcurriculum.com"
									className="text-primary-600 font-semibold hover:text-primary-700"
								>
									support@smartcurriculum.com
								</a>
							</div>

							{/* Contact Card 2 */}
							<div
								className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-shadow animate-fade-in"
								style={{ animationDelay: "0.1s" }}
							>
								<div className="w-14 h-14 bg-secondary-100 text-secondary-600 rounded-xl flex items-center justify-center mb-4">
									<svg
										className="w-7 h-7"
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
								</div>
								<h3 className="text-xl font-bold text-gray-900 mb-2">
									Call Us
								</h3>
								<p className="text-gray-600 mb-4">
									Mon-Fri from 9am to 6pm.
								</p>
								<a
									href="tel:+15551234567"
									className="text-primary-600 font-semibold hover:text-primary-700"
								>
									+1 (555) 123-4567
								</a>
								<br />
								<a
									href="tel:+15559876543"
									className="text-primary-600 font-semibold hover:text-primary-700"
								>
									+1 (555) 987-6543
								</a>
							</div>

							{/* Contact Card 3 */}
							<div
								className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-shadow animate-fade-in"
								style={{ animationDelay: "0.2s" }}
							>
								<div className="w-14 h-14 bg-green-100 text-green-600 rounded-xl flex items-center justify-center mb-4">
									<svg
										className="w-7 h-7"
										fill="none"
										stroke="currentColor"
										viewBox="0 0 24 24"
									>
										<path
											strokeLinecap="round"
											strokeLinejoin="round"
											strokeWidth={2}
											d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
										/>
										<path
											strokeLinecap="round"
											strokeLinejoin="round"
											strokeWidth={2}
											d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
										/>
									</svg>
								</div>
								<h3 className="text-xl font-bold text-gray-900 mb-2">
									Visit Us
								</h3>
								<p className="text-gray-600 mb-4">
									Come say hello at our office.
								</p>
								<address className="text-primary-600 font-semibold not-italic">
									123 Education Street
									<br />
									Learning District
									<br />
									City, State 12345
								</address>
							</div>

							{/* Social Media */}
							<div
								className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-shadow animate-fade-in"
								style={{ animationDelay: "0.3s" }}
							>
								<h3 className="text-xl font-bold text-gray-900 mb-4">
									Follow Us
								</h3>
								<div className="flex space-x-4">
									<a
										href="#"
										className="w-10 h-10 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center hover:bg-primary-600 hover:text-white transition-colors"
									>
										<svg
											className="w-5 h-5"
											fill="currentColor"
											viewBox="0 0 24 24"
										>
											<path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
										</svg>
									</a>
									<a
										href="#"
										className="w-10 h-10 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center hover:bg-primary-600 hover:text-white transition-colors"
									>
										<svg
											className="w-5 h-5"
											fill="currentColor"
											viewBox="0 0 24 24"
										>
											<path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
										</svg>
									</a>
									<a
										href="#"
										className="w-10 h-10 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center hover:bg-primary-600 hover:text-white transition-colors"
									>
										<svg
											className="w-5 h-5"
											fill="currentColor"
											viewBox="0 0 24 24"
										>
											<path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
										</svg>
									</a>
									<a
										href="#"
										className="w-10 h-10 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center hover:bg-primary-600 hover:text-white transition-colors"
									>
										<svg
											className="w-5 h-5"
											fill="currentColor"
											viewBox="0 0 24 24"
										>
											<path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
										</svg>
									</a>
								</div>
							</div>
						</div>

						{/* Contact Form */}
						<div className="lg:col-span-2">
							<div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 animate-slide-up">
								<h2 className="text-3xl font-bold text-gray-900 mb-6">
									Send us a Message
								</h2>
								<form
									onSubmit={handleSubmit}
									className="space-y-6"
								>
									{/* Name and Email */}
									<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
										<div>
											<label
												htmlFor="name"
												className="block text-sm font-semibold text-gray-700 mb-2"
											>
												Your Name
											</label>
											<input
												id="name"
												name="name"
												type="text"
												required
												value={formData.name}
												onChange={handleChange}
												className="input-field"
												placeholder="John Doe"
											/>
										</div>

										<div>
											<label
												htmlFor="email"
												className="block text-sm font-semibold text-gray-700 mb-2"
											>
												Your Email
											</label>
											<input
												id="email"
												name="email"
												type="email"
												required
												value={formData.email}
												onChange={handleChange}
												className="input-field"
												placeholder="you@example.com"
											/>
										</div>
									</div>

									{/* Subject */}
									<div>
										<label
											htmlFor="subject"
											className="block text-sm font-semibold text-gray-700 mb-2"
										>
											Subject
										</label>
										<input
											id="subject"
											name="subject"
											type="text"
											required
											value={formData.subject}
											onChange={handleChange}
											className="input-field"
											placeholder="How can we help you?"
										/>
									</div>

									{/* Message */}
									<div>
										<label
											htmlFor="message"
											className="block text-sm font-semibold text-gray-700 mb-2"
										>
											Message
										</label>
										<textarea
											id="message"
											name="message"
											rows="6"
											required
											value={formData.message}
											onChange={handleChange}
											className="input-field resize-none"
											placeholder="Tell us more about your inquiry..."
										/>
									</div>

									{/* Submit Button */}
									<button
										type="submit"
										className="w-full btn-primary text-lg py-4"
									>
										Send Message
									</button>
								</form>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* Map Section */}
			<section className="py-16 bg-gray-100">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="bg-white rounded-2xl shadow-lg overflow-hidden">
						<div className="aspect-w-16 aspect-h-9 bg-gray-200">
							<iframe
								src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.1841353218776!2d-73.98823492346618!3d40.748441735394826!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1699999999999!5m2!1sen!2sus"
								width="100%"
								height="450"
								style={{ border: 0 }}
								allowFullScreen=""
								loading="lazy"
								referrerPolicy="no-referrer-when-downgrade"
								title="Office Location"
							/>
						</div>
					</div>
				</div>
			</section>

			{/* FAQ Section */}
			<section className="py-20 bg-white">
				<div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="text-center mb-12">
						<h2 className="text-4xl font-bold text-gray-900 mb-4">
							Frequently Asked Questions
						</h2>
						<p className="text-xl text-gray-600">
							Can't find the answer you're looking for? Reach out
							to our team.
						</p>
					</div>

					<div className="space-y-6">
						<div className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
							<h3 className="text-lg font-bold text-gray-900 mb-2">
								What is SmartCurriculum?
							</h3>
							<p className="text-gray-600">
								SmartCurriculum is a comprehensive web
								application that automates attendance tracking
								and curriculum activity management for
								educational institutions using MERN stack and AI
								technology.
							</p>
						</div>

						<div className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
							<h3 className="text-lg font-bold text-gray-900 mb-2">
								How do I get started?
							</h3>
							<p className="text-gray-600">
								Simply sign up for an account, select your role
								(Student, Teacher, or Administrator), and start
								using the platform immediately. Our intuitive
								interface requires minimal training.
							</p>
						</div>

						<div className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
							<h3 className="text-lg font-bold text-gray-900 mb-2">
								Is my data secure?
							</h3>
							<p className="text-gray-600">
								Yes! We use enterprise-grade encryption, secure
								authentication protocols, and role-based access
								control to ensure your data is protected at all
								times.
							</p>
						</div>

						<div className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
							<h3 className="text-lg font-bold text-gray-900 mb-2">
								Do you offer customer support?
							</h3>
							<p className="text-gray-600">
								Absolutely! Our support team is available Monday
								through Friday, 9am to 6pm. Contact us via
								email, phone, or the form above.
							</p>
						</div>
					</div>
				</div>
			</section>
		</div>
	);
};

export default Contact;
