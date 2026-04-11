const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: { value: true, message: "Name is required" },
      trim: true,
      maxlength: [100, "Name must be at most 100 characters"],
    },
    email: {
      type: String,
      required: { value: true, message: "Email is required" },
      unique: { value: true, message: "Email already exists" },
      lowercase: true,
      trim: true,
      match: {
        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        message: "Email format is invalid",
      },
    },
    password: {
      type: String,
      required: { value: true, message: "Password is required" },
      minlength: {
        value: 6,
        message: "Password must be at least 6 characters long",
      },
      select: false,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("User", userSchema);
