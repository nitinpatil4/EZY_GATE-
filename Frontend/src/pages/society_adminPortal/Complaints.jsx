import React, { useState, useEffect, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getComplaints,
  markComplaintStatus,
} from "../../features/SocietyAdminSlice";
import SocietyAdminLayout from "../../layout/SocietyAdminLayout";
import {
  AlertCircle,
  Clock,
  CheckCircle,
  Filter,
  Search,
  ImageIcon,
} from "lucide-react";

const Complaints = () => {
  const dispatch = useDispatch();
  const { complaints, loading } = useSelector((state) => state.societyAdmin);
  const [filteredComplaints, setFilteredComplaints] = useState([]);
  const [societyName, setSocietyName] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [selectedUrgency, setSelectedUrgency] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [updatingStatus, setUpdatingStatus] = useState(null);

  // Fetch complaints only once on component mount
  useEffect(() => {
    dispatch(getComplaints());
  }, [dispatch]);

  // Memoize the filter function to prevent unnecessary recreations
  const filterComplaints = useCallback(() => {
    let filtered = [...complaints];

    if (searchTerm) {
      filtered = filtered.filter(
        (c) =>
          c.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          c.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          c.resident?.name?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedStatus !== "all") {
      filtered = filtered.filter((c) => c.status === selectedStatus);
    }

    if (selectedUrgency !== "all") {
      filtered = filtered.filter((c) => c.urgency === selectedUrgency);
    }

    if (selectedCategory !== "all") {
      filtered = filtered.filter((c) => c.category === selectedCategory);
    }

    setFilteredComplaints(filtered);
  }, [
    complaints,
    searchTerm,
    selectedStatus,
    selectedUrgency,
    selectedCategory,
  ]);

  // Use the memoized function in useEffect
  useEffect(() => {
    filterComplaints();
  }, [filterComplaints]);

  const updateComplaintStatus = async (complaintId, newStatus) => {
    try {
      setUpdatingStatus(complaintId);
      await dispatch(
        markComplaintStatus({ complaintId, status: newStatus })
      ).unwrap();
      // Close modal if open
      if (selectedComplaint && selectedComplaint._id === complaintId) {
        setSelectedComplaint(null);
      }
      // Reload complaints data
      await dispatch(getComplaints()).unwrap();
    } catch (error) {
      console.error("Error updating complaint:", error);
      alert(error || "Failed to update complaint status");
    } finally {
      setUpdatingStatus(null);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "in-progress":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "resolved":
        return "bg-green-100 text-green-800 border-green-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getUrgencyColor = (urgency) => {
    switch (urgency) {
      case "high":
        return "bg-red-100 text-red-800 border-red-200";
      case "medium":
        return "bg-orange-100 text-orange-800 border-orange-200";
      case "low":
        return "bg-green-100 text-green-800 border-green-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "pending":
        return <Clock className="w-4 h-4" />;
      case "in-progress":
        return <AlertCircle className="w-4 h-4" />;
      case "resolved":
        return <CheckCircle className="w-4 h-4" />;
      default:
        return null;
    }
  };

  const categories = [
    "Plumbing",
    "Electrical",
    "Cleaning",
    "Security",
    "Parking",
    "Noise Complaint",
    "Common Area",
    "Lift/Elevator",
    "Water Supply",
    "Other",
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading complaints...</p>
        </div>
      </div>
    );
  }

  return (
    <SocietyAdminLayout>
      <div className="flex min-h-screen bg-gray-50">
        <div className="flex-1 p-6">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-gray-900">
                Complaints Management
              </h1>
              <p className="text-gray-600 mt-1">{societyName}</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-white rounded-lg shadow p-4">
                <div className="text-sm text-gray-600">Total Complaints</div>
                <div className="text-2xl font-bold text-gray-900">
                  {complaints.length}
                </div>
              </div>
              <div className="bg-white rounded-lg shadow p-4">
                <div className="text-sm text-gray-600">Pending</div>
                <div className="text-2xl font-bold text-yellow-600">
                  {complaints.filter((c) => c.status === "pending").length}
                </div>
              </div>
              <div className="bg-white rounded-lg shadow p-4">
                <div className="text-sm text-gray-600">In Progress</div>
                <div className="text-2xl font-bold text-blue-600">
                  {complaints.filter((c) => c.status === "in-progress").length}
                </div>
              </div>
              <div className="bg-white rounded-lg shadow p-4">
                <div className="text-sm text-gray-600">Resolved</div>
                <div className="text-2xl font-bold text-green-600">
                  {complaints.filter((c) => c.status === "resolved").length}
                </div>
              </div>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-lg shadow p-4 mb-6">
              <div className="flex items-center gap-2 mb-4">
                <Filter className="w-5 h-5 text-gray-600" />
                <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {/* Search */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search complaints..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                {/* Status Filter */}
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">All Status</option>
                  <option value="pending">Pending</option>
                  <option value="in-progress">In Progress</option>
                  <option value="resolved">Resolved</option>
                </select>

                {/* Urgency Filter */}
                <select
                  value={selectedUrgency}
                  onChange={(e) => setSelectedUrgency(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">All Urgency</option>
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </select>

                {/* Category Filter */}
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">All Categories</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Complaints List */}
            <div className="space-y-4">
              {filteredComplaints.length === 0 ? (
                <div className="bg-white rounded-lg shadow p-8 text-center">
                  <p className="text-gray-500">No complaints found</p>
                </div>
              ) : (
                filteredComplaints.map((complaint) => (
                  <div
                    key={complaint._id}
                    className="bg-white rounded-lg shadow hover:shadow-md transition-shadow p-6"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-start gap-3 mb-2">
                          <div className="flex-1">
                            <h3 className="text-lg font-semibold text-gray-900 mb-1">
                              {complaint.title}
                            </h3>
                            <div className="flex flex-wrap items-center gap-2 mb-2">
                              <span
                                className={`px-2 py-1 text-xs font-medium rounded border ${getStatusColor(
                                  complaint.status
                                )} flex items-center gap-1`}
                              >
                                {getStatusIcon(complaint.status)}
                                {complaint.status
                                  .replace("-", " ")
                                  .toUpperCase()}
                              </span>
                              <span
                                className={`px-2 py-1 text-xs font-medium rounded border ${getUrgencyColor(
                                  complaint.urgency
                                )}`}
                              >
                                {complaint.urgency.toUpperCase()} PRIORITY
                              </span>
                              <span className="px-2 py-1 text-xs font-medium rounded border bg-purple-100 text-purple-800 border-purple-200">
                                {complaint.category}
                              </span>
                            </div>
                          </div>
                        </div>

                        <p className="text-gray-700 mb-3">
                          {complaint.description}
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-600">
                          <div>
                            <span className="font-medium">Resident:</span>{" "}
                            {complaint.resident?.name || "N/A"}
                          </div>
                          <div>
                            <span className="font-medium">Flat:</span>{" "}
                            {complaint.residentProfile?.block} -{" "}
                            {complaint.residentProfile?.flatNumber}
                          </div>
                          {complaint.location && (
                            <div>
                              <span className="font-medium">Location:</span>{" "}
                              {complaint.location}
                            </div>
                          )}
                          <div>
                            <span className="font-medium">Submitted:</span>{" "}
                            {new Date(complaint.createdAt).toLocaleDateString()}
                          </div>
                        </div>

                        {complaint.images && complaint.images.length > 0 && (
                          <div className="flex items-center gap-2 mt-3">
                            <ImageIcon className="w-4 h-4 text-gray-500" />
                            <span className="text-sm text-gray-600">
                              {complaint.images.length} image(s) attached
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Action Buttons */}
                      <div className="flex lg:flex-col gap-2">
                        <button
                          onClick={() => setSelectedComplaint(complaint)}
                          className="px-4 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50 border border-blue-600 rounded-lg transition-colors"
                        >
                          View Details
                        </button>

                        {/* Status Change Buttons */}
                        {complaint.status === "pending" && (
                          <button
                            onClick={() =>
                              updateComplaintStatus(
                                complaint._id,
                                "in-progress"
                              )
                            }
                            disabled={updatingStatus === complaint._id}
                            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            {updatingStatus === complaint._id
                              ? "Updating..."
                              : "Mark In Progress"}
                          </button>
                        )}

                        {complaint.status === "in-progress" && (
                          <button
                            onClick={() =>
                              updateComplaintStatus(complaint._id, "resolved")
                            }
                            disabled={updatingStatus === complaint._id}
                            className="px-4 py-2 text-sm font-medium text-white bg-green-600 hover:bg-green-700 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            {updatingStatus === complaint._id
                              ? "Updating..."
                              : "Mark Resolved"}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Modal for Complaint Details */}
          {selectedComplaint && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
              <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h2 className="text-2xl font-bold text-gray-900">
                      Complaint Details
                    </h2>
                    <button
                      onClick={() => setSelectedComplaint(null)}
                      className="text-gray-500 hover:text-gray-700 text-2xl"
                    >
                      ×
                    </button>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {selectedComplaint.title}
                      </h3>
                      <div className="flex flex-wrap gap-2 mb-4">
                        <span
                          className={`px-3 py-1 text-sm font-medium rounded border ${getStatusColor(
                            selectedComplaint.status
                          )}`}
                        >
                          {selectedComplaint.status
                            .replace("-", " ")
                            .toUpperCase()}
                        </span>
                        <span
                          className={`px-3 py-1 text-sm font-medium rounded border ${getUrgencyColor(
                            selectedComplaint.urgency
                          )}`}
                        >
                          {selectedComplaint.urgency.toUpperCase()}
                        </span>
                        <span className="px-3 py-1 text-sm font-medium rounded border bg-purple-100 text-purple-800 border-purple-200">
                          {selectedComplaint.category}
                        </span>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">
                        Description
                      </h4>
                      <p className="text-gray-700">
                        {selectedComplaint.description}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-1">
                          Resident
                        </h4>
                        <p className="text-gray-700">
                          {selectedComplaint.resident?.name}
                        </p>
                        <p className="text-sm text-gray-600">
                          {selectedComplaint.resident?.email}
                        </p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-1">
                          Location
                        </h4>
                        <p className="text-gray-700">
                          {selectedComplaint.residentProfile?.block} -{" "}
                          {selectedComplaint.residentProfile?.flatNumber}
                        </p>
                        {selectedComplaint.location && (
                          <p className="text-sm text-gray-600">
                            {selectedComplaint.location}
                          </p>
                        )}
                      </div>
                    </div>

                    {selectedComplaint.images &&
                      selectedComplaint.images.length > 0 && (
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-2">
                            Images
                          </h4>
                          <div className="grid grid-cols-2 gap-2">
                            {selectedComplaint.images.map((img, idx) => (
                              <img
                                key={idx}
                                src={img}
                                alt={`Complaint ${idx + 1}`}
                                className="w-full h-48 object-cover rounded border"
                              />
                            ))}
                          </div>
                        </div>
                      )}

                    {/* Status Update Buttons in Modal */}
                    <div className="flex gap-2 pt-4 border-t">
                      {selectedComplaint.status === "pending" && (
                        <button
                          onClick={() =>
                            updateComplaintStatus(
                              selectedComplaint._id,
                              "in-progress"
                            )
                          }
                          disabled={updatingStatus === selectedComplaint._id}
                          className="flex-1 px-4 py-2 text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {updatingStatus === selectedComplaint._id
                            ? "Updating..."
                            : "Mark In Progress"}
                        </button>
                      )}

                      {selectedComplaint.status === "in-progress" && (
                        <button
                          onClick={() =>
                            updateComplaintStatus(
                              selectedComplaint._id,
                              "resolved"
                            )
                          }
                          disabled={updatingStatus === selectedComplaint._id}
                          className="flex-1 px-4 py-2 text-white bg-green-600 hover:bg-green-700 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {updatingStatus === selectedComplaint._id
                            ? "Updating..."
                            : "Mark Resolved"}
                        </button>
                      )}

                      <button
                        onClick={() => setSelectedComplaint(null)}
                        className="flex-1 px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                      >
                        Close
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </SocietyAdminLayout>
  );
};

export default Complaints;
