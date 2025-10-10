import React from "react";
import { User, Home, Phone, DoorOpen, Bell, Settings } from "lucide-react";
import Sidebar from "../../components/Sidebar";

const ResidentSidebar = ({
  sidebarCollapsed,
  setSidebarCollapsed,
  activeRoute,
  handleCardClick,
}) => {
  const cards = [
    {
      title: "My Profile",
      description: "View and update your personal information",
      icon: <User className="w-6 h-6" />,
      color: "from-blue-500 to-blue-600",
      route: "/r-my-profile",
    },
    {
      title: "My Household",
      description: "Manage household members and details",
      icon: <Home className="w-6 h-6" />,
      color: "from-green-500 to-green-600",
      route: "/r-my-household",
    },
    {
      title: "Important Contacts",
      description: "Access emergency and key contacts",
      icon: <Phone className="w-6 h-6" />,
      color: "from-yellow-500 to-yellow-600",
      route: "/r-important-contacts",
    },
    {
      title: "Visitor Log",
      description: "Track recent visitor entries and exits",
      icon: <DoorOpen className="w-6 h-6" />,
      color: "from-red-500 to-red-600",
      route: "/r-visitor-log",
    },
    {
      title: "Notifications",
      description: "View community announcements and alerts",
      icon: <Bell className="w-6 h-6" />,
      color: "from-purple-500 to-purple-600",
      route: "/r-notifications",
    },
    {
      title: "Settings",
      description: "Manage account preferences and security",
      icon: <Settings className="w-6 h-6" />,
      color: "from-gray-500 to-gray-600",
      route: "/r-settings",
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
