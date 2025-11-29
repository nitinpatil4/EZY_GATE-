import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { checkInVisitor, getVisitorDirectory } from "../../features/GuardSlice";
import {
  UserPlus,
  Users,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Shield,
  Search,
  TrendingUp,
  Eye,
  Download,
  Filter,
  Calendar,
  MapPin,
  Package,
  UserCheck,
  RefreshCw,
} from "lucide-react";
import GuardLayout from "../../layout/GuardLayout";
import VisitorCheckInModal from "./modals/VisitorCheckInModal";

const VisitorVerificationDashboard = () => {
  const dispatch = useDispatch();
  const { loading, error, visitors } = useSelector((state) => state.guard);
  const [visitorName, setVisitorName] = useState("");
  const [wing, setWing] = useState("");
  const [flatNumber, setFlatNumber] = useState("");
  const [residentName, setResidentName] = useState("");
  const [gate, setGate] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [purpose, setPurpose] = useState("");
  const [isDelivery, setIsDelivery] = useState(false);
  const [showSuccessAlert, setShowSuccessAlert] = useState(false);
  const [lastCheckedInVisitor, setLastCheckedInVisitor] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    dispatch(getVisitorDirectory());

    // Auto-refresh every 30 seconds
    const interval = setInterval(() => {
      dispatch(getVisitorDirectory());
    }, 30000);

    return () => clearInterval(interval);
  }, [dispatch]);

  const handleManualRefresh = async () => {
    setIsRefreshing(true);
    await dispatch(getVisitorDirectory());
    setIsRefreshing(false);
  };

  const handleCheckIn = async (e) => {
    e.preventDefault();

    setLastCheckedInVisitor({
      visitorName,
      wing,
      flatNumber,
      residentName,
      gate,
      contactNumber,
      purpose,
      isDelivery,
      time: new Date().toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    });

    await dispatch(
      checkInVisitor({
        name: visitorName,
        wing,
        flatNumber,
        residentName,
        gate,
        contactNumber,
        purpose,
        isDelivery,
      })
    );

    // Refresh visitor list after check-in
    await dispatch(getVisitorDirectory());

    setShowSuccessAlert(true);
    setIsModalOpen(false);

    setVisitorName("");
    setWing("");
    setFlatNumber("");
    setResidentName("");
    setGate("");
    setContactNumber("");
    setPurpose("");
    setIsDelivery(false);

    setTimeout(() => {
      setShowSuccessAlert(false);
    }, 5000);
  };

  const stats = [
    {
      label: "Total Visitors",
      sublabel: "Today",
      value: visitors?.length || 0,
      change: "+12%",
      trending: "up",
      icon: Users,
      bgColor: "bg-blue-500",
      lightBg: "bg-blue-50",
    },
    {
      label: "Currently Inside",
      sublabel: "Active",
      value:
        visitors?.filter((v) => !v.checkOutTime && v.status === "approved")
          .length || 0,
      change: "Real-time",
      trending: "neutral",
      icon: Eye,
      bgColor: "bg-orange-500",
      lightBg: "bg-orange-50",
    },
    {
      label: "Checked Out",
      sublabel: "Completed",
      value: visitors?.filter((v) => v.checkOutTime).length || 0,
      change: "+8%",
      trending: "up",
      icon: CheckCircle,
      bgColor: "bg-green-500",
      lightBg: "bg-green-50",
    },
    {
      label: "Pending Approval",
      sublabel: "Awaiting",
      value: visitors?.filter((v) => v.status === "pending").length || 0,
      change: "-2",
      trending: "down",
      icon: AlertCircle,
      bgColor: "bg-amber-500",
      lightBg: "bg-amber-50",
    },
  ];

  const purposeOptions = [
    "Delivery",
    "Guest Visit",
    "Maintenance",
    "Service Provider",
    "Courier",
    "Family Visit",
    "Other",
  ];

  const filteredVisitors = visitors?.filter((visitor) => {
    // Apply type filter
    if (filterType === "guests" && visitor.isDelivery) return false;
    if (filterType === "delivery" && !visitor.isDelivery) return false;

    // Apply search filter
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      visitor.name?.toLowerCase().includes(query) ||
      visitor.flatNumber?.toString().includes(query) ||
      visitor.contactNumber?.includes(query) ||
      visitor.wing?.toLowerCase().includes(query)
    );
  });

  const getTodayDate = () => {
    const today = new Date();
    return today.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  // Calculate counts for filter buttons
  const guestsCount = visitors?.filter((v) => !v.isDelivery).length || 0;
  const deliveryCount = visitors?.filter((v) => v.isDelivery).length || 0;
  const allCount = visitors?.length || 0;

  return (
    <GuardLayout>
      <div className="h-full bg-gradient-to-br from-slate-50 via-white to-slate-50 flex flex-col">
        {/* Professional Header */}
        <div className="bg-white border-b border-slate-200 shadow-sm flex-shrink-0">
          <div className="px-8 py-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="bg-gradient-to-br from-indigo-600 to-indigo-700 p-3 rounded-xl shadow-lg">
                    <Shield className="text-white" size={28} />
                  </div>
                  <div className="absolute -bottom-1 -right-1 bg-green-500 rounded-full p-1 border-2 border-white">
                    <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                  </div>
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                    Visitor Management System
                  </h1>
                  <div className="flex items-center gap-4 mt-1">
                    <div className="flex items-center gap-1.5 text-sm text-slate-600">
                      <Calendar size={14} />
                      <span>{getTodayDate()}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-sm text-slate-600">
                      <MapPin size={14} />
                      <span>Gate A - Main Entrance</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={handleManualRefresh}
                  disabled={isRefreshing}
                  className="px-4 py-2.5 bg-white border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-all duration-200 font-medium text-sm flex items-center gap-2 disabled:opacity-50"
                >
                  <RefreshCw
                    size={18}
                    className={isRefreshing ? "animate-spin" : ""}
                  />
                  Refresh
                </button>
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="px-6 py-2.5 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-lg hover:from-indigo-700 hover:to-indigo-800 shadow-md hover:shadow-lg transition-all duration-200 font-medium text-sm flex items-center gap-2"
                >
                  <UserPlus size={18} />
                  Register Visitor
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content - Scrollable */}
        <div className="flex-1 overflow-y-auto">
          <div className="px-8 py-6 space-y-6">
            {/* Success Alert */}
            {showSuccessAlert && lastCheckedInVisitor && (
              <div className="bg-white border border-green-200 rounded-xl shadow-sm overflow-hidden">
                <div className="bg-gradient-to-r from-green-500 to-emerald-500 px-6 py-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="bg-white/20 backdrop-blur-sm rounded-full p-2">
                        <CheckCircle className="text-white" size={20} />
                      </div>
                      <h4 className="text-lg font-semibold text-white">
                        Check-in Successful
                      </h4>
                    </div>
                    <button
                      onClick={() => setShowSuccessAlert(false)}
                      className="text-white/80 hover:text-white transition-colors"
                    >
                      <XCircle size={20} />
                    </button>
                  </div>
                </div>
                <div className="px-6 py-4 bg-green-50">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <p className="text-slate-600 font-medium mb-1">
                        Visitor Name
                      </p>
                      <p className="text-slate-900 font-semibold">
                        {lastCheckedInVisitor.visitorName}
                      </p>
                    </div>
                    <div>
                      <p className="text-slate-600 font-medium mb-1">
                        Resident
                      </p>
                      <p className="text-slate-900 font-semibold">
                        {lastCheckedInVisitor.residentName}
                      </p>
                    </div>
                    <div>
                      <p className="text-slate-600 font-medium mb-1">
                        Location
                      </p>
                      <p className="text-slate-900 font-semibold">
                        Wing {lastCheckedInVisitor.wing}, Flat{" "}
                        {lastCheckedInVisitor.flatNumber}
                      </p>
                    </div>
                    <div>
                      <p className="text-slate-600 font-medium mb-1">
                        Check-in Time
                      </p>
                      <p className="text-slate-900 font-semibold">
                        {lastCheckedInVisitor.time}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-all duration-200 overflow-hidden group"
                >
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-slate-600 mb-0.5">
                          {stat.label}
                        </p>
                        <p className="text-xs text-slate-500">
                          {stat.sublabel}
                        </p>
                      </div>
                      <div
                        className={`${stat.lightBg} p-3 rounded-lg group-hover:scale-110 transition-transform duration-200`}
                      >
                        <stat.icon className={`text-slate-700`} size={22} />
                      </div>
                    </div>
                    <div className="flex items-end justify-between">
                      <p className="text-3xl font-bold text-slate-900">
                        {stat.value}
                      </p>
                      <div className="flex items-center gap-1">
                        {stat.trending === "up" && (
                          <TrendingUp size={14} className="text-green-600" />
                        )}
                        <span
                          className={`text-xs font-semibold ${
                            stat.trending === "up"
                              ? "text-green-600"
                              : stat.trending === "down"
                              ? "text-red-600"
                              : "text-slate-500"
                          }`}
                        >
                          {stat.change}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className={`h-1 ${stat.bgColor}`}></div>
                </div>
              ))}
            </div>

            {/* Search and Filter Section */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
                <h3 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                  <Search size={20} className="text-indigo-600" />
                  Search & Filter
                </h3>

                {/* Filter Type Buttons */}
                <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-lg">
                  <button
                    onClick={() => setFilterType("all")}
                    className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
                      filterType === "all"
                        ? "bg-white text-indigo-600 shadow-sm"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <Users size={16} />
                    All
                    <span className="ml-1 px-2 py-0.5 bg-slate-200 text-slate-700 rounded-full text-xs font-semibold">
                      {allCount}
                    </span>
                  </button>
                  <button
                    onClick={() => setFilterType("guests")}
                    className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
                      filterType === "guests"
                        ? "bg-white text-indigo-600 shadow-sm"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <UserCheck size={16} />
                    Guests
                    <span className="ml-1 px-2 py-0.5 bg-slate-200 text-slate-700 rounded-full text-xs font-semibold">
                      {guestsCount}
                    </span>
                  </button>
                  <button
                    onClick={() => setFilterType("delivery")}
                    className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
                      filterType === "delivery"
                        ? "bg-white text-indigo-600 shadow-sm"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <Package size={16} />
                    Delivery
                    <span className="ml-1 px-2 py-0.5 bg-slate-200 text-slate-700 rounded-full text-xs font-semibold">
                      {deliveryCount}
                    </span>
                  </button>
                </div>
              </div>
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by name, flat number, wing, or phone number..."
                  className="w-full px-5 py-3.5 pl-12 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm bg-slate-50 focus:bg-white"
                />
                <Search
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  size={18}
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    <XCircle size={18} />
                  </button>
                )}
              </div>
            </div>

            {/* Recent Entries Table */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="px-6 py-4 bg-slate-50 border-b border-slate-200">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                    <Clock size={20} className="text-indigo-600" />
                    {filterType === "all" && "Recent Visitor Entries"}
                    {filterType === "guests" && "Guest Visitors"}
                    {filterType === "delivery" && "Delivery Visitors"}
                  </h3>
                  <div className="text-sm text-slate-600">
                    {filteredVisitors?.length || 0} record(s)
                  </div>
                </div>
              </div>
              <div className="overflow-x-auto">
                {filteredVisitors && filteredVisitors.length > 0 ? (
                  <table className="w-full">
                    <thead className="bg-slate-50 border-b border-slate-200">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                          Visitor
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                          Type
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                          Location
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                          Purpose
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                          Check-in Time
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {filteredVisitors.map((visitor, index) => (
                        <tr
                          key={visitor._id}
                          className="hover:bg-slate-50 transition-colors"
                        >
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-500 to-indigo-600 flex items-center justify-center flex-shrink-0 shadow-sm">
                                <span className="text-white text-sm font-semibold">
                                  {visitor.name?.charAt(0).toUpperCase()}
                                </span>
                              </div>
                              <div className="min-w-0">
                                <p className="font-semibold text-slate-900 truncate">
                                  {visitor.name}
                                </p>
                                <p className="text-sm text-slate-500 truncate">
                                  {visitor.contactNumber || "N/A"}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span
                              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                                visitor.isDelivery
                                  ? "bg-orange-100 text-orange-700 border border-orange-200"
                                  : "bg-blue-100 text-blue-700 border border-blue-200"
                              }`}
                            >
                              {visitor.isDelivery ? (
                                <>
                                  <Package size={12} />
                                  Delivery
                                </>
                              ) : (
                                <>
                                  <UserCheck size={12} />
                                  Guest
                                </>
                              )}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <p className="text-sm font-medium text-slate-900">
                              Wing {visitor.wing}, Flat {visitor.flatNumber}
                            </p>
                            <p className="text-xs text-slate-500">
                              {visitor.residentName || "N/A"}
                            </p>
                          </td>
                          <td className="px-6 py-4">
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700">
                              {visitor.purpose || "N/A"}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <p className="text-sm font-medium text-slate-900 whitespace-nowrap">
                              {new Date(visitor.checkInTime).toLocaleTimeString(
                                [],
                                {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                }
                              )}
                            </p>
                            <p className="text-xs text-slate-500">
                              {new Date(
                                visitor.checkInTime
                              ).toLocaleDateString()}
                            </p>
                          </td>
                          <td className="px-6 py-4">
                            <span
                              className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                                visitor.status === "approved"
                                  ? "bg-green-100 text-green-700 border border-green-200"
                                  : visitor.status === "rejected"
                                  ? "bg-red-100 text-red-700 border border-red-200"
                                  : "bg-amber-100 text-amber-700 border border-amber-200"
                              }`}
                            >
                              {visitor.status === "approved"
                                ? "✓ Approved"
                                : visitor.status === "rejected"
                                ? "✗ Rejected"
                                : "⏱ Pending"}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <div className="text-center py-16">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-100 mb-4">
                      {filterType === "delivery" ? (
                        <Package className="text-slate-400" size={32} />
                      ) : filterType === "guests" ? (
                        <UserCheck className="text-slate-400" size={32} />
                      ) : (
                        <Users className="text-slate-400" size={32} />
                      )}
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">
                      {searchQuery
                        ? "No matching visitors found"
                        : filterType === "guests"
                        ? "No guest visitors yet"
                        : filterType === "delivery"
                        ? "No delivery visitors yet"
                        : "No visitors recorded yet"}
                    </h3>
                    <p className="text-sm text-slate-500 mb-6">
                      {searchQuery
                        ? "Try adjusting your search criteria or filter"
                        : "Get started by registering your first visitor"}
                    </p>
                    {!searchQuery && (
                      <button
                        onClick={() => setIsModalOpen(true)}
                        className="px-6 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium text-sm inline-flex items-center gap-2"
                      >
                        <UserPlus size={18} />
                        Register First Visitor
                      </button>
                    )}
                  </div>
                )}
              </div>
              {filteredVisitors && filteredVisitors.length > 0 && (
                <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
                  <p className="text-sm text-slate-600">
                    Showing {filteredVisitors.length} of {visitors?.length || 0}{" "}
                    entries
                  </p>
                  <button className="px-4 py-2 text-sm text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors font-medium">
                    View All Records →
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <VisitorCheckInModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        visitorName={visitorName}
        setVisitorName={setVisitorName}
        wing={wing}
        setWing={setWing}
        flatNumber={flatNumber}
        setFlatNumber={setFlatNumber}
        residentName={residentName}
        setResidentName={setResidentName}
        gate={gate}
        setGate={setGate}
        contactNumber={contactNumber}
        setContactNumber={setContactNumber}
        purpose={purpose}
        setPurpose={setPurpose}
        isDelivery={isDelivery}
        setIsDelivery={setIsDelivery}
        handleCheckIn={handleCheckIn}
        loading={loading}
        error={error}
        purposeOptions={purposeOptions}
      />
    </GuardLayout>
  );
};

export default VisitorVerificationDashboard;
