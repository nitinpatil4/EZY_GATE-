const User = require("../../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { generateResetToken } = require("./helpers");

// ---------- Check email & return security question ----------
const checkEmail = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required",
      });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Email not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Email found",
      data: { securityQuestion: user.securityQuestion },
    });
  } catch (error) {
    console.error("Check email error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

// ---------- Verify security answer ----------
const verifySecurityAnswer = async (req, res) => {
  try {
    const { email, answer } = req.body;

    if (!email || !answer) {
      return res.status(400).json({
        success: false,
        message: "Email and answer are required",
      });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Email not found",
      });
    }

    const isAnswerValid = await bcrypt.compare(
      answer.toLowerCase().trim(),
      user.securityAnswer
    );

    if (!isAnswerValid) {
      return res.status(401).json({
        success: false,
        message: "Incorrect answer",
      });
    }

    const resetToken = generateResetToken(user._id);

    res.status(200).json({
      success: true,
      message: "Security answer verified successfully",
      data: { resetToken },
    });
  } catch (error) {
    console.error("Verify answer error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

// ---------- Reset Password ----------
const resetPassword = async (req, res) => {
  try {
    const { email, newPassword, resetToken } = req.body;

    if (!email || !newPassword || !resetToken) {
      return res.status(400).json({
        success: false,
        message: "Email, new password, and reset token are required",
      });
    }

    let decoded;
    try {
      decoded = jwt.verify(resetToken, process.env.JWT_SECRET);
      if (decoded.type !== "reset") throw new Error("Invalid token type");
    } catch (error) {
      return res.status(401).json({
        success: false,
        message: "Invalid or expired reset token",
      });
    }

    const user = await User.findById(decoded.userId);
    if (!user || user.email !== email) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const saltRounds = 12;
    const hashedPassword = await bcrypt.hash(newPassword, saltRounds);

    user.password = hashedPassword;
    await user.save();

    res.status(200).json({
      success: true,
      message: "Password reset successfully",
    });
  } catch (error) {
    console.error("Reset password error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

module.exports = {
  checkEmail,
  verifySecurityAnswer,
  resetPassword,
};
