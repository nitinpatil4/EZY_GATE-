const express = require("express");
const router = express.Router();
const {
  signup,
  login,
  logout,
  checkEmail,
  verifySecurityAnswer,
  resetPassword,
} = require("../controllers/user.controller");
const { auth, authorize } = require("../middlewares/auth");

// Public routes (no authentication required)
router.post("/signup", signup);
router.post("/login", login);
router.post("/logout", logout);
router.post("/check-email", checkEmail);
router.post("/verify-security-answer", verifySecurityAnswer);
router.post("/reset-password", resetPassword);

// Protected routes (authentication required)

// Admin only routes
router.get("/admin/users", auth, authorize("admin"), (req, res) => {
  // TODO: Implement get all users for admin
  res.json({ message: "Admin users route - to be implemented" });
});

module.exports = router;
