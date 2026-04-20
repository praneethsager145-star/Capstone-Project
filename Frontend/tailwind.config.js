/** @type {import('tailwindcss').Config} */
export default {
	content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
	theme: {
		extend: {
			colors: {
				primary: {
					50: "#eef2ff",
					100: "#e0e7ff",
					200: "#c7d2fe",
					300: "#a5b4fc",
					400: "#818cf8",
					500: "#6366f1",
					600: "#4f46e5",
					700: "#4338ca",
					800: "#3730a3",
					900: "#312e81",
					950: "#1e1b4b",
				},
				secondary: {
					50: "#faf5ff",
					100: "#f3e8ff",
					200: "#e9d5ff",
					300: "#d8b4fe",
					400: "#c084fc",
					500: "#a855f7",
					600: "#9333ea",
					700: "#7e22ce",
					800: "#6b21a8",
					900: "#581c87",
					950: "#3b0764",
				},
			},
			fontFamily: {
				sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
				display: ["Sora", "Inter", "sans-serif"],
			},
			animation: {
				"fade-in": "fadeIn 0.8s cubic-bezier(0.4, 0, 0.2, 1)",
				"fade-in-up": "fadeInUp 1s cubic-bezier(0.4, 0, 0.2, 1)",
				"slide-up": "slideUp 1s cubic-bezier(0.4, 0, 0.2, 1)",
				float: "float 6s ease-in-out infinite",
				shimmer: "shimmer 3s infinite",
				gradient: "gradient 8s ease infinite",
				"scale-in": "scaleIn 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
				"bounce-slow": "bounce 3s infinite",
			},
			keyframes: {
				fadeIn: {
					"0%": { opacity: "0" },
					"100%": { opacity: "1" },
				},
				fadeInUp: {
					"0%": {
						opacity: "0",
						transform: "translateY(40px)",
					},
					"100%": {
						opacity: "1",
						transform: "translateY(0)",
					},
				},
				slideUp: {
					"0%": {
						transform: "translateY(60px)",
						opacity: "0",
					},
					"100%": {
						transform: "translateY(0)",
						opacity: "1",
					},
				},
				float: {
					"0%, 100%": {
						transform: "translateY(0) rotate(0deg)",
					},
					"50%": {
						transform: "translateY(-20px) rotate(2deg)",
					},
				},
				shimmer: {
					"0%": { backgroundPosition: "-1000px 0" },
					"100%": { backgroundPosition: "1000px 0" },
				},
				gradient: {
					"0%, 100%": {
						backgroundPosition: "0% 50%",
					},
					"50%": {
						backgroundPosition: "100% 50%",
					},
				},
				scaleIn: {
					"0%": {
						transform: "scale(0.9)",
						opacity: "0",
					},
					"100%": {
						transform: "scale(1)",
						opacity: "1",
					},
				},
			},
			backgroundImage: {
				"gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
				"gradient-conic":
					"conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
				"mesh-gradient":
					"linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(168, 85, 247, 0.1) 100%)",
			},
			boxShadow: {
				soft: "0 2px 15px rgba(0, 0, 0, 0.05)",
				medium: "0 4px 30px rgba(0, 0, 0, 0.08)",
				large: "0 10px 60px rgba(0, 0, 0, 0.12)",
				glow: "0 0 30px rgba(99, 102, 241, 0.3)",
				"glow-lg": "0 0 60px rgba(99, 102, 241, 0.4)",
			},
			backdropBlur: {
				xs: "2px",
			},
		},
	},
	plugins: [],
};
