import React from "react";
import { Routes, Route } from "react-router-dom";
import Landing from "../pages/public/Landing";
import Login from "../pages/auth/Login";
import Signup from "../pages/auth/Signup";
import Contact from "../pages/public/Contact";
import ForgotPassword from "../pages/public/ForgotPassword";
import SecurityQuestion from "../pages/public/SecurityQuestion";
import ResetPassword from "../pages/public/ResetPassword";
import Role from "../pages/auth/Role";

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/security-question" element={<SecurityQuestion />} />

      <Route path="/signup/:id" element={<Signup />} />
      <Route path="/role" element={<Role />} />

      {/* Resident Routes */}
    </Routes>
  );
};

export default AppRoutes;
