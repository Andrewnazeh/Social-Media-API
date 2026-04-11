const express = require("express");
const {
  getAllUsers,
  signup,
  login,
  getMyProfile,
  updateMyProfile,
  deleteMyProfile,
} = require("../controllers/user-controllers");
const authMiddleware = require("../middleware/auth-middleware");

const router = express.Router();

router.get("/", getAllUsers);
router.post("/signup", signup);
router.post("/login", login);
router.get("/me", authMiddleware, getMyProfile);
router.put("/me", authMiddleware, updateMyProfile);
router.delete("/me", authMiddleware, deleteMyProfile);

module.exports = router;
