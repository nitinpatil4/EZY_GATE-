import React from 'react'
import { Routes, Route } from 'react-router-dom'  
import Landing from '../pages/public/Landing'
import Contact from '../pages/public/Contact'
import Login from '../pages/auth/Login'
import Signup from '../pages/auth/Signup'
import ForgotPassword from '../pages/auth/ForgotPassword'
import SecurityQuestion from '../pages/auth/SecurityQuestion'
import ResetPassword from '../pages/auth/ResetPassword'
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
    </Routes>
  );
};

export default AppRoutes;
