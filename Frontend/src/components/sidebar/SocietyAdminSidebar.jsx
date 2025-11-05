import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Shield,
  UserCheck,
  Megaphone,
  BarChart3,
  Wrench,
  Building,
  IndianRupee,
  FileText,
} from "lucide-react";

import Sidebar from "../../components/sidebar/Sidebar";
const SocietyAdminSidebar = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const activeRoute = location.pathname;

  const handleCardClick = (route) => {
    navigate(route);
  };

  const cards = [
    {
      title: "Dashboard",
      description: "Overview of society activities",
      icon: <LayoutDashboard className="w-6 h-6" />,
      color: "from-indigo-500 to-indigo-600",
      route: "/sa-dashboard",
    },
    {
      title: "Society",
      description: "View society information",
      icon: <Building className="w-6 h-6" />,
      color: "from-cyan-500 to-cyan-600",
      route: "/sa-society",
    },
    {
      title: "Residents",
      description: "Manage resident information",
      icon: <Users className="w-6 h-6" />,
      color: "from-blue-500 to-blue-600",
      route: "/sa-residents-directory",
    },
    {
      title: "Guards",
      description: "Manage guard staff",
      icon: <Shield className="w-6 h-6" />,
      color: "from-gray-500 to-gray-600",
      route: "/sa-guards-directory",
    },
    {
      title: "Visitors",
      description: "View visitor logs",
      icon: <UserCheck className="w-6 h-6" />,
      color: "from-green-500 to-green-600",
      route: "/sa-visitors-directory",
    },
    {
      title: "Notices Board",
      description: "Create and view notices",
      icon: <Megaphone className="w-6 h-6" />,
      color: "from-yellow-500 to-yellow-600",
      route: "/sa-create-notices",
    },
    {
      title: "Polls & Surveys",
      description: "Manage community polls",
      icon: <BarChart3 className="w-6 h-6" />,
      color: "from-purple-500 to-purple-600",
      route: "/sa-polls-surveys",
    },
    {
      title: "Complaints",
      description: "Manage resident complaints",
      icon: <FileText className="w-6 h-6" />,
      color: "from-red-500 to-red-600",
      route: "/sa-complaints",
    },
    {
      title: "Maintenance",
      description: "Track maintenance requests",
      icon: <Wrench className="w-6 h-6" />,
      color: "from-orange-500 to-orange-600",
      route: "/sa-maintenance-requests",
    },

    {
      title: "Occupancy",
      description: "Track property occupancy",
      icon: <Building className="w-6 h-6" />,
      color: "from-pink-500 to-pink-600",
      route: "/sa-occupancy-tracker",
    },
    {
      title: "Financials",
      description: "View financial summaries",
      icon: <IndianRupee className="w-6 h-6" />,
      color: "from-teal-500 to-teal-600",
      route: "/sa-financial-summary",
    },
  ];

  return (
    <Sidebar
      sidebarCollapsed={sidebarCollapsed}
      setSidebarCollapsed={setSidebarCollapsed}
      cards={cards}
      activeRoute={activeRoute}
      handleCardClick={handleCardClick}
      portalName="Society Admin Portal"
    />
  );
};

export default SocietyAdminSidebar;
