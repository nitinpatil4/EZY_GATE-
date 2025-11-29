import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getVisitorRequests,
  approveVisitor,
  rejectVisitor,
} from "../../features/ResidentSlice";
import {
  Users,
  Truck,
  User,
  CalendarClock,
  Clock,
  CheckCircle,
  X,
} from "lucide-react";
import ResidentLayout from "../../layout/ResidentLayout";

const VisitorLog = () => {
  const dispatch = useDispatch();
  const { visitorRequests, loading, error } = useSelector(
    (state) => state.resident
  );

  const [activeTab, setActiveTab] = useState("all");
  const [searchDate, setSearchDate] = useState("");
  const [processingVisitorId, setProcessingVisitorId] = useState(null);

  useEffect(() => {
    dispatch(getVisitorRequests());
  }, [dispatch]);

  const handleApprove = async (visitorId) => {
    setProcessingVisitorId(visitorId);
    try {
      await dispatch(approveVisitor(visitorId)).unwrap();
      // Refresh the visitor list after approval
      dispatch(getVisitorRequests());
    } catch (err) {
      console.error("Failed to approve visitor:", err);
    } finally {
      setProcessingVisitorId(null);
    }
  };

  const handleReject = async (visitorId) => {
    setProcessingVisitorId(visitorId);
    try {
      await dispatch(rejectVisitor(visitorId)).unwrap();
      // Refresh the visitor list after rejection
      dispatch(getVisitorRequests());
    } catch (err) {
      console.error("Failed to reject visitor:", err);
    } finally {
      setProcessingVisitorId(null);
    }
  };

  const filteredVisitors = visitorRequests.filter((visitor) => {
    const matchesTab =
      activeTab === "all" ||
      (activeTab === "delivery" && visitor.isDelivery) ||
      (activeTab === "guests" && !visitor.isDelivery);

    const matchesDate =
      !searchDate ||
      new Date(visitor.checkInTime).toLocaleDateString() ===
        new Date(searchDate).toLocaleDateString();

    return matchesTab && matchesDate;
  });

  return (
    <ResidentLayout>
      <div className="flex min-h-screen bg-gray-50">
        <div className="flex-1 p-6">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="mb-6 flex justify-between items-start">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
                  <Users className="w-8 h-8 text-blue-600" />
                  Visitor Log
                </h1>
                <p className="text-gray-600 mt-1">
                  Track and manage guest and delivery entries.
                </p>
              </div>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-lg shadow p-4 mb-6">
              <div className="flex items-center gap-2 mb-4">
                <CalendarClock className="w-5 h-5 text-gray-600" />
                <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Search by Date */}
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Search by Date
                  </label>
                  <input
                    type="date"
                    value={searchDate}
                    onChange={(e) => setSearchDate(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                {/* Tabs */}
                <div className="flex items-center gap-2 md:col-span-2">
                  {["all", "delivery", "guests"].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                        activeTab === tab
                          ? "bg-blue-600 text-white shadow"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      {tab === "all"
                        ? "All"
                        : tab === "delivery"
                        ? "Delivery"
                        : "Guests"}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Visitor Records */}
            <div className="space-y-4">
              {loading && (
                <div className="bg-white rounded-lg shadow p-8 text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                  <p className="mt-4 text-gray-600">Loading...</p>
                </div>
              )}

              {error && (
                <div className="bg-red-100 text-red-800 border border-red-200 rounded-lg shadow p-4 text-center font-medium">
                  {error}
                </div>
              )}

              {!loading && filteredVisitors.length === 0 && (
                <div className="bg-white rounded-lg shadow p-8 text-center">
                  <p className="text-gray-500">No visitor records found</p>
                </div>
              )}

              {!loading &&
                filteredVisitors.map((v) => (
                  <div
                    key={v._id}
                    className="bg-white rounded-lg shadow hover:shadow-md transition-shadow p-6"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 mb-1">
                          {v.name}
                        </h3>

                        {/* Status + Type Badges */}
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          {/* Type */}
                          <span
                            className={`px-2 py-1 text-xs font-medium rounded border flex items-center gap-1 ${
                              v.isDelivery
                                ? "bg-blue-100 text-blue-800 border-blue-200"
                                : "bg-purple-100 text-purple-800 border-purple-200"
                            }`}
                          >
                            {v.isDelivery ? (
                              <Truck className="w-4 h-4" />
                            ) : (
                              <User className="w-4 h-4" />
                            )}
                            {v.isDelivery ? "Delivery" : "Guest"}
                          </span>

                          {/* Status */}
                          <span
                            className={`px-2 py-1 text-xs font-medium rounded border flex items-center gap-1 ${
                              v.status === "approved"
                                ? "bg-green-100 text-green-800 border-green-200"
                                : v.status === "rejected"
                                ? "bg-red-100 text-red-800 border-red-200"
                                : "bg-yellow-100 text-yellow-800 border-yellow-200"
                            }`}
                          >
                            {v.status === "approved" ? (
                              <CheckCircle className="w-4 h-4" />
                            ) : v.status === "rejected" ? (
                              <X className="w-4 h-4" />
                            ) : (
                              <Clock className="w-4 h-4" />
                            )}
                            {v.status}
                          </span>
                        </div>

                        {/* Metadata */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-600">
                          <div>
                            <span className="font-medium">Contact:</span>{" "}
                            {v.contactNumber}
                          </div>
                          <div>
                            <span className="font-medium">Flat:</span> {v.wing}{" "}
                            - {v.flatNumber}
                          </div>
                          <div>
                            <span className="font-medium">Gate:</span> {v.gate}
                          </div>
                          <div>
                            <span className="font-medium">Check-in Time:</span>{" "}
                            {new Date(v.checkInTime).toLocaleString()}
                          </div>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex lg:flex-col gap-2">
                        {v.status === "pending" ? (
                          <>
                            <button
                              onClick={() => handleApprove(v._id)}
                              disabled={processingVisitorId === v._id}
                              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium text-sm flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                              <CheckCircle className="w-4 h-4" />
                              {processingVisitorId === v._id
                                ? "Processing..."
                                : "Approve"}
                            </button>
                            <button
                              onClick={() => handleReject(v._id)}
                              disabled={processingVisitorId === v._id}
                              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium text-sm flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                              <X className="w-4 h-4" />
                              {processingVisitorId === v._id
                                ? "Processing..."
                                : "Reject"}
                            </button>
                          </>
                        ) : (
                          <p className="text-gray-500 text-sm italic">
                            {v.status === "approved"
                              ? "Already approved"
                              : "Already rejected"}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </ResidentLayout>
  );
};

export default VisitorLog;
