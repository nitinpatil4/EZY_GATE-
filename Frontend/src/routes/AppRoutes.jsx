import React from "react";
import { Routes, Route } from "react-router-dom";
import Landing from "../pages/public/Landing";
import Login from "../pages/auth/Login";
import Signup from "../pages/auth/Signup";
import Contact from "../pages/public/Contact";
import ForgotPassword from "../pages/auth/ForgotPassword";
import SecurityQuestion from "../pages/auth/SecurityQuestion";
import ResetPassword from "../pages/auth/ResetPassword";
import SocietyAdminDashboard from "../pages/society_admin/SocietyAdminDashBoard";
import Role from "../pages/auth/Role";
import SocietyCreationForm from "../pages/society_admin/SocietyCreationForm";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/security-question" element={<SecurityQuestion />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/role" element={<Role />} />

      {/* Society Admin */}
      <Route path="/sa-dashboard" element={<SocietyAdminDashboard />} />
      <Route path="/sa-societycreationform" element={<SocietyCreationForm />} />
    </Routes>
  );
};

export default AppRoutes;
