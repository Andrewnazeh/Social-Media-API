const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: { value: true, message: "Name is required" },
  },
  email: {
    type: String,
    required: { value: true, message: "Email is required" },
    unique: { value: true, message: "Email already exists" },
    // match: {
    //   value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    //   message: "Email format is invalid",
    // },
  },
  password: {
    type: String,
    required: { value: true, message: "Password is required" },
    // minlength: {
    //   value: Number(3),
    //   message: "Password must be at least 3 characters long",
    // },
  },
});

module.exports = mongoose.model("User", userSchema);
