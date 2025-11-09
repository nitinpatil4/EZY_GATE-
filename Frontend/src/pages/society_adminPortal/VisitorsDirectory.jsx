import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getVisitorDirectory } from "../../features/SocietyAdminSlice";
import {
  Search,
  Filter,
  Plus,
  Edit,
  Trash2,
  Eye,
  Calendar,
  Clock,
  MapPin,
  User,
  Package,
  LogOut,
  LogIn,
  CheckCircle,
  XCircle,
  UserCheck,
  Truck,
} from "lucide-react";
import SocietyAdminLayout from "../../layout/SocietyAdminLayout";

const VisitorsDirectory = () => {
  const dispatch = useDispatch();
  const { visitors, loading, error } = useSelector(
    (state) => state.societyAdmin
  );

  useEffect(() => {
    dispatch(getVisitorDirectory());
  }, [dispatch]);

  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [filterType, setFilterType] = useState("all"); // all, delivery, non-delivery
  const [filterDateRange, setFilterDateRange] = useState({
    startDate: "",
    endDate: "",
  });

  // Filter visitors based on search and filters
  const filteredVisitors = (visitors || []).filter((visitor) => {
    const visitorName = visitor?.name?.toLowerCase() || "";
    const residentName = visitor?.residentName?.toLowerCase() || "";
    const flatNumber = visitor?.flatNumber?.toString() || "";
    const wing = visitor?.wing?.toLowerCase() || "";
    const purpose = visitor?.purpose?.toLowerCase() || "";

    const matchesSearch =
      visitorName.includes(searchTerm.toLowerCase()) ||
      residentName.includes(searchTerm.toLowerCase()) ||
      flatNumber.includes(searchTerm.toLowerCase()) ||
      wing.includes(searchTerm.toLowerCase()) ||
      purpose.includes(searchTerm.toLowerCase());

    const matchesStatus =
      filterStatus === "" || visitor.status === filterStatus;

    const matchesType =
      filterType === "all" ||
      (filterType === "delivery" && visitor.isDelivery) ||
      (filterType === "non-delivery" && !visitor.isDelivery);

    let matchesDateRange = true;
    if (filterDateRange.startDate && filterDateRange.endDate) {
      const visitorDate = new Date(visitor.checkInTime).toDateString();
      const startDate = new Date(filterDateRange.startDate).toDateString();
      const endDate = new Date(filterDateRange.endDate).toDateString();
      matchesDateRange = visitorDate >= startDate && visitorDate <= endDate;
    }

    return matchesSearch && matchesStatus && matchesType && matchesDateRange;
  });

  // Get unique values for filters
  const uniqueStatuses = [
    ...new Set((visitors || []).map((v) => v.status).filter(Boolean)),
  ];

  // Calculate statistics
  const stats = {
    total: (visitors || []).length,
    delivery: (visitors || []).filter((v) => v.isDelivery).length,
    nonDelivery: (visitors || []).filter((v) => !v.isDelivery).length,
    approved: (visitors || []).filter((v) => v.status === "approved").length,
    pending: (visitors || []).filter((v) => v.status === "pending").length,
    rejected: (visitors || []).filter((v) => v.status === "rejected").length,
  };

  // Format time for display
  const formatTime = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  // Format date for display
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  // Get status badge styling
  const getStatusBadgeStyle = (status) => {
    switch (status) {
      case "approved":
        return "bg-green-100 text-green-800";
      case "rejected":
        return "bg-red-100 text-red-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  // Get status icon
  const getStatusIcon = (status) => {
    switch (status) {
      case "approved":
        return <CheckCircle className="w-3 h-3 mr-1" />;
      case "rejected":
        return <XCircle className="w-3 h-3 mr-1" />;
      case "pending":
        return <Clock className="w-3 h-3 mr-1" />;
      default:
        return <Clock className="w-3 h-3 mr-1" />;
    }
  };

  return (
    <SocietyAdminLayout>
      <div className="min-h-screen bg-gray-50 p-3">
        <div className="flex-grow">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Visitors Directory
              </h1>
              <p className="text-gray-600 mt-1">
                Manage and track all visitors entering your society
              </p>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setFilterType("all")}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  filterType === "all"
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                <User className="w-4 h-4 inline mr-2" />
                All Visitors ({stats.total})
              </button>
              <button
                onClick={() => setFilterType("delivery")}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  filterType === "delivery"
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                <Package className="w-4 h-4 inline mr-2" />
                Deliveries ({stats.delivery})
              </button>
              <button
                onClick={() => setFilterType("non-delivery")}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  filterType === "non-delivery"
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                <UserCheck className="w-4 h-4 inline mr-2" />
                Guests ({stats.nonDelivery})
              </button>
            </div>
          </div>

          {/* Search and Filters */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Search */}
              <div className="lg:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Search
                </label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Search by name, resident, flat, wing, or purpose..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Status Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Status
                </label>
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">All Status</option>
                  {uniqueStatuses.map((status) => (
                    <option key={status} value={status}>
                      {status
                        ? status.charAt(0).toUpperCase() + status.slice(1)
                        : ""}
                    </option>
                  ))}
                </select>
              </div>

              {/* Date Range Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Start Date
                </label>
                <input
                  type="date"
                  value={filterDateRange.startDate}
                  onChange={(e) =>
                    setFilterDateRange({
                      ...filterDateRange,
                      startDate: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  End Date
                </label>
                <input
                  type="date"
                  value={filterDateRange.endDate}
                  onChange={(e) =>
                    setFilterDateRange({
                      ...filterDateRange,
                      endDate: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          {/* Visitors Table */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Type
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Details
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Resident & Flat
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Gate & Purpose
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Check-in Time
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredVisitors.map((visitor) => (
                    <tr key={visitor._id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        {visitor.isDelivery ? (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                            <Package className="w-3 h-3 mr-1" />
                            Delivery
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                            <UserCheck className="w-3 h-3 mr-1" />
                            Guest
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10">
                            <div
                              className={`h-10 w-10 rounded-full flex items-center justify-center ${
                                visitor.isDelivery
                                  ? "bg-purple-100"
                                  : "bg-blue-100"
                              }`}
                            >
                              {visitor.isDelivery ? (
                                <Package
                                  className={`w-5 h-5 ${
                                    visitor.isDelivery
                                      ? "text-purple-600"
                                      : "text-blue-600"
                                  }`}
                                />
                              ) : (
                                <span
                                  className={`text-sm font-medium ${
                                    visitor.isDelivery
                                      ? "text-purple-600"
                                      : "text-blue-600"
                                  }`}
                                >
                                  {visitor?.name
                                    ?.split(" ")
                                    .map((n) => n[0])
                                    .join("") || "N/A"}
                                </span>
                              )}
                            </div>
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">
                              {visitor?.name || "N/A"}
                            </div>
                            <div className="text-sm text-gray-500">
                              {visitor?.contactNumber || "N/A"}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          {visitor.residentName}
                        </div>
                        <div className="text-sm text-gray-500">
                          <MapPin className="w-3 h-3 inline mr-1" />
                          Flat {visitor.flatNumber}, Wing {visitor.wing}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          Gate: {visitor.gate}
                        </div>
                        <div className="text-sm text-gray-500">
                          {visitor.purpose || visitor.reason || "N/A"}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          {formatDate(visitor.checkInTime)}
                        </div>
                        <div className="text-sm text-gray-500">
                          {formatTime(visitor.checkInTime)}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusBadgeStyle(
                            visitor.status
                          )}`}
                        >
                          {getStatusIcon(visitor.status)}
                          {visitor.status
                            ? visitor.status.charAt(0).toUpperCase() +
                              visitor.status.slice(1)
                            : ""}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex items-center space-x-2">
                          <button className="text-blue-600 hover:text-blue-900 p-1 rounded">
                            <Eye className="w-4 h-4" />
                          </button>
                          <button className="text-indigo-600 hover:text-indigo-900 p-1 rounded">
                            <Edit className="w-4 h-4" />
                          </button>
                          <button className="text-red-600 hover:text-red-900 p-1 rounded">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Empty State */}
            {filteredVisitors.length === 0 && (
              <div className="text-center py-12">
                <div className="text-gray-400 mb-4">
                  <Search className="w-16 h-16 mx-auto" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No visitors found
                </h3>
                <p className="text-gray-500">
                  Try adjusting your search or filter criteria.
                </p>
              </div>
            )}
          </div>

          {/* Summary Stats */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                    <User className="w-4 h-4 text-blue-600" />
                  </div>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">
                    Total Visitors
                  </p>
                  <p className="text-lg font-semibold text-gray-900">
                    {stats.total}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Package className="w-4 h-4 text-purple-600" />
                  </div>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">
                    Deliveries
                  </p>
                  <p className="text-lg font-semibold text-gray-900">
                    {stats.delivery}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center">
                    <UserCheck className="w-4 h-4 text-indigo-600" />
                  </div>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">Guests</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {stats.nonDelivery}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                  </div>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">Approved</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {stats.approved}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center">
                    <Clock className="w-4 h-4 text-yellow-600" />
                  </div>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">Pending</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {stats.pending}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                    <XCircle className="w-4 h-4 text-red-600" />
                  </div>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">Rejected</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {stats.rejected}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SocietyAdminLayout>
  );
};

export default VisitorsDirectory;
