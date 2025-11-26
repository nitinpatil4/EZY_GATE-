import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getComplaints } from "../../features/ResidentSlice";
import {
  AlertCircle,
  Clock,
  CheckCircle,
  Plus,
  Search,
  X,
  Wrench,
  Zap,
  Sparkles,
  Shield,
  Car,
  Volume2,
  Building2,
  Droplets,
  FileText,
  MapPin,
  Calendar,
  Tag,
} from "lucide-react";
import ComplaintRequest from "./ComplaintRequest";
import ResidentLayout from "../../layout/ResidentLayout";

const ResidentComplaints = () => {
  const dispatch = useDispatch();
  const { complaints, loading, error } = useSelector((state) => state.resident);

  const [activeFilter, setActiveFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    dispatch(getComplaints());
  }, [dispatch]);

  const getStatusConfig = (status) => {
    const configs = {
      pending: {
        label: "Pending",
        color: "bg-yellow-100 text-yellow-800 border-yellow-200",
        icon: Clock,
        dotColor: "bg-yellow-500",
      },
      "in-progress": {
        label: "In Progress",
        color: "bg-blue-100 text-blue-800 border-blue-200",
        icon: AlertCircle,
        dotColor: "bg-blue-500",
      },
      resolved: {
        label: "Resolved",
        color: "bg-green-100 text-green-800 border-green-200",
        icon: CheckCircle,
        dotColor: "bg-green-500",
      },
    };
    return configs[status] || configs.pending;
  };

  const getUrgencyConfig = (urgency) => {
    const configs = {
      low: {
        borderAccent: "border-l-green-500",
        badge: "bg-green-100 text-green-800 border-green-200",
        label: "Low",
      },
      medium: {
        borderAccent: "border-l-orange-500",
        badge: "bg-orange-100 text-orange-800 border-orange-200",
        label: "Medium",
      },
      high: {
        borderAccent: "border-l-red-500",
        badge: "bg-red-100 text-red-800 border-red-200",
        label: "High",
      },
    };
    return configs[urgency] || configs.medium;
  };

  const getCategoryIcon = (category) => {
    const icons = {
      Plumbing: Wrench,
      Electrical: Zap,
      Cleaning: Sparkles,
      Security: Shield,
      Parking: Car,
      "Noise Complaint": Volume2,
      "Common Area": Building2,
      "Lift/Elevator": Building2,
      "Water Supply": Droplets,
      Other: FileText,
    };
    return icons[category] || FileText;
  };

  const getTimeAgo = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMs = now - date;
    const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
    const diffInDays = Math.floor(diffInHours / 24);

    if (diffInDays > 0)
      return `${diffInDays} day${diffInDays > 1 ? "s" : ""} ago`;
    if (diffInHours > 0)
      return `${diffInHours} hour${diffInHours > 1 ? "s" : ""} ago`;
    return "Just now";
  };

  const filterComplaints = () => {
    let filtered = complaints || [];

    if (activeFilter !== "all") {
      filtered = filtered.filter((c) => c.status === activeFilter);
    }

    if (searchQuery) {
      filtered = filtered.filter(
        (c) =>
          c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          c.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
          c.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  };

  const filteredComplaints = filterComplaints();

  const statusCounts = {
    all: complaints?.length || 0,
    pending: complaints?.filter((c) => c.status === "pending").length || 0,
    "in-progress":
      complaints?.filter((c) => c.status === "in-progress").length || 0,
    resolved: complaints?.filter((c) => c.status === "resolved").length || 0,
  };

  if (loading) {
    return (
      <ResidentLayout>
        <div className="flex min-h-screen bg-gray-50">
          <div className="flex-1 p-6">
            <div className="max-w-7xl mx-auto flex items-center justify-center min-h-[300px]">
              <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto" />
                <p className="mt-4 text-gray-600">Loading complaints...</p>
              </div>
            </div>
          </div>
        </div>
      </ResidentLayout>
    );
  }

  return (
    <ResidentLayout>
      <div className="flex min-h-screen bg-gray-50">
        <div className="flex-1 p-6">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="mb-6 flex justify-between items-start">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Complaints</h1>
                <p className="text-gray-600 mt-1">
                  Track and manage your complaints
                </p>
              </div>
              <button
                onClick={() => setIsModalOpen(true)}
                className="px-4 py-2 text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors flex items-center gap-2 shadow"
              >
                <Plus className="w-5 h-5" />
                <span className="text-sm font-medium">Raise Complaint</span>
              </button>
            </div>

            {/* Error State */}
            {error && (
              <div className="bg-red-100 text-red-800 border border-red-200 rounded-lg shadow p-4 text-center font-medium mb-4">
                {error}
              </div>
            )}

            {/* Filter Section */}
            <div className="bg-white rounded-lg shadow p-4 mb-6">
              <div className="flex items-center gap-2 mb-4">
                <Search className="w-5 h-5 text-gray-600" />
                <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Search Input */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search by title, category or description..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                {/* Status Filter Tabs */}
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {[
                    { key: "all", label: "All" },
                    { key: "pending", label: "Pending" },
                    { key: "in-progress", label: "In Progress" },
                    { key: "resolved", label: "Resolved" },
                  ].map((filter) => (
                    <button
                      key={filter.key}
                      onClick={() => setActiveFilter(filter.key)}
                      className={`px-4 py-2 rounded-lg whitespace-nowrap transition-all text-sm font-medium ${
                        activeFilter === filter.key
                          ? "bg-blue-600 text-white shadow"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      {filter.label}
                      <span
                        className={`ml-2 px-2 py-0.5 rounded-full text-xs ${
                          activeFilter === filter.key
                            ? "bg-blue-500 text-white"
                            : "bg-gray-200 text-gray-700"
                        }`}
                      >
                        {statusCounts[filter.key]}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Complaints List / Empty State */}
            {filteredComplaints.length === 0 ? (
              <div className="bg-white rounded-lg shadow p-8 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FileText className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  No complaints found
                </h3>
                <p className="text-gray-500 mb-4">
                  {searchQuery
                    ? "Try adjusting your search criteria."
                    : "Click 'Raise Complaint' to submit your first complaint."}
                </p>
                {!searchQuery && (
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="px-4 py-2 text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors inline-flex items-center gap-2 text-sm font-medium"
                  >
                    <Plus className="w-4 h-4" />
                    Raise Complaint
                  </button>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                {filteredComplaints.map((complaint) => {
                  const statusConfig = getStatusConfig(complaint.status);
                  const urgencyConfig = getUrgencyConfig(complaint.urgency);
                  const StatusIcon = statusConfig.icon;
                  const CategoryIcon = getCategoryIcon(complaint.category);

                  return (
                    <div
                      key={complaint._id}
                      className={`bg-white rounded-lg shadow hover:shadow-md transition-shadow border border-gray-200 ${urgencyConfig.borderAccent}`}
                    >
                      <div className="p-6">
                        {/* Header Row */}
                        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-3">
                          <div className="flex items-start gap-3 flex-1">
                            <div className="w-11 h-11 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                              <CategoryIcon
                                className="text-blue-600"
                                size={22}
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h3 className="text-lg font-semibold text-gray-900 mb-1 truncate">
                                {complaint.title}
                              </h3>
                              <p className="text-sm text-gray-600 line-clamp-2">
                                {complaint.description}
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Metadata Row */}
                        <div className="flex flex-wrap items-center gap-3 text-sm mb-3 text-gray-600">
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="w-4 h-4 text-gray-400" />
                            {complaint.location}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Tag className="w-4 h-4 text-gray-400" />
                            {complaint.category}
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-gray-500">
                            <Calendar className="w-4 h-4 text-gray-400" />
                            {getTimeAgo(complaint.createdAt)}
                          </span>
                        </div>

                        {/* Status & Urgency Badges */}
                        <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-gray-100">
                          <span
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border ${statusConfig.color}`}
                          >
                            <StatusIcon className="w-3 h-3" />
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${statusConfig.dotColor}`}
                            />
                            {statusConfig.label}
                          </span>

                          {complaint.urgency && (
                            <span
                              className={`inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-medium border ${urgencyConfig.badge}`}
                            >
                              {urgencyConfig.label} Priority
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modal for New Complaint (Design System Modal) */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-2xl font-bold text-gray-900">
                  Raise Complaint
                </h2>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="text-gray-500 hover:text-gray-700 text-2xl leading-none"
                >
                  ×
                </button>
              </div>

              <ComplaintRequest onClose={() => setIsModalOpen(false)} />
            </div>
          </div>
        </div>
      )}
    </ResidentLayout>
  );
};

export default ResidentComplaints;
