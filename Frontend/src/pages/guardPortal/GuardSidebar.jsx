import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Users, Home, Bell } from "lucide-react";
import Sidebar from "../../components/Sidebar";

const GuardSidebar = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const activeRoute = location.pathname;

  const handleCardClick = (route) => {
    navigate(route);
  };

  const cards = [
    {
      title: "Visitor Verification",
      description: "Verify and manage visitor entries",
      icon: <Users className="w-6 h-6" />,
      color: "from-blue-500 to-blue-600",
      route: "/g-visitor-verification",
    },
    {
      title: "Resident Directory",
      description: "Access resident information",
      icon: <Home className="w-6 h-6" />,
      color: "from-green-500 to-green-600",
      route: "/g-resident-directory",
    },
    {
      title: "Panic Alerts",
      description: "Monitor and respond to emergency alerts",
      icon: <Bell className="w-6 h-6" />,
      color: "from-red-500 to-red-600",
      route: "/g-panic-alert",
    },
  ];

  return (
    <Sidebar
      sidebarCollapsed={sidebarCollapsed}
      setSidebarCollapsed={setSidebarCollapsed}
      cards={cards}
      activeRoute={activeRoute}
      handleCardClick={handleCardClick}
      portalName="Guard Portal"
    />
  );
};

export default GuardSidebar;
