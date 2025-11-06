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
import SocietyAdminLayout from "../../layout/SocietyAdminLayout";

const SocietyAdminDashboard = () => {
  const [activeCard, setActiveCard] = useState(null);
  const navigate = useNavigate();

  const handleCardClick = (route) => {
    navigate(route);
  };

  const cards = [
    {
      title: "Visitor Management",
      description: "Pre-approve, track and manage all visitors",
      icon: <Users className="w-6 h-6" />,
      count: "234",
      label: "Active Visitors",
      route: "/sa-visitors-directory",
      status: "active",
      trend: "+12%",
      trendDirection: "up",
    },
    {
      title: "Resident Directory",
      description: "Complete resident database and profiles",
      icon: <Home className="w-6 h-6" />,
      count: "156",
      label: "Families",
      route: "/sa-residents-directory",
      status: "active",
      trend: "+5%",
      trendDirection: "up",
    },
    {
      title: "Security Management",
      description: "Guard scheduling and security monitoring",
      icon: <Shield className="w-6 h-6" />,
      count: "8",
      label: "Guards On Duty",
      route: "/sa-guards-directory",
      status: "active",
      trend: "+2",
      trendDirection: "up",
    },
    {
      title: "Financial Reports",
      description: "Maintenance, billing and expense tracking",
      icon: <DollarSign className="w-6 h-6" />,
      count: "₹2.4L",
      label: "This Month",
      route: "/sa-financial-summary",
      status: "active",
      trend: "+18%",
      trendDirection: "up",
    },
    {
      title: "Occupancy Status",
      description: "Real-time apartment occupancy tracking",
      icon: <Building className="w-6 h-6" />,
      count: "92%",
      label: "Occupied",
      route: "/sa-occupancy-tracker",
      status: "active",
      trend: "+3%",
      trendDirection: "up",
    },
    {
      title: "Notice Board",
      description: "Create and broadcast announcements",
      icon: <Bell className="w-6 h-6" />,
      count: "12",
      label: "Active Notices",
      route: "/sa-create-notices",
      status: "active",
      trend: "+4",
      trendDirection: "up",
    },
    {
      title: "Community Polls",
      description: "Conduct surveys and collect feedback",
      icon: <BarChart3 className="w-6 h-6" />,
      count: "3",
      label: "Active Polls",
      route: "/sa-polls-surveys",
      status: "active",
      trend: "+1",
      trendDirection: "up",
    },
    {
      title: "Maintenance Requests",
      description: "Track and resolve resident complaints",
      icon: <Settings className="w-6 h-6" />,
      count: "15",
      label: "Pending",
      route: "/sa-maintenance",
      status: "pending",
      trend: "-3",
      trendDirection: "down",
    },
  ];

  return (
    <SocietyAdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex">
        {/* Main Content */}
        <div className="flex-1 overflow-auto">
          {/* Header */}
          <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Society Admin Dashboard
              </h1>
              <p className="text-gray-600 mt-1">
                Welcome back! Here's what's happening today.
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
    </SocietyAdminLayout>
  );
};

export default SocietyAdminDashboard;
