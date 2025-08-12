import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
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
  Search,
  Filter,
  MoreVertical,
  TrendingUp,
  TrendingDown,
  CheckCircle,
  XCircle,
  Clock,
  Eye,
  Edit,
  Trash2
} from "lucide-react";

const SocietyAdminDashboard = () => {
  const [activeCard, setActiveCard] = useState(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeDepartment, setActiveDepartment] = useState('all');
  const navigate = useNavigate();

  const handleCardClick = (route) => {
    if (route) {
      navigate(route);
    }
  };

  const departments = [
    { id: 'business', name: 'Business & Marketing', color: '#A855F7', count: 45 },
    { id: 'design', name: 'Design', color: '#10B981', count: 23 },
    { id: 'project', name: 'Project Manager', color: '#F97316', count: 18 },
    { id: 'hr', name: 'Human Resource', color: '#EC4899', count: 32 },
    { id: 'development', name: 'Development', color: '#3B82F6', count: 67 }
  ];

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
      trendDirection: "up"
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
      trendDirection: "up"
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
      trendDirection: "up"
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
      trendDirection: "up"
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
      trendDirection: "up"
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
      trendDirection: "up"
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
      trendDirection: "up"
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
      trendDirection: "down"
    },
  ];

  const recentActivities = [
    {
      id: 1,
      action: "New visitor approved",
      user: "John Doe - A-201",
      time: "2 min ago",
      type: "approval",
      department: "Security",
      status: "approved"
    },
    {
      id: 2,
      action: "Maintenance request submitted",
      user: "Sarah Wilson - B-105",
      time: "15 min ago",
      type: "request",
      department: "Maintenance",
      status: "pending"
    },
    {
      id: 3,
      action: "Security guard check-in",
      user: "Guard Station 1",
      time: "1 hour ago",
      type: "security",
      department: "Security",
      status: "completed"
    },
    {
      id: 4,
      action: "Monthly notice published",
      user: "Admin",
      time: "2 hours ago",
      type: "notice",
      department: "Management",
      status: "published"
    },
    {
      id: 5,
      action: "Financial report generated",
      user: "Finance Team",
      time: "3 hours ago",
      type: "finance",
      department: "Finance",
      status: "completed"
    }
  ];

  const getStatusColor = (status) => {
    switch(status) {
      case 'approved': return '#22C55E';
      case 'pending': return '#FACC15';
      case 'rejected': return '#EF4444';
      case 'completed': return '#22C55E';
      case 'published': return '#22C55E';
      default: return '#6B7280';
    }
  };

  const getStatusBg = (status) => {
    switch(status) {
      case 'approved': return '#DCFCE7';
      case 'pending': return '#FEF3C7';
      case 'rejected': return '#FEE2E2';
      case 'completed': return '#DCFCE7';
      case 'published': return '#DCFCE7';
      default: return '#F3F4F6';
    }
  };

  return (
    <div className="min-h-screen bg-[#f9f9f8] flex">
      {/* Sidebar */}
      <div className={`bg-[#2e4b3b] shadow-md transition-all duration-300 ${sidebarCollapsed ? 'w-16' : 'w-64'}`}>
        <div className="p-4 border-b border-[#866340]">
          <div className="flex items-center justify-between">
            {!sidebarCollapsed && (
              <h2 className="text-xl font-bold text-[#f9f9f8]">EzyGate</h2>
            )}
            <button
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="p-2 rounded-lg hover:bg-[#866340] transition-colors"
            >
              <ChevronDown className={`w-5 h-5 text-[#e0f89a] transition-transform ${sidebarCollapsed ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </div>
        
        <nav className="p-4 space-y-2">
          <div className="space-y-1">
            <h3 className={`text-xs font-semibold text-[#e0f89a] uppercase tracking-wider ${sidebarCollapsed ? 'hidden' : ''}`}>
              Departments
            </h3>
            {departments.map((dept) => (
              <button
                key={dept.id}
                onClick={() => setActiveDepartment(dept.id)}
                className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  activeDepartment === dept.id 
                    ? 'bg-[#e0f89a] text-[#2e4b3b] border border-[#e2f99d]' 
                    : 'text-[#f9f9f8] hover:bg-[#866340]'
                }`}
              >
                <div 
                  className="w-3 h-3 rounded-full flex-shrink-0"
                  style={{ backgroundColor: dept.color }}
                ></div>
                {!sidebarCollapsed && (
                  <>
                    <span className="truncate">{dept.name}</span>
                    <span className="ml-auto bg-[#866340] text-[#f9f9f8] px-2 py-1 rounded-full text-xs">
                      {dept.count}
                    </span>
                  </>
                )}
              </button>
            ))}
          </div>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {/* Header */}
        <header className="bg-[#e2f99d] shadow-sm border-b border-[#866340] px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-[#2e4b3b]">Society Admin Dashboard</h1>
              <p className="text-[#866340]">Welcome back! Here's what's happening today.</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="w-5 h-5 text-[#866340] absolute left-3 top-1/2 transform -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search..."
                  className="pl-10 pr-4 py-2 border border-[#866340] rounded-lg focus:ring-2 focus:ring-[#2e4b3b] focus:border-transparent transition-all duration-200 bg-[#f9f9f8] text-[#2e4b3b]"
                />
              </div>
              <button className="p-2 rounded-lg hover:bg-[#866340] transition-colors">
                <Filter className="w-5 h-5 text-[#2e4b3b]" />
              </button>
              <button className="bg-[#2e4b3b] text-[#e2f99d] px-4 py-2 rounded-lg hover:bg-[#866340] transition-colors flex items-center space-x-2">
                <Plus className="w-4 h-4" />
                <span>Add New</span>
              </button>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-6 space-y-6">
          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#f9f9f8] p-6 rounded-xl shadow-md border border-[#e2f99d]">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-[#866340]">Total Units</p>
                  <p className="text-3xl font-bold text-[#2e4b3b]">170</p>
                  <p className="text-sm text-[#2e4b3b] flex items-center mt-1">
                    <TrendingUp className="w-4 h-4 mr-1" />
                    +2.5%
                  </p>
                </div>
                <div className="w-12 h-12 bg-[#e0f89a] rounded-lg flex items-center justify-center">
                  <Building className="w-6 h-6 text-[#2e4b3b]" />
                </div>
              </div>
            </div>
            
            <div className="bg-[#f9f9f8] p-6 rounded-xl shadow-md border border-[#e2f99d]">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-[#866340]">Occupied</p>
                  <p className="text-3xl font-bold text-[#2e4b3b]">156</p>
                  <p className="text-sm text-[#2e4b3b] flex items-center mt-1">
                    <TrendingUp className="w-4 h-4 mr-1" />
                    +1.2%
                  </p>
                </div>
                <div className="w-12 h-12 bg-[#e0f89a] rounded-lg flex items-center justify-center">
                  <Home className="w-6 h-6 text-[#2e4b3b]" />
                </div>
              </div>
            </div>
            
            <div className="bg-[#f9f9f8] p-6 rounded-xl shadow-md border border-[#e2f99d]">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-[#866340]">Revenue</p>
                  <p className="text-3xl font-bold text-[#2e4b3b]">₹2.4L</p>
                  <p className="text-sm text-[#2e4b3b] flex items-center mt-1">
                    <TrendingUp className="w-4 h-4 mr-1" />
                    +18.3%
                  </p>
                </div>
                <div className="w-12 h-12 bg-[#e0f89a] rounded-lg flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-[#2e4b3b]" />
                </div>
              </div>
            </div>
            
            <div className="bg-[#f9f9f8] p-6 rounded-xl shadow-md border border-[#e2f99d]">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-[#866340]">Pending</p>
                  <p className="text-3xl font-bold text-[#2e4b3b]">15</p>
                  <p className="text-sm text-[#866340] flex items-center mt-1">
                    <TrendingDown className="w-4 h-4 mr-1" />
                    -8.1%
                  </p>
                </div>
                <div className="w-12 h-12 bg-[#e0f89a] rounded-lg flex items-center justify-center">
                  <Clock className="w-6 h-6 text-[#2e4b3b]" />
                </div>
              </div>
            </div>
          </div>

          {/* Main Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {cards.map((card, index) => (
              <div
                key={index}
                className={`bg-[#f9f9f8] rounded-xl shadow-md border border-[#e2f99d] hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:-translate-y-1 ${
                  activeCard === index ? 'ring-2 ring-[#2e4b3b] ring-opacity-50' : ''
                }`}
                onClick={() => handleCardClick(card.route)}
                onMouseEnter={() => setActiveCard(index)}
                onMouseLeave={() => setActiveCard(null)}
              >
                <div className="p-6">
                  {/* Card Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 bg-[#e0f89a] rounded-lg flex items-center justify-center">
                      <div className="text-[#2e4b3b]">
                        {card.icon}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-[#2e4b3b]">
                        {card.count}
                      </div>
                      <div className="text-xs text-[#866340]">{card.label}</div>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="space-y-3">
                    <h3 className="font-semibold text-[#2e4b3b] text-lg">
                      {card.title}
                    </h3>
                    <p className="text-sm text-[#866340] leading-relaxed">
                      {card.description}
                    </p>
                  </div>

                  {/* Status and Trend */}
                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div
                        className={`w-2 h-2 rounded-full ${
                          card.status === "active" ? "bg-[#2e4b3b]" : "bg-[#866340]"
                        }`}
                      ></div>
                      <span className="text-xs text-[#866340] capitalize">
                        {card.status}
                      </span>
                    </div>
                    <div className={`flex items-center text-xs font-medium ${
                      card.trendDirection === "up" ? "text-[#2e4b3b]" : "text-[#866340]"
                    }`}>
                      {card.trendDirection === "up" ? (
                        <TrendingUp className="w-3 h-3 mr-1" />
                      ) : (
                        <TrendingDown className="w-3 h-3 mr-1" />
                      )}
                      {card.trend}
                    </div>
                  </div>

                  {/* Action Button */}
                  <div className="mt-4">
                    <button
                      className="w-full py-2.5 bg-[#2e4b3b] text-[#e2f99d] text-sm font-medium rounded-lg hover:bg-[#866340] transition-colors flex items-center justify-center space-x-2"
                    >
                      <span>Manage</span>
                      <ChevronDown className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Recent Activity */}
          <div className="bg-[#f9f9f8] rounded-xl shadow-md border border-[#e2f99d]">
            <div className="px-6 py-4 border-b border-[#866340]">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-[#2e4b3b]">Recent Activity</h2>
                <button className="text-sm text-[#2e4b3b] hover:text-[#866340] font-medium">
                  View All
                </button>
              </div>
            </div>
            <div className="divide-y divide-[#e2f99d]">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="px-6 py-4 hover:bg-[#e2f99d] transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: getStatusBg(activity.status) }}>
                        {activity.status === 'approved' && <CheckCircle className="w-5 h-5" style={{ color: getStatusColor(activity.status) }} />}
                        {activity.status === 'pending' && <Clock className="w-5 h-5" style={{ color: getStatusColor(activity.status) }} />}
                        {activity.status === 'completed' && <CheckCircle className="w-5 h-5" style={{ color: getStatusColor(activity.status) }} />}
                        {activity.status === 'published' && <CheckCircle className="w-5 h-5" style={{ color: getStatusColor(activity.status) }} />}
                      </div>
                      <div>
                        <p className="font-medium text-[#2e4b3b] text-sm">
                          {activity.action}
                        </p>
                        <div className="flex items-center space-x-2 mt-1">
                          <p className="text-xs text-[#866340]">{activity.user}</p>
                          <span className="text-xs text-[#866340]">•</span>
                          <span className="text-xs text-[#866340]">{activity.department}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs text-[#866340]">{activity.time}</span>
                      <button className="p-1 rounded hover:bg-[#e2f99d] transition-colors">
                        <MoreVertical className="w-4 h-4 text-[#866340]" />
                      </button>
                    </div>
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
