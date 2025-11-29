const express = require("express");
const router = express.Router();

const authController = require("../controllers/auth");
const { auth, authorize } = require("../middlewares/auth");

// Public routes (no authentication required)
router.post("/signup", authController.signup);
router.post("/login", authController.login);
router.post("/logout", authController.logout);
router.post("/check-email", authController.checkEmail);
router.post("/verify-security-answer", authController.verifySecurityAnswer);
router.post("/reset-password", authController.resetPassword);

module.exports = router;
