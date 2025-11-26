import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getVisitorRequests,
  approveVisitor,
  rejectVisitor,
} from "../../features/ResidentSlice";
import { Users, Truck, User, Calendar } from "lucide-react";
import ResidentLayout from "../../layout/ResidentLayout";

const VisitorLog = () => {
  const dispatch = useDispatch();
  const { visitorRequests, loading, error } = useSelector(
    (state) => state.resident
  );
  const [activeTab, setActiveTab] = useState("all");
  const [searchDate, setSearchDate] = useState("");

  useEffect(() => {
    dispatch(getVisitorRequests());
  }, [dispatch]);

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
      <div className="min-h-screen bg-slate-50 py-10 px-6 flex">
        <div className="flex-1 mx-auto max-w-6xl">
          {/* Header */}
          <div className="mb-10">
            <h1 className="text-3xl font-semibold text-slate-800 flex items-center gap-2">
              <Users size={32} className="text-emerald-600" />
              Visitor Log
            </h1>
            <p className="text-slate-500 mt-1">
              Track and manage guest and delivery entries.
            </p>
          </div>

          {/* Date Search */}
          <div className="mb-8">
            <div className="relative max-w-sm">
              <label
                htmlFor="search-date"
                className="block text-sm font-medium text-slate-700 mb-2"
              >
                Search by Date
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Calendar className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  type="date"
                  id="search-date"
                  value={searchDate}
                  onChange={(e) => setSearchDate(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg shadow-sm placeholder-slate-400 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm"
                />
              </div>
            </div>
          </div>

          {/* Visitor Table */}
          <div className="bg-white border rounded-xl shadow-sm p-6">
            {/* Tabs */}
            <div className="flex justify-between items-center mb-5">
              <h2 className="text-xl font-semibold text-slate-800">
                Recent Visitor Records
              </h2>
              <div className="flex gap-2">
                {["all", "delivery", "guests"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
                      activeTab === tab
                        ? "bg-emerald-600 text-white shadow-sm"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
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

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-100 text-slate-600">
                  <tr>
                    {[
                      "Name",
                      "Type",
                      "Contact",
                      "Flat",
                      "Gate",
                      "Check-In",
                      "Status",
                      "Actions",
                    ].map((h) => (
                      <th key={h} className="px-4 py-3 font-medium">
                        {h}
                      </th>
                    ))}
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
                        className="text-center py-4 text-rose-600 font-medium"
                      >
                        {error}
                      </td>
                    </tr>
                  ) : filteredVisitors.length === 0 ? (
                    <tr>
                      <td
                        colSpan="8"
                        className="text-center py-4 text-slate-500"
                      >
                        No records found.
                      </td>
                    </tr>
                  ) : (
                    filteredVisitors.map((v) => (
                      <tr
                        key={v._id}
                        className="border-t last:border-b hover:bg-slate-50 transition"
                      >
                        <td className="px-4 py-3 font-medium text-slate-800">
                          {v.name}
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${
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
                        <td className="px-4 py-3 text-slate-700">
                          {v.contactNumber}
                        </td>
                        <td className="px-4 py-3 text-slate-700">
                          {v.wing} - {v.flatNumber}
                        </td>
                        <td className="px-4 py-3 text-slate-700">{v.gate}</td>
                        <td className="px-4 py-3 text-slate-700">
                          {new Date(v.checkInTime).toLocaleString()}
                        </td>
                        <td
                          className={`px-4 py-3 font-semibold capitalize ${
                            v.status === "approved"
                              ? "text-emerald-600"
                              : v.status === "rejected"
                              ? "text-rose-600"
                              : "text-amber-600"
                          }`}
                        >
                          {v.status}
                        </td>
                        <td className="px-4 py-3">
                          {v.status === "pending" && (
                            <div className="flex gap-2">
                              <button
                                onClick={() => dispatch(approveVisitor(v._id))}
                                className="px-3 py-1 text-xs text-white bg-emerald-600 hover:bg-emerald-700 rounded-md"
                              >
                                Approve
                              </button>
                              <button
                                onClick={() => dispatch(rejectVisitor(v._id))}
                                className="px-3 py-1 text-xs text-white bg-rose-600 hover:bg-rose-700 rounded-md"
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
    </ResidentLayout>
  );
};

export default VisitorLog;
