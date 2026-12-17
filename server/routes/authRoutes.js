
const express = require("express");

const {
  registerUser,
  loginUser,
  getMe
} = require("../controllers/authController");

const protect = require("../middleware/authMiddleware");
const validateRequest = require("../middleware/validateRequest");

const {
  validateRegister,
  validateLogin
} = require("../middleware/validators");

const router = express.Router();

// Registration
router.post(
  "/register",
  validateRegister,
  validateRequest,
  registerUser
);

// Login
router.post(
  "/login",
  validateLogin,
  validateRequest,
  loginUser
);

// Protected profile
router.get("/me", protect, getMe);

module.exports = router;
