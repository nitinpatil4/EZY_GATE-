const User = require("../models/user.model");
const Society = require("../models/society.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { use } = require("../routes/guard.routes");

// Helper function to generate JWT token
const generateToken = (userId) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
};

// Generate reset token (password reset)
const generateResetToken = (userId) => {
  return jwt.sign({ userId, type: "reset" }, process.env.JWT_SECRET, {
    expiresIn: "15m",
  });
};

// =======================
// Controllers
// =======================

// ---------- Signup ----------
const signup = async (req, res) => {
  try {
    const { name, email, password, securityQuestion, securityAnswer, role } =
      req.body;

    if (!name || !email || !password || !securityQuestion || !securityAnswer) {
      return res.status(400).json({
        success: false,
        message:
          "Name, email, password, security question, and security answer are required",
      });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User with this email already exists",
      });
    }

    const saltRounds = 12;
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    const hashedSecurityAnswer = await bcrypt.hash(
      securityAnswer.toLowerCase().trim(),
      saltRounds
    );

    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      securityQuestion,
      securityAnswer: hashedSecurityAnswer,
      role: role || "resident",
    });

    await newUser.save();

    const token = generateToken(newUser._id);

    // 👉 Cookie name based on role
    const cookieName = `${newUser.role}_token`;

    res.cookie(cookieName, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 7 * 24 * 60 * 60 * 1000,
      sameSite: "strict",
    });

    const userResponse = {
      id: newUser._id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
      createdAt: newUser.createdAt,
    };

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      user: userResponse,
    });
  } catch (error) {
    console.error("Signup error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

// ---------- Login ----------
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    const token = generateToken(user._id);

    // 👉 Role-specific cookie name
    const cookieName = `${user.role}_token`;

    res.cookie(cookieName, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 7 * 24 * 60 * 60 * 1000,
      sameSite: "strict",
    });

    const userResponse = {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      society: user.society || null,
      createdAt: user.createdAt,
    };

    res.status(200).json({
      success: true,
      message: "Login successful",
      user: userResponse,
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

// ---------- Logout ----------
const logout = (req, res) => {
  // Optional: clear all possible role cookies at once
  const roles = ["admin", "manager", "resident"];

  roles.forEach((r) => {
    res.cookie(`${r}_token`, "", {
      httpOnly: true,
      expires: new Date(0),
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });
  });

  res.status(200).json({ success: true, message: "Logged out successfully" });
};

// Check email and return security question
const checkEmail = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required",
      });
    }

    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Email not found. Please check your email address.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Email found",
      data: {
        securityQuestion: user.securityQuestion,
      },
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

// Verify security answer and generate reset token
const verifySecurityAnswer = async (req, res) => {
  try {
    const { email, answer } = req.body;

    if (!email || !answer) {
      return res.status(400).json({
        success: false,
        message: "Email and answer are required",
      });
    }

    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Email not found",
      });
    }

    // Verify security answer
    const isAnswerValid = await bcrypt.compare(
      answer.toLowerCase().trim(),
      user.securityAnswer
    );
    if (!isAnswerValid) {
      return res.status(401).json({
        success: false,
        message: "Incorrect answer. Please try again.",
      });
    }

    // Generate reset token
    const resetToken = generateResetToken(user._id);

    res.status(200).json({
      success: true,
      message: "Security answer verified successfully",
      data: {
        resetToken,
      },
    });
  } catch (error) {
    console.error("Verify security answer error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

// Reset password
const resetPassword = async (req, res) => {
  try {
    const { email, newPassword, resetToken } = req.body;

    if (!email || !newPassword || !resetToken) {
      return res.status(400).json({
        success: false,
        message: "Email, new password, and reset token are required",
      });
    }

    // Verify reset token
    let decoded;
    try {
      decoded = jwt.verify(
        resetToken,
        process.env.JWT_SECRET || "your-secret-key"
      );
      if (decoded.type !== "reset") {
        throw new Error("Invalid token type");
      }
    } catch (error) {
      return res.status(401).json({
        success: false,
        message: "Invalid or expired reset token",
      });
    }

    // Find user
    const user = await User.findById(decoded.userId);
    if (!user || user.email !== email) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Hash new password
    const saltRounds = 12;
    const hashedPassword = await bcrypt.hash(newPassword, saltRounds);

    // Update password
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
  signup,
  login,
  logout,

  checkEmail,
  verifySecurityAnswer,
  resetPassword,
};
