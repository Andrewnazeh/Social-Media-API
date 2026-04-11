const mongoose = require("mongoose");
require("@dotenvx/dotenvx").config();

const connectDB = async (app) => {
  try {
    await mongoose.connect(process.env.MONGODB_URI).then(() => {
      app.listen(process.env.PORT || 5000, () => {
        console.log(`Server is running on port ${process.env.PORT || 5000}`);
      });
    });
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1); // Exit process with failure
  }
};

module.exports = connectDB;
