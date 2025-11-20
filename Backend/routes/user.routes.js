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

// Protected routes (authentication required)

// // Admin only routes
// router.get("/admin/users", auth, authorize("admin"), (req, res) => {
//   // TODO: Implement get all users for admin
//   res.json({ message: "Admin users route - to be implemented" });
// });

module.exports = router;
