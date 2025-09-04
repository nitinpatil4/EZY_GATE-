// import React from "react";

// const VisitorVerificationDashboard = () => {
//   return (
//     <div>
//       <h1>Visitor Verification Dashboard</h1>
//       <p>Manage and verify visitor entries/exit here.</p>
//     </div>
//   );
// };

// export default VisitorVerificationDashboard;


import React from "react";
import { UserCheck, UserX, Clock, Search, QrCode, UserPlus } from "lucide-react";

const VisitorVerificationDashboard = () => {
  const pendingVisitors = [
    {
      id: 1,
      name: "Rohit Verma",
      purpose: "Delivery",
      flat: "A-102",
      time: "2025-08-16 10:15 AM",
    },
    {
      id: 2,
      name: "Priya Nair",
      purpose: "Guest",
      flat: "B-205",
      time: "2025-08-16 10:05 AM",
    },
  ];

  const recentVisitors = [
    {
      id: 1,
      name: "Karan Singh",
      purpose: "Maintenance",
      flat: "C-301",
      time: "2025-08-15 5:40 PM",
      status: "Approved",
    },
    {
      id: 2,
      name: "Deepak Kumar",
      purpose: "Courier",
      flat: "D-204",
      time: "2025-08-15 4:20 PM",
      status: "Denied",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-6 flex justify-center">
      <div className="w-full max-w-7xl bg-white shadow-lg rounded-2xl border border-gray-200 overflow-hidden">
        {/* Header */}
        <div className="px-8 py-6 border-b border-gray-200 bg-gray-50">
          <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
            Visitor Verification Dashboard
          </h1>
          <p className="text-gray-600 mt-1">
            Guards can manage and verify all visitor entries and exits here.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-8">
          {/* Pending Verification */}
          <div className="lg:col-span-2">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              Pending Verification
            </h2>
            {pendingVisitors.length > 0 ? (
              <div className="space-y-4">
                {pendingVisitors.map((visitor) => (
                  <div
                    key={visitor.id}
                    className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition"
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="text-lg font-bold text-gray-800">
                          {visitor.name}
                        </h3>
                        <p className="text-sm text-gray-600">
                          Purpose: {visitor.purpose}
                        </p>
                        <p className="text-sm text-gray-600">
                          Visiting Flat: {visitor.flat}
                        </p>
                        <p className="text-sm text-gray-500">
                          ⏱ {visitor.time}
                        </p>
                      </div>
                      <div className="flex gap-3">
                        <button className="px-4 py-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm flex items-center gap-2">
                          <UserCheck size={16} /> Approve
                        </button>
                        <button className="px-4 py-2 rounded-lg bg-rose-600 text-white hover:bg-rose-700 shadow-sm flex items-center gap-2">
                          <UserX size={16} /> Deny
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500">No pending visitors at the moment.</p>
            )}
          </div>

          {/* Quick Actions */}
          <div>
            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              Quick Actions
            </h2>
            <div className="space-y-4">
              <button className="w-full px-4 py-3 rounded-lg bg-blue-600 text-white hover:bg-blue-700 shadow-sm flex items-center justify-center gap-2">
                <QrCode size={18} /> Scan QR Code
              </button>
              <button className="w-full px-4 py-3 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm flex items-center justify-center gap-2">
                <UserPlus size={18} /> Manual Entry
              </button>
            </div>
          </div>
        </div>

        {/* Recent Visitors Log */}
        <div className="px-8 pb-8">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            Recent Visitors Log
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full border border-gray-200 rounded-lg text-left">
              <thead className="bg-gray-100 text-gray-700 text-sm">
                <tr>
                  <th className="px-4 py-2">Name</th>
                  <th className="px-4 py-2">Purpose</th>
                  <th className="px-4 py-2">Flat</th>
                  <th className="px-4 py-2">Time</th>
                  <th className="px-4 py-2">Status</th>
                </tr>
              </thead>
              <tbody className="text-gray-600 text-sm divide-y divide-gray-200">
                {recentVisitors.map((visitor) => (
                  <tr key={visitor.id}>
                    <td className="px-4 py-2">{visitor.name}</td>
                    <td className="px-4 py-2">{visitor.purpose}</td>
                    <td className="px-4 py-2">{visitor.flat}</td>
                    <td className="px-4 py-2">{visitor.time}</td>
                    <td
                      className={`px-4 py-2 font-medium ${
                        visitor.status === "Approved"
                          ? "text-emerald-600"
                          : "text-rose-600"
                      }`}
                    >
                      {visitor.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VisitorVerificationDashboard;

