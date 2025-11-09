import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getComplaints } from "../../features/ResidentSlice";
import {
  AlertCircle,
  Clock,
  CheckCircle,
  ChevronRight,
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
        color: "bg-orange-50 text-orange-700 border-orange-200",
        icon: Clock,
        iconColor: "text-orange-600",
        dotColor: "bg-orange-500",
      },
      "in-progress": {
        label: "In Progress",
        color: "bg-blue-50 text-blue-700 border-blue-200",
        icon: AlertCircle,
        iconColor: "text-blue-600",
        dotColor: "bg-blue-500",
      },
      resolved: {
        label: "Resolved",
        color: "bg-green-50 text-green-700 border-green-200",
        icon: CheckCircle,
        iconColor: "text-green-600",
        dotColor: "bg-green-500",
      },
    };
    return configs[status] || configs.pending;
  };

  const getUrgencyConfig = (urgency) => {
    const configs = {
      low: {
        color: "border-l-green-500",
        badge: "bg-green-50 text-green-700 border-green-200",
        label: "Low",
      },
      medium: {
        color: "border-l-amber-500",
        badge: "bg-amber-50 text-amber-700 border-amber-200",
        label: "Medium",
      },
      high: {
        color: "border-l-red-500",
        badge: "bg-red-50 text-red-700 border-red-200",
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
    let filtered = complaints;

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
    all: complaints.length,
    pending: complaints.filter((c) => c.status === "pending").length,
    "in-progress": complaints.filter((c) => c.status === "in-progress").length,
    resolved: complaints.filter((c) => c.status === "resolved").length,
  };

  if (loading) {
    return (
      <ResidentLayout>
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600">Loading complaints...</p>
          </div>
        </div>
      </ResidentLayout>
    );
  }

  return (
    <ResidentLayout>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
          <div className="max-w-7xl mx-auto px-4 py-4">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Complaints</h1>
                <p className="text-sm text-gray-500 mt-1">
                  Track and manage your complaints
                </p>
              </div>
              <button
                onClick={() => setIsModalOpen(true)}
                className="bg-blue-600 text-white px-5 py-2.5 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition-all shadow-sm hover:shadow-md font-medium"
              >
                <Plus size={20} />
                <span>Raise Complaint</span>
              </button>
            </div>

            {/* Search Bar */}
            <div className="relative">
              <Search
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={20}
              />
              <input
                type="text"
                placeholder="Search complaints by title, category or description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50"
              />
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-6">
          {/* Filter Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-4 mb-6 scrollbar-hide">
            {[
              { key: "all", label: "All" },
              { key: "pending", label: "Pending" },
              { key: "in-progress", label: "In Progress" },
              { key: "resolved", label: "Resolved" },
            ].map((filter) => (
              <button
                key={filter.key}
                onClick={() => setActiveFilter(filter.key)}
                className={`px-5 py-2.5 rounded-lg whitespace-nowrap transition-all font-medium text-sm ${
                  activeFilter === filter.key
                    ? "bg-blue-600 text-white shadow-md"
                    : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-200"
                }`}
              >
                {filter.label}
                <span
                  className={`ml-2 px-2 py-0.5 rounded-full text-xs ${
                    activeFilter === filter.key
                      ? "bg-blue-500 text-white"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {statusCounts[filter.key]}
                </span>
              </button>
            ))}
          </div>

          {/* Complaints List */}
          {filteredComplaints.length === 0 ? (
            <div className="bg-white rounded-xl p-12 text-center border border-gray-200">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="text-gray-400" size={40} />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                No complaints found
              </h3>
              <p className="text-gray-500 mb-6">
                {searchQuery
                  ? "Try adjusting your search criteria"
                  : "Click 'Raise Complaint' to submit your first complaint"}
              </p>
              {!searchQuery && (
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium inline-flex items-center gap-2"
                >
                  <Plus size={20} />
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
                    className={`bg-white rounded-xl border-l-4 ${urgencyConfig.color} shadow-sm hover:shadow-md transition-all overflow-hidden border border-gray-200`}
                  >
                    <div className="p-5">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-start gap-3 flex-1">
                          <div className="w-11 h-11 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                            <CategoryIcon className="text-blue-600" size={22} />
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
                        <ChevronRight
                          className="text-gray-400 flex-shrink-0 ml-2"
                          size={20}
                        />
                      </div>

                      <div className="flex flex-wrap items-center gap-3 text-sm">
                        <div className="flex items-center gap-1.5 text-gray-600">
                          <MapPin size={16} className="text-gray-400" />
                          <span>{complaint.location}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-gray-600">
                          <Tag size={16} className="text-gray-400" />
                          <span>{complaint.category}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-gray-500">
                          <Calendar size={16} className="text-gray-400" />
                          <span>{getTimeAgo(complaint.createdAt)}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 mt-4 pt-4 border-t border-gray-100">
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border ${statusConfig.color}`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${statusConfig.dotColor}`}
                          ></span>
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

        {/* Modal for New Complaint */}
        {isModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto relative">
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors bg-gray-100 hover:bg-gray-200 rounded-full p-2 z-10"
              >
                <X size={20} />
              </button>
              <ComplaintRequest onClose={() => setIsModalOpen(false)} />
            </div>
          </div>
        )}
      </div>
    </ResidentLayout>
  );
};

export default ResidentComplaints;
