const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
require("dotenv").config();

const connectDB = require("./config/db");
const userRoutes = require("./routes/user.routes");
const societyAdminRoutes = require("./routes/society_admin.routes.js");
const { auth, authorize } = require("./middlewares/auth.js");

const app = express();

// Connect to MongoDB
connectDB();

// Middleware - CORS must be configured BEFORE other middleware
app.use(
  cors({
    origin: "http://localhost:5173", // ✅ Allow your frontend
    credentials: true, // ✅ Allow cookies
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());

// Routesnj
app.use("/api/users", userRoutes);
app.use(
  "/api/society-admin",
  auth,
  authorize("society_admin"),
  societyAdminRoutes
);

// Basic route
app.get("/", (req, res) => {
  res.json({
    message: "EzyGate API is running!",
    version: "1.0.0",
    endpoints: {
      auth: "/api/users",
      signup: "POST /api/users/signup",
      login: "POST /api/users/login",
      profile: "GET /api/users/profile",
      updateProfile: "PUT /api/users/profile",
      checkEmail: "POST /api/users/check-email",
      verifySecurityAnswer: "POST /api/users/verify-security-answer",
      resetPassword: "POST /api/users/reset-password",
    },
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// Global error handler
app.use((error, req, res, next) => {
  console.error("Global error:", error);
  res.status(500).json({
    success: false,
    message: "Internal server error",
    error:
      process.env.NODE_ENV === "development"
        ? error.message
        : "Something went wrong",
  });
});

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || "development"}`);
});
