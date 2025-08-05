import React from 'react'
import { Routes, Route } from 'react-router-dom'  
import Landing from '../pages/public/Landing'
import Login from '../pages/public/Login'
import Signup from '../pages/public/Signup'
import Contact from '../pages/public/Contact'
import ForgotPassword from '../pages/public/ForgotPassword'
import SecurityQuestion from '../pages/public/SecurityQuestion'
import ResetPassword from '../pages/public/ResetPassword'
import Testing from '../pages/public/Testing'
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
        <Route path="/testing" element={<Testing />} />
    </Routes> 
  )
}

export default AppRoutes