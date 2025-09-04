import React, { useState } from "react";
import {
  User,
  Home,
  Phone,
  DoorOpen,
  Bell,
  Settings,
  ChevronDown,
} from "lucide-react";
import ManagementCard from "../../components/sa-dashboard/ManagementCard";
import SidebarCardItem from "../../components/sa-dashboard/SidebarCardItem";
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
      count: "1",
      label: "Profile",
      route: "/r-my-profile",
      status: "active",
      trend: "+0%",
      trendDirection: "neutral",
    },
    {
      title: "My Household",
      description: "Manage household members and details",
      icon: <Home className="w-6 h-6" />,
      count: "3",
      label: "Members",
      route: "/r-my-household",
      status: "active",
      trend: "+0%",
      trendDirection: "neutral",
    },
    {
      title: "Important Contacts",
      description: "Access emergency and key contacts",
      icon: <Phone className="w-6 h-6" />,
      count: "5",
      label: "Contacts",
      route: "/r-important-contacts",
      status: "active",
      trend: "+0%",
      trendDirection: "neutral",
    },
    {
      title: "Visitor Log",
      description: "Track recent visitor entries and exits",
      icon: <DoorOpen className="w-6 h-6" />,
      count: "12",
      label: "Visitors Today",
      route: "/r-visitor-log",
      status: "active",
      trend: "+2",
      trendDirection: "up",
    },
    {
      title: "Notifications",
      description: "View community announcements and alerts",
      icon: <Bell className="w-6 h-6" />,
      count: "3",
      label: "New",
      route: "/r-notifications",
      status: "active",
      trend: "+1",
      trendDirection: "up",
    },
    {
      title: "Settings",
      description: "Manage account preferences and security",
      icon: <Settings className="w-6 h-6" />,
      count: "0",
      label: "Pending",
      route: "/r-settings",
      status: "pending",
      trend: "-0%",
      trendDirection: "neutral",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex">
      {/* Sidebar */}
      <div
        className={`bg-white shadow-xl transition-all duration-300 ${
          sidebarCollapsed ? "w-16" : "w-64"
        }`}
      >
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          {!sidebarCollapsed && (
            <div>
              <h2 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                EzyGate
              </h2>
              <p className="text-sm text-gray-600 mt-1">Resident Portal</p>
            </div>
          )}
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <ChevronDown
              className={`w-5 h-5 text-gray-600 transition-transform ${
                sidebarCollapsed ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>
        <nav className="p-4 space-y-2">
          {cards.map((card, index) => (
            <SidebarCardItem
              key={index}
              card={card}
              isActive={activeRoute === card.route}
              onClick={handleCardClick}
              sidebarCollapsed={sidebarCollapsed}
            />
          ))}
        </nav>
      </div>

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
