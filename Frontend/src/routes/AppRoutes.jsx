import React from 'react'
import { Routes, Route } from 'react-router-dom'  
import Landing from '../pages/public/Landing'
import Login from '../pages/public/Login'
import Signup from '../pages/public/Signup'
import Contact from '../pages/public/Contact'
import ForgotPassword from '../pages/public/ForgotPassword'
import SecurityQuestion from '../pages/public/SecurityQuestion'
import ResetPassword from '../pages/public/ResetPassword'
const AppRoutes = () => {
  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup/:role" element={<Signup />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/security-question" element={<SecurityQuestion />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/role" element={<Role />} />

      {/* Society Admin */}
      <Route path="/sa-dashboard" element={<SocietyAdminDashboard />} />
      <Route path="/sa-societycreationform" element={<SocietyCreationForm />} />
      <Route path="/sa-visitors-directory" element={<VisitorsDirectory />} />
      <Route path="/sa-residents-directory" element={<ResidentsDirectory />} />
      <Route path="/sa-guards-directory" element={<GuardsDirectory />} />
      <Route path="/sa-financial-summary" element={<FinancialSummary />} />
      <Route path="/sa-occupancy-tracker" element={<OccupancyTracker />} />
      <Route path="/sa-create-notices" element={<CreatePublishNotices />} />
      <Route path="/sa-polls-surveys" element={<PollsSurveys />} />

      {/* Resident */}
      <Route path="/r-dashboard" element={<ResidentDashboard />} />
    </Routes>
  );
};

export default AppRoutes;
