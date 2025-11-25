const express = require("express");
const router = express.Router();
const { registerUser, loginUser, verifyUser, resetPassword } = require("../Controllers/UserController");

// POST /api/users/signup → Register user
router.post("/signup", registerUser);

// POST /api/users/login → Login user
router.post("/login", loginUser);

// POST /api/users/verify → Verify email + mobile for forgot password
router.post("/verify", verifyUser);

// PUT /api/users/reset-password → Reset password
router.put("/reset-password", resetPassword);

module.exports = router;
