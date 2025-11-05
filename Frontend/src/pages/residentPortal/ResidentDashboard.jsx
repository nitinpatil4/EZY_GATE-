import React, { useState } from "react";
import { User, Home, Phone, DoorOpen, Bell, Settings } from "lucide-react";
import ManagementCard from "../../components/ManagementCard";
import ResidentSidebar from "../../components/sidebar/ResidentSidebar";

import { useNavigate } from "react-router";

const ResidentDashboard = () => {
  const [activeCard, setActiveCard] = useState(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeRoute, setActiveRoute] = useState("");
  const navigate = useNavigate();

  const handleCardClick = (route) => {
    setActiveRoute(route);
    navigate(route);
  };

  const cards = [
    {
      title: "My Profile",
      description: "View and update your personal information",
      icon: <User className="w-6 h-6" />,
      color: "#FA8072",
      count: "1",
      label: "Profile",
      route: "/r-my-profile",
      status: "active",
      trend: "+0%",
      trendDirection: "neutral",
    },
    {
      title: "Community Polls",
      description: "Participate in community decision-making polls",
      icon: <Bell className="w-6 h-6" />,
      color: "#FA8072",
      count: "2",
      label: "Active",
      route: "/r-community-polls",
      status: "active",
      trend: "+0%",
      trendDirection: "neutral",
    },
    {
      title: "Community Notices",
      description: "View important community announcements",
      icon: <DoorOpen className="w-6 h-6" />,
      color: "#FA8072",
      count: "5",
      label: "New",
      route: "/r-community-notices",
      status: "active",
      trend: "+1",
      trendDirection: "up",
    },
    {
      title: "Visitor Log Management",
      description: "Manage visitor entries and logs",
      icon: <Phone className="w-6 h-6" />,
      color: "#FA8072",
      count: "0",
      label: "Logs",
      route: "/r-visitor-log",
      status: "active",
      trend: "+0%",
      trendDirection: "neutral",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex">
      <ResidentSidebar
        sidebarCollapsed={sidebarCollapsed}
        setSidebarCollapsed={setSidebarCollapsed}
        activeRoute={activeRoute}
        handleCardClick={handleCardClick}
      />
      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Resident Dashboard
            </h1>
            <p className="text-gray-600 mt-1">
              Welcome back! Here's what's happening today.
            </p>
          </div>
        </header>

        {/* Cards Grid */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {cards.map((card, index) => (
            <ManagementCard
              key={index}
              card={card}
              isActive={activeCard === index}
              onClick={handleCardClick}
              onMouseEnter={() => setActiveCard(index)}
              onMouseLeave={() => setActiveCard(null)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ResidentDashboard;
