const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
require("dotenv").config();

const connectDB = require("./config/db");
const userRoutes = require("./routes/user.routes");
const societyAdminRoutes = require("./routes/society_admin.routes.js");
const guardRoutes = require("./routes/guard.routes.js");
const residentRoutes = require("./routes/resident.routes.js");
const { auth, authorize } = require("./middlewares/auth.js");

const app = express();

// Connect to MongoDB
connectDB();

// Middleware - CORS must be configured BEFORE other middleware
app.use(
  cors({
    origin: "http://localhost:5173", // your frontend URL
    credentials: true, // allow cookies
    allowedHeaders: ["Content-Type", "Authorization", "X-User-Type"], // allow custom headers
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Routes
app.use("/api/users", userRoutes);

//Society Admin Routes
app.use(
  "/api/society_admin",
  auth,
  authorize("society_admin"),
  societyAdminRoutes
);

//Guard Routes
app.use("/api/guard", auth, authorize("guard"), guardRoutes);

//Resdient Routes
app.use("/api/resident", auth, authorize("resident"), residentRoutes);

// Basic route
app.get("/", (req, res) => {
  res.json({
    message: "EzyGate API is running!",
    version: "1.0.0",
    status: "active",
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
const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || "development"}`);
});
