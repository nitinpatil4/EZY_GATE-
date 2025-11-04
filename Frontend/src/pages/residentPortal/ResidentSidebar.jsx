import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  User,
  Home,
  Phone,
  DoorOpen,
  Bell,
  Settings,
  AlertCircle,
} from "lucide-react";
import Sidebar from "../../components/Sidebar";

const ResidentSidebar = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const activeRoute = location.pathname;

  const handleCardClick = (route) => {
    navigate(route);
  };

  const cards = [
    {
      title: "My Profile",
      description: "View and update your personal information",
      icon: <User className="w-6 h-6" />,
      color: "from-blue-500 to-blue-600",
      route: "/r-my-profile",
    },

    {
      title: "Visitor Log",
      description: "Track recent visitor entries and exits",
      icon: <DoorOpen className="w-6 h-6" />,
      color: "from-red-500 to-red-600",
      route: "/r-visitor-log",
    },

    {
      title: "Community Polls",
      description: "Participate in community decision-making polls",
      icon: <Bell className="w-6 h-6" />,
      color: "from-purple-500 to-purple-600",
      route: "/r-community-polls",
    },

    {
      title: "Community Notices",
      description: "View important community announcements",
      icon: <Bell className="w-6 h-6" />,
      color: "from-yellow-500 to-yellow-600",
      route: "/r-community-notices",
    },
    {
      title: "Raise a Complaint",
      description: "Submit a complaint or maintenance request",
      icon: <AlertCircle className="w-6 h-6" />,
      color: "from-red-500 to-red-600",
      route: "/r-complaint-request",
    },
  ];

  return (
    <Sidebar
      sidebarCollapsed={sidebarCollapsed}
      setSidebarCollapsed={setSidebarCollapsed}
      cards={cards}
      activeRoute={activeRoute}
      handleCardClick={handleCardClick}
      portalName="Resident Portal"
    />
  );
};

export default ResidentSidebar;
