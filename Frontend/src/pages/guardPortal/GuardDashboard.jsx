import React, { useState } from "react";
import {
  Users,
  Building,
  Shield,
  DollarSign,
  Home,
  Bell,
  BarChart3,
  Settings,
  ChevronDown,
  Plus,
  Clock,
} from "lucide-react";

import ManagementCard from "../../components/card/ManagementCard";
import { useNavigate } from "react-router";
import GuardLayout from "../../layout/GuardLayout";

const GuardDashboard = () => {
  const [activeCard, setActiveCard] = useState(null);
  const navigate = useNavigate();

  const handleCardClick = (route) => {
    navigate(route);
  };

  const cards = [
    {
      title: "Visitor Verification",
      description: "Verify and manage visitor entries",
      icon: <Users className="w-6 h-6" />,
      count: "12",
      label: "Pending Visits",
      route: "/g-visitor-verification",
      status: "active",
      trend: "+2",
      trendDirection: "up",
    },
    {
      title: "Resident Directory",
      description: "Access resident information",
      icon: <Home className="w-6 h-6" />,
      count: "89",
      label: "Residents",
      route: "/g-resident-directory",
      status: "active",
      trend: "0%",
      trendDirection: "neutral",
    },
    {
      title: "Panic Alerts",
      description: "Monitor and respond to emergency alerts",
      icon: <Bell className="w-6 h-6" />,
      count: "3",
      label: "Active Alerts",
      route: "/g-panic-alert",
      status: "active",
      trend: "+1",
      trendDirection: "up",
    },
  ];

  return (
    <GuardLayout>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex">
        {/* Main Content */}
        <div className="flex-1 overflow-auto">
          {/* Header */}
          <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Guard Dashboard
              </h1>
              <p className="text-gray-600 mt-1">
                Monitor your responsibilities
              </p>
            </div>
          </header>

          {/* Cards Grid */}
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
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
    </GuardLayout>
  );
};

export default GuardDashboard;
