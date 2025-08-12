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
      route: "/sa-visitors-directory",
      priority: "high"
    },
    {
      title: "Resident Directory",
      description: "Complete resident database and profiles",
      icon: "🏠",
      count: "156",
      label: "Families",
      route: "/sa-residents-directory",
      priority: "medium"
    },
    {
      title: "Security Management",
      description: "Guard scheduling and security monitoring",
      icon: "🛡️",
      count: "8",
      label: "Guards On Duty",
      route: "/sa-guards-directory",
      priority: "high"
    },
    {
      title: "Financial Reports",
      description: "Maintenance, billing and expense tracking",
      icon: "📊",
      count: "₹2.4L",
      label: "This Month",
      route: "/sa-financial-summary",
      priority: "medium"
    },
    {
      title: "Occupancy Status",
      description: "Real-time apartment occupancy tracking",
      icon: "🏢",
      count: "92%",
      label: "Occupied",
      route: "/sa-occupancy-tracker",
      priority: "low"
    },
    {
      title: "Notice Board",
      description: "Create and broadcast announcements",
      icon: "📢",
      count: "12",
      label: "Active Notices",
      route: "/sa-create-notices",
      priority: "medium"
    },
    {
      title: "Community Polls",
      description: "Conduct surveys and collect feedback",
      icon: "📋",
      count: "3",
      label: "Active Polls",
      route: "/sa-polls-surveys",
      priority: "low"
    },
    {
      title: "Maintenance Requests",
      description: "Track and resolve resident complaints",
      icon: "🔧",
      count: "15",
      label: "Pending",
      route: "/sa-maintenance",
      priority: "high"
    },
  ];

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'high': return '#e2f99d';
      case 'medium': return '#e0f89a';
      case 'low': return '#f9f9f8';
      default: return '#e2f99d';
    }
  };

  const getPriorityBorder = (priority) => {
    switch(priority) {
      case 'high': return '2px solid #2e4b3b';
      case 'medium': return '2px solid #866340';
      case 'low': return '2px solid #e2f99d';
      default: return '2px solid #e2f99d';
    }
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f9f9f8' }}>
      {/* Header */}
      <div className="relative overflow-hidden" style={{ backgroundColor: '#2e4b3b' }}>
        <div className="absolute inset-0 bg-gradient-to-br from-[#2e4b3b] via-[#866340] to-[#2e4b3b] opacity-95"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-8">
            <div className="flex items-center space-x-4">
              <div className="w-14 h-14 rounded-3xl flex items-center justify-center shadow-lg" style={{ backgroundColor: '#e2f99d' }}>
                <span className="text-[#2e4b3b] font-bold text-2xl">SA</span>
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white mb-1">
                  Society Admin
                </h1>
                <p className="text-[#e0f89a] text-base opacity-90">Greenview Apartments</p>
              </div>
            </div>
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-3 text-sm text-[#e0f89a] bg-white/10 px-4 py-2 rounded-2xl backdrop-blur-sm">
                <div className="w-3 h-3 rounded-full animate-pulse" style={{ backgroundColor: '#e2f99d' }}></div>
                <span>Online</span>
              </div>
              <button className="p-3 hover:bg-white/10 rounded-2xl transition-all duration-300 hover:scale-110">
                <svg
                  className="w-6 h-6 text-[#e0f89a]"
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

      {/* Quick Stats - Overlapping Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10 mb-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-3xl shadow-2xl border-2 border-white/30 backdrop-blur-sm transform hover:scale-105 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium mb-1" style={{ color: '#866340' }}>Total Units</p>
                <p className="text-4xl font-bold" style={{ color: '#2e4b3b' }}>170</p>
                <p className="text-xs" style={{ color: '#866340' }}>Available</p>
              </div>
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg" style={{ backgroundColor: '#e2f99d' }}>
                <span className="text-2xl">🏠</span>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-3xl shadow-2xl border-2 border-white/30 backdrop-blur-sm transform hover:scale-105 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium mb-1" style={{ color: '#866340' }}>Occupied</p>
                <p className="text-4xl font-bold" style={{ color: '#2e4b3b' }}>156</p>
                <p className="text-xs" style={{ color: '#866340' }}>92% Rate</p>
              </div>
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg" style={{ backgroundColor: '#e0f89a' }}>
                <span className="text-2xl">✓</span>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-3xl shadow-2xl border-2 border-white/30 backdrop-blur-sm transform hover:scale-105 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium mb-1" style={{ color: '#866340' }}>Revenue</p>
                <p className="text-4xl font-bold" style={{ color: '#2e4b3b' }}>₹2.4L</p>
                <p className="text-xs" style={{ color: '#866340' }}>This Month</p>
              </div>
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg" style={{ backgroundColor: '#e2f99d' }}>
                <span className="text-2xl">₹</span>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-3xl shadow-2xl border-2 border-white/30 backdrop-blur-sm transform hover:scale-105 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium mb-1" style={{ color: '#866340' }}>Pending</p>
                <p className="text-4xl font-bold" style={{ color: '#866340' }}>15</p>
                <p className="text-xs" style={{ color: '#866340' }}>Requires Action</p>
              </div>
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg" style={{ backgroundColor: '#e0f89a' }}>
                <span className="text-2xl">⏳</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Section Header */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-2" style={{ color: '#2e4b3b' }}>
            Quick Actions
          </h2>
          <p className="text-base" style={{ color: '#866340' }}>
            Manage your society operations efficiently
          </p>
        </div>

        {/* Main Cards Grid - Organized by Priority */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-16">
          {cards.map((card, index) => (
            <div
              key={index}
              className={`bg-white rounded-3xl shadow-xl border-2 hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:-translate-y-2 hover:scale-105 ${
                activeCard === index ? "ring-4 ring-[#e2f99d] ring-opacity-50" : ""
              }`}
              style={{ borderColor: getPriorityColor(card.priority) }}
              onClick={() => handleCardClick(card.route)}
              onMouseEnter={() => setActiveCard(index)}
              onMouseLeave={() => setActiveCard(null)}
            >
              {/* Priority Indicator */}
              <div className="relative">
                <div 
                  className="absolute top-4 right-4 w-3 h-3 rounded-full"
                  style={{ backgroundColor: getPriorityColor(card.priority) }}
                ></div>
              </div>

              <div className="p-6">
                {/* Card Header */}
                <div className="flex items-start justify-between mb-6">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg"
                    style={{ backgroundColor: getPriorityColor(card.priority) }}
                  >
                    <span className="text-3xl">{card.icon}</span>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold" style={{ color: '#2e4b3b' }}>
                      {card.count}
                    </div>
                    <div className="text-xs font-medium" style={{ color: '#866340' }}>{card.label}</div>
                  </div>
                </div>

                {/* Card Content */}
                <div className="space-y-3 mb-6">
                  <h3 className="font-bold text-lg" style={{ color: '#2e4b3b' }}>
                    {card.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: '#866340' }}>
                    {card.description}
                  </p>
                </div>

                {/* Action Button */}
                <div className="relative">
                  <button
                    className="w-full py-4 rounded-2xl text-sm font-bold transition-all duration-300 transform hover:scale-105 shadow-lg"
                    style={{ 
                      backgroundColor: '#2e4b3b',
                      color: '#f9f9f8'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.backgroundColor = '#866340';
                      e.target.style.transform = 'scale(1.05)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.backgroundColor = '#2e4b3b';
                      e.target.style.transform = 'scale(1)';
                    }}
                  >
                    Manage
                  </button>
                  {/* Priority Label */}
                  <div className="absolute -top-2 -right-2">
                    <span 
                      className="px-2 py-1 text-xs font-bold rounded-full text-white"
                      style={{ backgroundColor: card.priority === 'high' ? '#2e4b3b' : card.priority === 'medium' ? '#866340' : '#866340' }}
                    >
                      {card.priority.toUpperCase()}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Activity Section */}
        <div className="bg-white rounded-3xl shadow-xl border-2 border-white/30 overflow-hidden mb-8">
          <div className="px-8 py-6 border-b border-gray-100" style={{ backgroundColor: '#f9f9f8' }}>
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold" style={{ color: '#2e4b3b' }}>
                Recent Activity
              </h2>
              <span className="text-sm" style={{ color: '#866340' }}>Last 24 hours</span>
            </div>
          </div>
          <div className="divide-y divide-gray-50">
            {[
              {
                action: "New visitor approved",
                user: "John Doe - A-201",
                time: "2 min ago",
                type: "approval",
                icon: "✅"
              },
              {
                action: "Maintenance request submitted",
                user: "Sarah Wilson - B-105",
                time: "15 min ago",
                type: "request",
                icon: "🔧"
              },
              {
                action: "Security guard check-in",
                user: "Guard Station 1",
                time: "1 hour ago",
                type: "security",
                icon: "🛡️"
              },
              {
                action: "Monthly notice published",
                user: "Admin",
                time: "2 hours ago",
                type: "notice",
                icon: "📢"
              },
            ].map((activity, index) => (
              <div key={index} className="px-8 py-6 hover:bg-gray-50/50 transition-all duration-300 hover:scale-[1.02]">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg" style={{ backgroundColor: '#e2f99d' }}>
                      {activity.icon}
                    </div>
                    <div>
                      <p className="font-bold text-sm" style={{ color: '#2e4b3b' }}>
                        {activity.action}
                      </p>
                      <p className="text-xs" style={{ color: '#866340' }}>{activity.user}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-medium" style={{ color: '#866340' }}>
                      {activity.time}
                    </span>
                    <div className="w-2 h-2 rounded-full mt-1 mx-auto"
                         style={{ 
                           backgroundColor: activity.type === "approval" ? '#e2f99d' : 
                                      activity.type === "request" ? '#e0f89a' : 
                                      activity.type === "security" ? '#866340' : '#2e4b3b'
                         }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Tips Section */}
        <div className="bg-gradient-to-r rounded-3xl shadow-xl overflow-hidden mb-8" style={{ background: `linear-gradient(135deg, ${getPriorityColor('high')} 0%, ${getPriorityColor('medium')} 100%)` }}>
          <div className="px-8 py-6">
            <h3 className="text-lg font-bold mb-3" style={{ color: '#2e4b3b' }}>
              💡 Quick Tips
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm" style={{ color: '#2e4b3b' }}>
              <div className="flex items-center space-x-2">
                <span className="text-lg">🎯</span>
                <span>High priority items need immediate attention</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-lg">📱</span>
                <span>Use mobile app for quick updates</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-lg">📊</span>
                <span>Check reports weekly for insights</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SocietyAdminDashboard;
