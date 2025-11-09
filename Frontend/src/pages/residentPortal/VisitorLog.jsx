import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getVisitorRequests,
  approveVisitor,
  rejectVisitor,
} from "../../features/ResidentSlice";
import { Users, UserCheck, UserX, Clock, Truck, User } from "lucide-react";
import ResidentLayout from "../../layout/ResidentLayout";

const VisitorLog = () => {
  const dispatch = useDispatch();
  const { visitorRequests, loading, error } = useSelector(
    (state) => state.resident
  );
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState("all");

  useEffect(() => {
    dispatch(getVisitorRequests());
  }, [dispatch]);

  const filteredVisitors = visitorRequests.filter((visitor) => {
    if (activeTab === "all") return true;
    if (activeTab === "delivery") return visitor.isDelivery;
    if (activeTab === "guests") return !visitor.isDelivery;
    return true;
  });

  return (
    <ResidentLayout>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 py-10 px-6 flex">
        <div className="flex-1 ml-4">
          <div className="w-full max-w-6xl bg-white shadow-2xl rounded-3xl border border-slate-200 overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-emerald-500 via-teal-500 to-green-600 text-white p-10">
              <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
                <Users size={32} /> Visitor Log
              </h1>
              <p className="text-green-100 mt-2">
                Track all guest and delivery entries in your society.
              </p>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-8">
              <div className="p-6 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-2xl shadow-sm border border-emerald-200">
                <div className="flex items-center gap-3">
                  <UserCheck className="text-emerald-700" size={28} />
                  <h2 className="text-lg font-semibold text-emerald-900">
                    Today's Visitors
                  </h2>
                </div>
                <p className="mt-3 text-2xl font-bold text-emerald-800">12</p>
              </div>

              <div className="p-6 bg-gradient-to-br from-teal-50 to-teal-100 rounded-2xl shadow-sm border border-teal-200">
                <div className="flex items-center gap-3">
                  <Clock className="text-teal-700" size={28} />
                  <h2 className="text-lg font-semibold text-teal-900">
                    Currently Inside
                  </h2>
                </div>
                <p className="mt-3 text-2xl font-bold text-teal-800">5</p>
              </div>

              <div className="p-6 bg-gradient-to-br from-rose-50 to-rose-100 rounded-2xl shadow-sm border border-rose-200">
                <div className="flex items-center gap-3">
                  <UserX className="text-rose-700" size={28} />
                  <h2 className="text-lg font-semibold text-rose-900">
                    Denied Entries
                  </h2>
                </div>
                <p className="mt-3 text-2xl font-bold text-rose-800">2</p>
              </div>
            </div>

            {/* Visitor Table */}
            <div className="p-8">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-semibold text-slate-800">
                  Recent Visitor Records
                </h2>
                <div className="flex gap-2">
                  <button
                    onClick={() => setActiveTab("all")}
                    className={`px-4 py-2 text-sm font-medium rounded-lg ${
                      activeTab === "all"
                        ? "bg-emerald-500 text-white"
                        : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    All
                  </button>
                  <button
                    onClick={() => setActiveTab("delivery")}
                    className={`px-4 py-2 text-sm font-medium rounded-lg ${
                      activeTab === "delivery"
                        ? "bg-emerald-500 text-white"
                        : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    Delivery
                  </button>
                  <button
                    onClick={() => setActiveTab("guests")}
                    className={`px-4 py-2 text-sm font-medium rounded-lg ${
                      activeTab === "guests"
                        ? "bg-emerald-500 text-white"
                        : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    Guests
                  </button>
                </div>
              </div>
              <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-slate-100 text-slate-700 text-sm">
                    <tr>
                      <th className="py-3 px-4">Name</th>
                      <th className="py-3 px-4">Type</th>
                      <th className="py-3 px-4">Contact</th>
                      <th className="py-3 px-4">Flat</th>
                      <th className="py-3 px-4">Gate</th>
                      <th className="py-3 px-4">Check-In</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loading ? (
                      <tr>
                        <td colSpan="8" className="text-center py-4">
                          Loading...
                        </td>
                      </tr>
                    ) : error ? (
                      <tr>
                        <td
                          colSpan="8"
                          className="text-center py-4 text-red-500"
                        >
                          {error}
                        </td>
                      </tr>
                    ) : (
                      filteredVisitors.map((v) => (
                        <tr
                          key={v._id}
                          className="border-t border-slate-200 hover:bg-slate-50 transition"
                        >
                          <td className="py-3 px-4 font-medium text-slate-800">
                            {v.name}
                          </td>
                          <td className="py-3 px-4 text-slate-700">
                            <span
                              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                                v.isDelivery
                                  ? "bg-sky-100 text-sky-800"
                                  : "bg-indigo-100 text-indigo-800"
                              }`}
                            >
                              {v.isDelivery ? (
                                <Truck size={14} />
                              ) : (
                                <User size={14} />
                              )}
                              {v.isDelivery ? "Delivery" : "Guest"}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-slate-700">
                            {v.contactNumber}
                          </td>
                          <td className="py-3 px-4 text-slate-700">
                            {v.wing} - {v.flatNumber}
                          </td>
                          <td className="py-3 px-4 text-slate-700">{v.gate}</td>
                          <td className="py-3 px-4 text-slate-700">
                            {new Date(v.checkInTime).toLocaleString()}
                          </td>
                          <td
                            className={`py-3 px-4 font-medium capitalize ${
                              v.status === "approved"
                                ? "text-emerald-700"
                                : v.status === "rejected"
                                ? "text-rose-600"
                                : "text-amber-600"
                            }`}
                          >
                            {v.status}
                          </td>
                          <td className="py-3 px-4">
                            {v.status === "pending" && (
                              <div className="flex gap-2">
                                <button
                                  onClick={() =>
                                    dispatch(approveVisitor(v._id))
                                  }
                                  className="px-3 py-1 text-sm bg-emerald-500 text-white rounded-md hover:bg-emerald-600"
                                >
                                  Approve
                                </button>
                                <button
                                  onClick={() => dispatch(rejectVisitor(v._id))}
                                  className="px-3 py-1 text-sm bg-rose-500 text-white rounded-md hover:bg-rose-600"
                                >
                                  Reject
                                </button>
                              </div>
                            )}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ResidentLayout>
  );
};

export default VisitorLog;
