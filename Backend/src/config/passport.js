import dotenv from "dotenv";
import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import User from "../models/User.js";

// Load environment variables
dotenv.config();

// Debug: Check if environment variables are loaded
console.log(
	"Google Client ID:",
	process.env.GOOGLE_CLIENT_ID ? "Loaded" : "NOT LOADED"
);
console.log(
	"Google Client Secret:",
	process.env.GOOGLE_CLIENT_SECRET ? "Loaded" : "NOT LOADED"
);

const googleClientID = process.env.GOOGLE_CLIENT_ID;
const googleClientSecret = process.env.GOOGLE_CLIENT_SECRET;
const callbackURL = `${
	process.env.BACKEND_URL || "http://localhost:5000"
}/api/auth/google/callback`;

if (!googleClientID || !googleClientSecret) {
	console.error(
		"ERROR: Google OAuth credentials not found in environment variables"
	);
	console.error("Please check your .env file");
}

console.log("Callback URL being used:", callbackURL);

passport.use(
	new GoogleStrategy(
		{
			clientID: googleClientID,
			clientSecret: googleClientSecret,
			callbackURL: "http://localhost:5000/api/auth/google/callback",
		},
		async (accessToken, refreshToken, profile, done) => {
			try {
				// Check if user already exists
				let user = await User.findOne({ googleId: profile.id });

				if (user) {
					return done(null, user);
				}

				// Check if user exists with same email
				user = await User.findOne({ email: profile.emails[0].value });

				if (user) {
					// Link Google account to existing user
					user.googleId = profile.id;
					await user.save();
					return done(null, user);
				}

				// Create new user
				user = await User.create({
					googleId: profile.id,
					name: profile.displayName,
					email: profile.emails[0].value,
					role: "student", // Default role
					isVerified: true, // Google accounts are pre-verified
				});

				done(null, user);
			} catch (error) {
				done(error, null);
			}
		}
	)
);

passport.serializeUser((user, done) => {
	done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
	try {
		const user = await User.findById(id);
		done(null, user);
	} catch (error) {
		done(error, null);
	}
});

export default passport;
