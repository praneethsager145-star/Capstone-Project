import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
	{
		name: {
			type: String,
			required: [true, "Please provide your name"],
			trim: true,
			maxlength: [100, "Name cannot exceed 100 characters"],
		},
		email: {
			type: String,
			required: [true, "Please provide your email"],
			unique: true,
			lowercase: true,
			trim: true,
			match: [
				/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
				"Please provide a valid email",
			],
		},
		password: {
			type: String,
			minlength: [6, "Password must be at least 6 characters"],
			select: false,
		},
		googleId: {
			type: String,
			unique: true,
			sparse: true,
		},
		isVerified: {
			type: Boolean,
			default: false,
		},
		role: {
			type: String,
			enum: ["student", "teacher", "admin"],
			default: "student",
		},
		institution: {
			type: String,
			trim: true,
		},
		department: {
			type: String,
			trim: true,
		},
		profilePicture: {
			type: String,
			default: "",
		},
		bio: {
			type: String,
			maxlength: [500, "Bio cannot exceed 500 characters"],
		},
		phoneNumber: {
			type: String,
			trim: true,
		},
		resumes: [
			{
				type: mongoose.Schema.Types.ObjectId,
				ref: "Resume",
			},
		],
		isActive: {
			type: Boolean,
			default: true,
		},
		lastLogin: {
			type: Date,
		},
	},
	{
		timestamps: true,
	}
);

// Hash password before saving
userSchema.pre("save", async function (next) {
	if (!this.isModified("password")) {
		return next();
	}

	const salt = await bcrypt.genSalt(10);
	this.password = await bcrypt.hash(this.password, salt);
	next();
});

// Compare password method
userSchema.methods.comparePassword = async function (enteredPassword) {
	return await bcrypt.compare(enteredPassword, this.password);
};

// Remove password from JSON output
userSchema.methods.toJSON = function () {
	const obj = this.toObject();
	delete obj.password;
	return obj;
};

const User = mongoose.model("User", userSchema);

export default User;
