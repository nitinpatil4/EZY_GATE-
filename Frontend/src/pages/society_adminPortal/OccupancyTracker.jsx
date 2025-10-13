// import React from "react";

// const OccupancyTracker = () => {
//   return (
//     <div className="min-h-screen bg-gray-100">
//       <div className="p-4">
//         <h1 className="text-2xl font-bold text-gray-800">Occupancy Tracker</h1>
//         <div className="mt-4 p-4 bg-white rounded-lg shadow-md">
//           <p className="text-gray-600">
//             Placeholder for Occupancy Tracker content.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default OccupancyTracker;

// import React from "react";

// const OccupancyTracker = () => {
//   return (
//     <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-8">
//       <div className="w-full max-w-6xl bg-white rounded-xl shadow-md p-6 md:p-8">
//         {/* Title */}
//         <h1 className="text-3xl font-bold text-gray-800">Occupancy Tracker</h1>
//         <p className="text-gray-600 mt-2">
//           Track current occupancy, available units, and residents’ details.
//         </p>

//         {/* Summary Cards */}
//         <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//           <div className="p-4 bg-blue-50 rounded-lg shadow-sm">
//             <p className="text-sm text-gray-600">Total Units</p>
//             <h2 className="text-2xl font-bold text-gray-800 mt-2">120</h2>
//           </div>
//           <div className="p-4 bg-green-50 rounded-lg shadow-sm">
//             <p className="text-sm text-gray-600">Occupied Units</p>
//             <h2 className="text-2xl font-bold text-gray-800 mt-2">95</h2>
//           </div>
//           <div className="p-4 bg-yellow-50 rounded-lg shadow-sm">
//             <p className="text-sm text-gray-600">Vacant Units</p>
//             <h2 className="text-2xl font-bold text-gray-800 mt-2">25</h2>
//           </div>
//           <div className="p-4 bg-purple-50 rounded-lg shadow-sm">
//             <p className="text-sm text-gray-600">Occupancy Rate</p>
//             <h2 className="text-2xl font-bold text-gray-800 mt-2">79%</h2>
//           </div>
//         </div>

//         {/* Occupancy Trends */}
//         <div className="mt-10">
//           <h2 className="text-xl font-semibold text-gray-800">Occupancy Trends</h2>
//           <p className="text-gray-600 text-sm mt-1">
//             Last 6 months occupancy statistics.
//           </p>
//           <div className="mt-4 h-48 flex items-center justify-center bg-gray-100 rounded-lg text-gray-500">
//             📊 Chart Placeholder (e.g., occupancy trends chart)
//           </div>
//         </div>

//         {/* Current Residents Table */}
//         <div className="mt-10">
//           <h2 className="text-xl font-semibold text-gray-800">Current Residents</h2>
//           <div className="mt-4 overflow-x-auto">
//             <table className="w-full border border-gray-200 rounded-lg text-left">
//               <thead className="bg-gray-100 text-gray-700 text-sm">
//                 <tr>
//                   <th className="px-4 py-2">Unit No.</th>
//                   <th className="px-4 py-2">Resident Name</th>
//                   <th className="px-4 py-2">Move-in Date</th>
//                   <th className="px-4 py-2">Lease End</th>
//                   <th className="px-4 py-2">Status</th>
//                 </tr>
//               </thead>
//               <tbody className="text-gray-600 text-sm divide-y divide-gray-200">
//                 <tr>
//                   <td className="px-4 py-2">A-101</td>
//                   <td className="px-4 py-2">Rahul Sharma</td>
//                   <td className="px-4 py-2">2024-12-01</td>
//                   <td className="px-4 py-2">2025-12-01</td>
//                   <td className="px-4 py-2 text-green-600 font-medium">Active</td>
//                 </tr>
//                 <tr>
//                   <td className="px-4 py-2">B-203</td>
//                   <td className="px-4 py-2">Priya Singh</td>
//                   <td className="px-4 py-2">2025-02-15</td>
//                   <td className="px-4 py-2">2026-02-15</td>
//                   <td className="px-4 py-2 text-green-600 font-medium">Active</td>
//                 </tr>
//                 <tr>
//                   <td className="px-4 py-2">C-310</td>
//                   <td className="px-4 py-2">Vacant</td>
//                   <td className="px-4 py-2">-</td>
//                   <td className="px-4 py-2">-</td>
//                   <td className="px-4 py-2 text-red-600 font-medium">Vacant</td>
//                 </tr>
//               </tbody>
//             </table>
//           </div>
//         </div>

