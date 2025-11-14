import { Routes, Route } from "react-router-dom";
import Landing from "../pages/publicPortal/Landing";
import Contact from "../pages/publicPortal/Contact";
import Login from "../pages/auth/Login";
import Signup from "../pages/auth/Signup";
import ForgotPassword from "../pages/auth/ForgotPassword";
import SecurityQuestion from "../pages/auth/SecurityQuestion";
import ResetPassword from "../pages/auth/ResetPassword";
import Role from "../pages/auth/Role";

// Society Admin Pagess
import SocietyAdminDashboard from "../pages/society_adminPortal/SocietyAdminDashBoard";
import SocietyCreationForm from "../pages/society_adminPortal/SocietyCreationForm";
import VisitorsDirectory from "../pages/society_adminPortal/VisitorsDirectory";
import ResidentsDirectory from "../pages/society_adminPortal/ResidentsDirectory";
import GuardsDirectory from "../pages/society_adminPortal/GuardsDirectory";
import FinancialSummary from "../pages/society_adminPortal/FinancialSummary";
import OccupancyTracker from "../pages/society_adminPortal/OccupancyTracker";
import CreatePublishNotices from "../pages/society_adminPortal/CreatePublishNotices";
import PollsSurveys from "../pages/society_adminPortal/PollsSurveys";
import ViewNotices from "../pages/society_adminPortal/ViewNotices";
import Complaints from "../pages/society_adminPortal/Complaints";
import SocietyInfo from "../pages/society_adminPortal/SocietyInfo";

// Resident Pages
import ResidentDashboard from "../pages/residentPortal/ResidentDashboard";
import ImportantContacts from "../pages/residentPortal/ImportantContacts";
import MyProfile from "../pages/residentPortal/MyProfile";
import MyHousehold from "../pages/residentPortal/MyHousehold";
import MaintenanceRequest from "../pages/society_adminPortal/MaintenanceRequest";
import R_ResidentDirectory from "../pages/residentPortal/R_ResidentsDirectory";
import JoinASociety from "../pages/residentPortal/JoinASociety";
import ComplaintRequest from "../pages/residentPortal/ComplaintRequest";

//Guard Pages
import VisitorVerificationDashboard from "../pages/guardPortal/VisitorVerificationDashboard";
import G_ResidentDirectory from "../pages/guardPortal/G_ResidentDirectory";
import PanicAlert from "../pages/guardPortal/PanicAlert";
import GuardDashboard from "../pages/guardPortal/GuardDashboard";
import VisitorLog from "../pages/residentPortal/VisitorLog";
import AssociateSociety from "../pages/guardPortal/AssociateSociety";
import CommunityPoll from "../pages/residentPortal/CommunityPolls";
import CommunityNotices from "../pages/residentPortal/CommunityNotices";
import GuardProfile from "../pages/guardPortal/GuardProfile";
import ResidentComplaints from "../pages/residentPortal/ResidentComplaints";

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
      <Route path="/sa-view-notices" element={<ViewNotices />} />
      <Route path="/sa-maintenance-requests" element={<MaintenanceRequest />} />
      <Route path="/sa-polls-surveys" element={<PollsSurveys />} />
      <Route path="/sa-complaints" element={<Complaints />} />
      <Route path="/sa-society" element={<SocietyInfo />} />

      {/* Resident */}
      <Route path="/r-dashboard" element={<ResidentDashboard />} />
      <Route path="/r-important-contacts" element={<ImportantContacts />} />
      <Route path="/r-my-profile" element={<MyProfile />} />
      <Route path="/r-my-household" element={<MyHousehold />} />
      <Route path="/r-resident-directory" element={<R_ResidentDirectory />} />
      <Route path="/r-joinsociety" element={<JoinASociety />} />
      <Route path="/r-community-polls" element={<CommunityPoll />} />
      <Route path="/r-community-notices" element={<CommunityNotices />} />
      <Route path="/r-complaint-request" element={<ComplaintRequest />} />
      <Route path="/r-complaints" element={<ResidentComplaints />} />

      {/* Guard Portal */}
      <Route path="/g-dashboard" element={<GuardDashboard />} />
      <Route path="/r-visitor-log" element={<VisitorLog />} />
      <Route
        path="/g-visitor-verification"
        element={<VisitorVerificationDashboard />}
      />
      <Route path="/g-resident-directory" element={<G_ResidentDirectory />} />
      <Route path="/g-panic-alert" element={<PanicAlert />} />
      <Route path="/g-associatesociety" element={<AssociateSociety />} />
      <Route path="/g-my-profile" element={<GuardProfile />} />
    </Routes>
  );
};

export default AppRoutes;
