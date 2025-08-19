import { Routes, Route } from "react-router-dom";
import Landing from "../pages/public/Landing";
import Contact from "../pages/public/Contact";
import Login from "../pages/auth/Login";
import Signup from "../pages/auth/Signup";
import ForgotPassword from "../pages/auth/ForgotPassword";
import SecurityQuestion from "../pages/auth/SecurityQuestion";
import ResetPassword from "../pages/auth/ResetPassword";
import Role from "../pages/auth/Role";

// Society Admin Pages
import SocietyAdminDashboard from "../pages/society_admin/SocietyAdminDashBoard";
import SocietyCreationForm from "../pages/society_admin/SocietyCreationForm";
import VisitorsDirectory from "../pages/society_admin/VisitorsDirectory";
import ResidentsDirectory from "../pages/society_admin/ResidentsDirectory";
import GuardsDirectory from "../pages/society_admin/GuardsDirectory";
import FinancialSummary from "../pages/society_admin/FinancialSummary";
import OccupancyTracker from "../pages/society_admin/OccupancyTracker";
import CreatePublishNotices from "../pages/society_admin/CreatePublishNotices";
import PollsSurveys from "../pages/society_admin/PollsSurveys";

// Resident Pages
import ResidentDashboard from "../pages/resident/ResidentDashboard";
import ImportantContacts from "../pages/resident/ImportantContacts";
import MyProfile from "../pages/resident/MyProfile";
import MyHousehold from "../pages/resident/MyHousehold";
import MaintenanceRequest from "../pages/society_admin/MaintenanceRequest";
import R_ResidentDirectory from "../pages/resident/R_ResidentsDirectory";

//Guard Pages
import VisitorVerificationDashboard from "../pages/guardPortal/VisitorVerificationDashboard";
import G_ResidentDirectory from "../pages/guardPortal/G_ResidentDirectory";
import PanicAlert from "../pages/guardPortal/PanicAlert";
import GuardDashboard from "../pages/guardPortal/GuardDashboard";
import VisitorLog from "../pages/resident/VisitorLog";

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
      <Route path="/sa-maintenance" element={<MaintenanceRequest />} />
      <Route path="/sa-polls-surveys" element={<PollsSurveys />} />

      {/* Resident */}
      <Route path="/r-dashboard" element={<ResidentDashboard />} />
      <Route path="/r-important-contacts" element={<ImportantContacts />} />
      <Route path="/r-my-profile" element={<MyProfile />} />
      <Route path="/r-my-household" element={<MyHousehold />} />
      <Route path="r-resident-directory" element={<R_ResidentDirectory />} />

      {/* Guard Portal */}
      <Route path="/g-dashboard" element={<GuardDashboard />} />
      <Route path="/r-visitor-log" element={<VisitorLog />} />
      <Route
        path="/g-visitor-verification"
        element={<VisitorVerificationDashboard />}
      />
      <Route path="/g-resident-directory" element={<G_ResidentDirectory />} />
      <Route path="/g-panic-alert" element={<PanicAlert />} />
    </Routes>
  );
};

export default AppRoutes;