//         {/* Action Buttons */}
//         <div className="mt-8 flex justify-end gap-3">
//           <button className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50">
//             Download Report
//           </button>
//           <button className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 shadow-sm">
//             Add Resident
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default OccupancyTracker;

import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import SocietyAdminSidebar from "./SocietyAdminSidebar";

const data = [
  { month: "Mar", occupancy: 75 },
  { month: "Apr", occupancy: 78 },
  { month: "May", occupancy: 80 },
  { month: "Jun", occupancy: 82 },
  { month: "Jul", occupancy: 77 },
  { month: "Aug", occupancy: 79 },
];

const OccupancyTracker = () => {
  return (
    <div className="flex">
      <SocietyAdminSidebar />
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-8 flex-grow">
        <div className="w-full max-w-6xl bg-white rounded-xl shadow-md p-6 md:p-8">
          {/* Title */}
          <h1 className="text-3xl font-bold text-gray-800">
            Occupancy Tracker
          </h1>
          <p className="text-gray-600 mt-2">
            Track current occupancy, available units, and residents’ details.
          </p>

          {/* Summary Cards */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-4 bg-blue-50 rounded-lg shadow-sm">
              <p className="text-sm text-gray-600">Total Units</p>
              <h2 className="text-2xl font-bold text-gray-800 mt-2">120</h2>
            </div>
            <div className="p-4 bg-green-50 rounded-lg shadow-sm">
              <p className="text-sm text-gray-600">Occupied Units</p>
              <h2 className="text-2xl font-bold text-gray-800 mt-2">95</h2>
            </div>
            <div className="p-4 bg-yellow-50 rounded-lg shadow-sm">
              <p className="text-sm text-gray-600">Vacant Units</p>
              <h2 className="text-2xl font-bold text-gray-800 mt-2">25</h2>
            </div>
            <div className="p-4 bg-purple-50 rounded-lg shadow-sm">
              <p className="text-sm text-gray-600">Occupancy Rate</p>
              <h2 className="text-2xl font-bold text-gray-800 mt-2">79%</h2>
            </div>
          </div>

          {/* Occupancy Trends */}
          <div className="mt-10">
            <h2 className="text-xl font-semibold text-gray-800">
              Occupancy Trends
            </h2>
            <p className="text-gray-600 text-sm mt-1">
              Last 6 months occupancy statistics.
            </p>
            <div className="mt-4 h-64 bg-gray-50 rounded-lg p-4">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="occupancy"
                    stroke="#3b82f6"
                    strokeWidth={3}
                    dot={{ r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Current Residents Table */}
          <div className="mt-10">
            <h2 className="text-xl font-semibold text-gray-800">
              Current Residents
            </h2>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full border border-gray-200 rounded-lg text-left">
                <thead className="bg-gray-100 text-gray-700 text-sm">
                  <tr>
                    <th className="px-4 py-2">Unit No.</th>
                    <th className="px-4 py-2">Resident Name</th>
                    <th className="px-4 py-2">Move-in Date</th>
                    <th className="px-4 py-2">Lease End</th>
                    <th className="px-4 py-2">Status</th>
                  </tr>
                </thead>
                <tbody className="text-gray-600 text-sm divide-y divide-gray-200">
                  <tr>
                    <td className="px-4 py-2">A-101</td>
                    <td className="px-4 py-2">Rahul Sharma</td>
                    <td className="px-4 py-2">2024-12-01</td>
                    <td className="px-4 py-2">2025-12-01</td>
                    <td className="px-4 py-2 text-green-600 font-medium">
                      Active
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2">B-203</td>
                    <td className="px-4 py-2">Priya Singh</td>
                    <td className="px-4 py-2">2025-02-15</td>
                    <td className="px-4 py-2">2026-02-15</td>
                    <td className="px-4 py-2 text-green-600 font-medium">
                      Active
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2">C-310</td>
                    <td className="px-4 py-2">Vacant</td>
                    <td className="px-4 py-2">-</td>
                    <td className="px-4 py-2">-</td>
                    <td className="px-4 py-2 text-red-600 font-medium">
                      Vacant
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-8 flex justify-end gap-3">
            <button className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50">
              Download Report
            </button>
            <button className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 shadow-sm">
              Add Resident
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OccupancyTracker;
