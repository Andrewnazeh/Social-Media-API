const express = require("express");
const { getAllUsers, signup } = require("../controllers/user-controllers");

const router = express.Router();

router.get("/", getAllUsers);
router.post("/signup", signup);

module.exports = router;
