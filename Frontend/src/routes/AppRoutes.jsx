import React from 'react'
import { Routes, Route } from 'react-router-dom'  
import Landing from '../pages/public/Landing'
import Login from '../pages/public/Login'
import Signup from '../pages/public/Signup'
import Contact from '../pages/public/Contact'
const AppRoutes = () => {
  return (
    <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/contact" element={<Contact />} />
    </Routes>
  )
}

export default AppRoutes