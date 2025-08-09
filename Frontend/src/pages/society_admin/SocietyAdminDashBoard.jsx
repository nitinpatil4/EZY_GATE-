import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const SocietyAdminDashboard = () => {
  const [activeCard, setActiveCard] = useState(null);
  const navigate = useNavigate();

  const handleCardClick = (route) => {
    if (route) {
      navigate(route);
    }
  };

  const cards = [
    {
      title: "Visitor Management",
      description: "Pre-approve, track and manage all visitors",
      icon: "👥",
      count: "234",
      label: "Active Visitors",
      color: "bg-blue-600",
      lightColor: "bg-blue-50",
      status: "active",
      route: "/sa-visitors-directory",
    },
    {
      title: "Resident Directory",
      description: "Complete resident database and profiles",
      icon: "🏠",
      count: "156",
      label: "Families",
      color: "bg-green-600",
      lightColor: "bg-green-50",
      status: "active",
      route: "/sa-residents-directory",
    },
    {
      title: "Security Management",
      description: "Guard scheduling and security monitoring",
      icon: "🛡️",
      count: "8",
      label: "Guards On Duty",
      color: "bg-orange-600",
      lightColor: "bg-orange-50",
      status: "active",
      route: "/sa-guards-directory",
    },
    {
      title: "Financial Reports",
      description: "Maintenance, billing and expense tracking",
      icon: "📊",
      count: "₹2.4L",
      label: "This Month",
      color: "bg-purple-600",
      lightColor: "bg-purple-50",
      status: "active",
      route: "/sa-financial-summary",
    },
    {
      title: "Occupancy Status",
      description: "Real-time apartment occupancy tracking",
      icon: "🏢",
      count: "92%",
      label: "Occupied",
      color: "bg-teal-600",
      lightColor: "bg-teal-50",
      status: "active",
      route: "/sa-occupancy-tracker",
    },
    {
      title: "Notice Board",
      description: "Create and broadcast announcements",
      icon: "📢",
      count: "12",
      label: "Active Notices",
      color: "bg-indigo-600",
      lightColor: "bg-indigo-50",
      status: "active",
      route: "/sa-create-notices",
    },
    {
      title: "Community Polls",
      description: "Conduct surveys and collect feedback",
      icon: "📋",
      count: "3",
      label: "Active Polls",
      color: "bg-pink-600",
      lightColor: "bg-pink-50",
      status: "active",
      route: "/sa-polls-surveys",
    },
    {
      title: "Maintenance Requests",
      description: "Track and resolve resident complaints",
      icon: "🔧",
      count: "15",
      label: "Pending",
      color: "bg-red-600",
      lightColor: "bg-red-50",
      status: "pending",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">SA</span>
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">
                  Society Admin
                </h1>
                <p className="text-sm text-gray-500">Greenview Apartments</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>Online</span>
              </div>
              <button className="p-2 hover:bg-gray-100 rounded-lg">
                <svg
                  className="w-5 h-5 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 17h5l-5 5v-5z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8.5 14.5L4 19l4.5-4.5z"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Units</p>
                <p className="text-2xl font-bold text-gray-900">170</p>
              </div>
              <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                <span className="text-blue-600">🏠</span>
              </div>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Occupied</p>
                <p className="text-2xl font-bold text-gray-900">156</p>
              </div>
              <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
                <span className="text-green-600">✓</span>
              </div>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Revenue</p>
                <p className="text-2xl font-bold text-gray-900">₹2.4L</p>
              </div>
              <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
                <span className="text-green-600">₹</span>
              </div>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-orange-600">15</p>
              </div>
              <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center">
                <span className="text-orange-600">⏳</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
          {cards.map((card, index) => (
            <div
              key={index}
              className={`bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-all duration-200 cursor-pointer ${
                activeCard === index
                  ? "ring-2 ring-blue-500 ring-opacity-50"
                  : ""
              }`}
              onClick={() => handleCardClick(card.route)}
            >
              <div className="p-6">
                {/* Card Header */}
                <div className="flex items-start justify-between mb-4">
                  <div
                    className={`w-12 h-12 ${card.lightColor} rounded-lg flex items-center justify-center`}
                  >
                    <span className="text-xl">{card.icon}</span>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-gray-900">
                      {card.count}
                    </div>
                    <div className="text-xs text-gray-500">{card.label}</div>
                  </div>
                </div>

                {/* Card Content */}
                <div className="space-y-2">
                  <h3 className="font-semibold text-gray-900 text-lg">
                    {card.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {card.description}
                  </p>
                </div>

                {/* Status Indicator */}
                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div
                      className={`w-2 h-2 rounded-full ${
                        card.status === "active"
                          ? "bg-green-500"
                          : "bg-orange-500"
                      }`}
                    ></div>
                    <span className="text-xs text-gray-500 capitalize">
                      {card.status}
                    </span>
                  </div>
                  <button
                    className={`px-3 py-1.5 ${card.color} text-white text-xs font-medium rounded-md hover:opacity-90 transition-opacity`}
                  >
                    Manage
                  </button>
                </div>
              </div>

              {/* Expandable Section */}
              {activeCard === index && (
                <div className="border-t border-gray-100 px-6 py-4 bg-gray-50">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Last Updated</span>
                      <span className="font-medium text-gray-900">
                        2 hours ago
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Access Level</span>
                      <span className="font-medium text-gray-900">Admin</span>
                    </div>
                    <div className="pt-2">
                      <button className="w-full py-2 bg-gray-900 text-white text-sm font-medium rounded-md hover:bg-gray-800 transition-colors">
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Recent Activity */}
        <div className="mt-8">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">
                Recent Activity
              </h2>
            </div>
            <div className="divide-y divide-gray-100">
              {[
                {
                  action: "New visitor approved",
                  user: "John Doe - A-201",
                  time: "2 min ago",
                  type: "approval",
                },
                {
                  action: "Maintenance request submitted",
                  user: "Sarah Wilson - B-105",
                  time: "15 min ago",
                  type: "request",
                },
                {
                  action: "Security guard check-in",
                  user: "Guard Station 1",
                  time: "1 hour ago",
                  type: "security",
                },
                {
                  action: "Monthly notice published",
                  user: "Admin",
                  time: "2 hours ago",
                  type: "notice",
                },
              ].map((activity, index) => (
                <div key={index} className="px-6 py-4 hover:bg-gray-50">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div
                        className={`w-2 h-2 rounded-full ${
                          activity.type === "approval"
                            ? "bg-green-500"
                            : activity.type === "request"
                            ? "bg-orange-500"
                            : activity.type === "security"
                            ? "bg-blue-500"
                            : "bg-purple-500"
                        }`}
                      ></div>
                      <div>
                        <p className="font-medium text-gray-900 text-sm">
                          {activity.action}
                        </p>
                        <p className="text-xs text-gray-500">{activity.user}</p>
                      </div>
                    </div>
                    <span className="text-xs text-gray-400">
                      {activity.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SocietyAdminDashboard;
