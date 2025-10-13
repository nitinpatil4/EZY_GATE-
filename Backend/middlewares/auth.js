const jwt = require("jsonwebtoken");
const User = require("../models/user.model");

// Main auth middleware
const auth = async (req, res, next) => {
  try {
    // 1️⃣ Get role info from frontend header
    const userType = req.headers["x-user-type"]; // "admin" | "manager" | "resident"
    if (!userType) {
      return res.status(400).json({
        success: false,
        message: "Missing X-User-Type header in request",
      });
    }

    // 2️⃣ Pick the correct role-specific cookie
    const token = req.cookies[`${userType}_token`];
    if (!token) {
      return res.status(401).json({
        success: false,
        message: `No token found for ${userType}`,
      });
    }

    // 3️⃣ Verify JWT
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 4️⃣ Verify that the user still exists
    const user = await User.findById(decoded.userId).select("-password");
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Token is valid but user no longer exists.",
      });
    }

    // 5️⃣ Attach user info to request
    req.userId = decoded.userId;
    req.user = user;

    next();
  } catch (error) {
    console.error("Auth middleware error:", error);

    if (error.name === "JsonWebTokenError") {
      return res.status(401).json({
        success: false,
        message: "Invalid token.",
      });
    }

    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        success: false,
        message: "Token expired.",
      });
    }

    res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

// Optional auth middleware - doesn't fail if no token provided
const optionalAuth = async (req, res, next) => {
  try {
    const userType = req.headers["x-user-type"];
    if (!userType) return next(); // Continue without user info

    const token = req.cookies[`${userType}_token`];
    if (!token) return next();

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.userId).select("-password");

    if (user) {
      req.userId = decoded.userId;
      req.user = user;
    }

    next();
  } catch (error) {
    // Don’t block the request even if token fails
    next();
  }
};

// Role-based authorization middleware
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Access denied. Authentication required.",
      });
    }

    if (!roles.includes(req.user.role)) {
      console.log("Unauthorized role:", req.user.role);
      return res.status(403).json({
        success: false,
        message: "Access denied. Insufficient permissions.",
      });
    }

    next();
  };
};

module.exports = {
  auth,
  optionalAuth,
  authorize,
};
