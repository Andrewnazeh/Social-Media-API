const express = require("express");

const authMiddleware = require("../middleware/auth-middleware");
const {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
  toggleLikePost,
  addComment,
} = require("../controllers/post-controllers");

const router = express.Router();

router.get("/", getAllPosts);
router.get("/:postId", getPostById);

router.post("/", authMiddleware, createPost);
router.put("/:postId", authMiddleware, updatePost);
router.delete("/:postId", authMiddleware, deletePost);
router.patch("/:postId/like", authMiddleware, toggleLikePost);
router.post("/:postId/comments", authMiddleware, addComment);

module.exports = router;
