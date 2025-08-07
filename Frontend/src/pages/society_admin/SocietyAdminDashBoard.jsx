import React from "react";

const SocietyAdminDashboard = () => {
  const cards = [
    {
      title: "Visitors Directory",
      description: "Manage visitor access and records",
      icon: "🔍",
      color: "blue-500",
    },
    {
      title: "Residents Directory",
      description: "View and manage resident information",
      icon: "🏠",
      color: "green-500",
    },
    {
      title: "Guards Directory",
      description: "Track and schedule security personnel",
      icon: "🛡️",
      color: "amber-500",
    },
    {
      title: "Financial Summary",
      description: "View society financial reports",
      icon: "💰",
      color: "emerald-500",
    },
    {
      title: "Occupancy Tracker",
      description: "Monitor property occupancy status",
      icon: "📊",
      color: "purple-500",
    },
    {
      title: "Create/Publish Notices",
      description: "Send announcements to residents",
      icon: "📢",
      color: "indigo-500",
    },
    {
      title: "Polls & Surveys",
      description: "Create and manage community polls",
      icon: "📊",
      color: "teal-500",
    },
  ];

  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          Society Administration Dashboard
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 p-6 border-l-4 border-blue-500"
            >
              <div className="flex items-center space-x-4">
                <div
                  className={`p-3 bg-${card.color} bg-opacity-10 rounded-lg`}
                >
                  <span className="text-2xl">{card.icon}</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">
                    {card.title}
                  </h3>
                  <p className="text-sm text-gray-600">{card.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SocietyAdminDashboard;
