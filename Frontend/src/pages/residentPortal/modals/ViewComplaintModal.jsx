import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  X,
  AlertCircle,
  Clock,
  CheckCircle,
  XCircle,
  MapPin,
  Calendar,
  Filter,
} from "lucide-react";

const ViewComplaintModal = ({ onClose }) => {
  const dispatch = useDispatch();
  const [filter, setFilter] = useState("all"); // all, pending, resolved, rejected
  const [selectedComplaint, setSelectedComplaint] = useState(null);

  // Mock data - replace with actual data from Redux store
  const complaints = useSelector(
    (state) =>
      state.resident.complaints || [
        {
          id: 1,
          category: "Plumbing",
          title: "Leaking pipe in bathroom",
          location: "Flat 301, B Wing",
          urgency: "high",
          status: "pending",
          createdAt: "2024-11-20",
          images: [],
        },
        {
          id: 2,
          category: "Electrical",
          title: "Flickering lights in corridor",
          location: "2nd floor corridor",
          urgency: "medium",
          status: "resolved",
          createdAt: "2024-11-18",
          resolvedAt: "2024-11-22",
          images: [],
        },
        {
          id: 3,
          category: "Parking",
          title: "Unauthorized vehicle in my slot",
          location: "Parking Slot P-45",
          urgency: "low",
          status: "pending",
          createdAt: "2024-11-25",
          images: [],
        },
      ]
  );

  const getStatusBadge = (status) => {
    switch (status) {
      case "pending":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-medium">
            <Clock className="w-3 h-3" />
            Pending
          </span>
        );
      case "resolved":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
            <CheckCircle className="w-3 h-3" />
            Resolved
          </span>
        );
      case "rejected":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 bg-red-100 text-red-700 rounded-full text-xs font-medium">
            <XCircle className="w-3 h-3" />
            Rejected
          </span>
        );
      default:
        return null;
    }
  };

  const getUrgencyColor = (urgency) => {
    switch (urgency) {
      case "high":
        return "text-red-600";
      case "medium":
        return "text-amber-600";
      case "low":
        return "text-green-600";
      default:
        return "text-gray-600";
    }
  };

  const filteredComplaints = complaints.filter((complaint) => {
    if (filter === "all") return true;
    return complaint.status === filter;
  });

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-800">My Complaints</h2>
              <p className="text-xs text-gray-500">
                Track all your submitted complaints
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Filter Tabs */}
        <div className="px-6 py-3 border-b border-gray-200 flex gap-2">
          {[
            { value: "all", label: "All" },
            { value: "pending", label: "Pending" },
            { value: "resolved", label: "Resolved" },
            { value: "rejected", label: "Rejected" },
          ].map((tab) => (
            <button
              key={tab.value}
              onClick={() => setFilter(tab.value)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                filter === tab.value
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Complaints List */}
        <div className="flex-1 overflow-y-auto p-6">
          {filteredComplaints.length === 0 ? (
            <div className="text-center py-12">
              <AlertCircle className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">No complaints found</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredComplaints.map((complaint) => (
                <div
                  key={complaint.id}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition cursor-pointer"
                  onClick={() => setSelectedComplaint(complaint)}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                          {complaint.category}
                        </span>
                        {getStatusBadge(complaint.status)}
                      </div>
                      <h3 className="font-semibold text-gray-800 text-lg">
                        {complaint.title}
                      </h3>
                    </div>
                    <span
                      className={`text-xs font-medium uppercase ${getUrgencyColor(
                        complaint.urgency
                      )}`}
                    >
                      {complaint.urgency}
                    </span>
                  </div>

                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    {complaint.location && (
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        <span>{complaint.location}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{complaint.createdAt}</span>
                    </div>
                  </div>

                  {complaint.status === "resolved" && complaint.resolvedAt && (
                    <div className="mt-2 text-xs text-green-600">
                      Resolved on {complaint.resolvedAt}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Detailed View Modal */}
        {selectedComplaint && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-60 p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between sticky top-0 bg-white">
                <h3 className="text-lg font-bold text-gray-800">
                  Complaint Details
                </h3>
                <button
                  onClick={() => setSelectedComplaint(null)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition"
                >
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                      {selectedComplaint.category}
                    </span>
                    {getStatusBadge(selectedComplaint.status)}
                    <span
                      className={`text-xs font-medium uppercase ${getUrgencyColor(
                        selectedComplaint.urgency
                      )}`}
                    >
                      {selectedComplaint.urgency} Priority
                    </span>
                  </div>
                  <h4 className="text-xl font-bold text-gray-800">
                    {selectedComplaint.title}
                  </h4>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm">
                      Submitted: {selectedComplaint.createdAt}
                    </span>
                  </div>
                  {selectedComplaint.location && (
                    <div className="flex items-center gap-2 text-gray-600">
                      <MapPin className="w-4 h-4" />
                      <span className="text-sm">
                        {selectedComplaint.location}
                      </span>
                    </div>
                  )}
                </div>

                {selectedComplaint.status === "resolved" &&
                  selectedComplaint.resolvedAt && (
                    <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                      <p className="text-sm text-green-800">
                        <strong>Resolved on:</strong>{" "}
                        {selectedComplaint.resolvedAt}
                      </p>
                    </div>
                  )}

                {selectedComplaint.images &&
                  selectedComplaint.images.length > 0 && (
                    <div>
                      <h5 className="font-semibold text-gray-700 mb-2">
                        Attached Images
                      </h5>
                      <div className="grid grid-cols-3 gap-2">
                        {selectedComplaint.images.map((image, index) => (
                          <img
                            key={index}
                            src={image}
                            alt={`Complaint ${index + 1}`}
                            className="w-full h-24 object-cover rounded-lg border border-gray-200"
                          />
                        ))}
                      </div>
                    </div>
                  )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ViewComplaintModal;
