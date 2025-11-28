const jwt = require("jsonwebtoken");
const User = require("../models/user.model");

// Main auth middleware
const auth = async (req, res, next) => {
  try {
    const userType = req.headers["x-user-type"];

    if (!userType) {
      return res.status(400).json({
        success: false,
        message: "Missing X-User-Type header in request",
      });
    }

    const token = req.cookies[`${userType}_token`];
    if (!token) {
      return res.status(401).json({
        success: false,
        message: `No token found for ${userType}`,
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.userId).select("-password");

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Token is valid but user no longer exists.",
      });
    }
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
  authorize,
};
