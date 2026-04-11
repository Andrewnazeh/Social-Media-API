const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    text: {
      type: String,
      required: { value: true, message: "Comment text is required" },
      trim: true,
      maxlength: [500, "Comment must be at most 500 characters"],
    },
  },
  { timestamps: true },
);

const postSchema = new mongoose.Schema(
  {
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    content: {
      type: String,
      required: { value: true, message: "Post content is required" },
      trim: true,
      maxlength: [2000, "Post content must be at most 2000 characters"],
    },
    imageUrl: {
      type: String,
      trim: true,
      default: "",
    },
    likes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
    comments: [commentSchema],
  },
  { timestamps: true },
);

module.exports = mongoose.model("Post", postSchema);
