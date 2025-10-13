// import React from "react";

// const FinancialSummary = () => {
//   return (
//     <div className="min-h-screen bg-gray-100">
//       <div className="p-4">
//         <h1 className="text-2xl font-bold text-gray-800">Financial Summary</h1>
//         <div className="mt-4 p-4 bg-white rounded-lg shadow-md">
//           <p className="text-gray-600">
//             Placeholder for Financial Summary content.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default FinancialSummary;

// import React from "react";

// const FinancialSummary = () => {
//   return (
//     <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-8">
//       <div className="w-full max-w-5xl bg-white rounded-xl shadow-md p-6 md:p-8">
//         {/* Title */}
//         <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
//           Financial Summary
//         </h1>

//         {/* Overview Cards */}
//         <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//           <div className="p-4 bg-blue-50 rounded-lg shadow-sm">
//             <p className="text-sm text-gray-600">Total Revenue</p>
//             <h2 className="text-xl font-bold text-gray-800 mt-2">₹12,45,000</h2>
//           </div>

//           <div className="p-4 bg-green-50 rounded-lg shadow-sm">
//             <p className="text-sm text-gray-600">Total Expenses</p>
//             <h2 className="text-xl font-bold text-gray-800 mt-2">₹7,80,000</h2>
//           </div>

//           <div className="p-4 bg-yellow-50 rounded-lg shadow-sm">
//             <p className="text-sm text-gray-600">Pending Payments</p>
//             <h2 className="text-xl font-bold text-gray-800 mt-2">₹1,20,000</h2>
//           </div>

//           <div className="p-4 bg-purple-50 rounded-lg shadow-sm">
//             <p className="text-sm text-gray-600">Net Profit</p>
//             <h2 className="text-xl font-bold text-gray-800 mt-2">₹4,65,000</h2>
//           </div>
//         </div>

//         {/* Recent Transactions */}
//         <div className="mt-8">
//           <h2 className="text-lg font-semibold text-gray-800">
//             Recent Transactions
//           </h2>
//           <div className="mt-4 overflow-x-auto">
//             <table className="w-full border border-gray-200 rounded-lg text-left">
//               <thead className="bg-gray-100 text-gray-700 text-sm">
//                 <tr>
//                   <th className="px-4 py-2">Date</th>
//                   <th className="px-4 py-2">Description</th>
//                   <th className="px-4 py-2">Category</th>
//                   <th className="px-4 py-2 text-right">Amount</th>
//                 </tr>
//               </thead>
//               <tbody className="text-gray-600 text-sm divide-y divide-gray-200">
//                 <tr>
//                   <td className="px-4 py-2">2025-08-10</td>
//                   <td className="px-4 py-2">Website Maintenance</td>
//                   <td className="px-4 py-2">Expenses</td>
//                   <td className="px-4 py-2 text-right text-red-600">-₹15,000</td>
//                 </tr>
//                 <tr>
//                   <td className="px-4 py-2">2025-08-08</td>
//                   <td className="px-4 py-2">Client Payment</td>
//                   <td className="px-4 py-2">Revenue</td>
//                   <td className="px-4 py-2 text-right text-green-600">+₹75,000</td>
//                 </tr>
//                 <tr>
//                   <td className="px-4 py-2">2025-08-05</td>
//                   <td className="px-4 py-2">Office Supplies</td>
//                   <td className="px-4 py-2">Expenses</td>
//                   <td className="px-4 py-2 text-right text-red-600">-₹5,000</td>
//                 </tr>
//               </tbody>
//             </table>
//           </div>
//         </div>

//         {/* Action Buttons */}
//         <div className="mt-6 flex justify-end gap-3">
//           <button className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50">
//             Export Report
//           </button>
//           <button className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 shadow-sm">
//             Add Transaction
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default FinancialSummary;

import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import SocietyAdminSidebar from "./SocietyAdminSidebar";

const FinancialSummary = () => {
  // Sample chart data
  const revenueData = [
    { month: "Jan", revenue: 120000, expenses: 80000 },
    { month: "Feb", revenue: 150000, expenses: 95000 },
    { month: "Mar", revenue: 180000, expenses: 110000 },
    { month: "Apr", revenue: 200000, expenses: 140000 },
    { month: "May", revenue: 170000, expenses: 120000 },
  ];

  const expenseBreakdown = [
    { name: "Salaries", value: 400000 },
    { name: "Operations", value: 150000 },
    { name: "Maintenance", value: 80000 },
    { name: "Supplies", value: 50000 },
  ];

  const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444"];

  return (
    <div className="flex">
      <SocietyAdminSidebar />
      <div className="min-h-screen bg-gray-50 px-6 py-8 flex-grow">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Title */}
          <h1 className="text-3xl font-bold text-gray-800">
            Financial Summary Dashboard
          </h1>

          {/* Overview Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-5 bg-blue-50 rounded-lg shadow">
              <p className="text-sm text-gray-600">Total Revenue</p>
              <h2 className="text-2xl font-bold text-gray-800 mt-2">
                ₹12,45,000
              </h2>
            </div>

            <div className="p-5 bg-green-50 rounded-lg shadow">
              <p className="text-sm text-gray-600">Total Expenses</p>
              <h2 className="text-2xl font-bold text-gray-800 mt-2">
                ₹7,80,000
              </h2>
            </div>

            <div className="p-5 bg-yellow-50 rounded-lg shadow">
              <p className="text-sm text-gray-600">Pending Payments</p>
              <h2 className="text-2xl font-bold text-gray-800 mt-2">
                ₹1,20,000
              </h2>
            </div>

            <div className="p-5 bg-purple-50 rounded-lg shadow">
              <p className="text-sm text-gray-600">Net Profit</p>
              <h2 className="text-2xl font-bold text-gray-800 mt-2">
                ₹4,65,000
              </h2>
            </div>
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Revenue vs Expenses Chart */}
            <div className="col-span-2 bg-white p-6 rounded-lg shadow">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">
                Revenue vs Expenses
              </h2>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={revenueData}>
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="revenue" fill="#3b82f6" />
                  <Bar dataKey="expenses" fill="#ef4444" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Expense Breakdown Pie */}
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">
                Expense Breakdown
              </h2>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={expenseBreakdown}
                    dataKey="value"
                    nameKey="name"
                    outerRadius={100}
                    label
                  >
                    {expenseBreakdown.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Recent Transactions */}
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold text-gray-800">
                Recent Transactions
              </h2>
              <input
                type="text"
                placeholder="Search transactions..."
                className="px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring focus:ring-blue-200"
              />
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border border-gray-200 rounded-lg text-left">
                <thead className="bg-gray-100 text-gray-700 text-sm">
                  <tr>
                    <th className="px-4 py-2">Date</th>
                    <th className="px-4 py-2">Description</th>
                    <th className="px-4 py-2">Category</th>
                    <th className="px-4 py-2 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="text-gray-600 text-sm divide-y divide-gray-200">
                  <tr>
                    <td className="px-4 py-2">2025-08-10</td>
                    <td className="px-4 py-2">Website Maintenance</td>
                    <td className="px-4 py-2">Expenses</td>
                    <td className="px-4 py-2 text-right text-red-600">
                      -₹15,000
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2">2025-08-08</td>
                    <td className="px-4 py-2">Client Payment</td>
                    <td className="px-4 py-2">Revenue</td>
                    <td className="px-4 py-2 text-right text-green-600">
                      +₹75,000
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2">2025-08-05</td>
                    <td className="px-4 py-2">Office Supplies</td>
                    <td className="px-4 py-2">Expenses</td>
                    <td className="px-4 py-2 text-right text-red-600">
                      -₹5,000
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2">2025-08-01</td>
                    <td className="px-4 py-2">Project Income</td>
                    <td className="px-4 py-2">Revenue</td>
                    <td className="px-4 py-2 text-right text-green-600">
                      +₹1,20,000
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3">
            <button className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50">
              Export Report
            </button>
            <button className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 shadow-sm">
              Add Transaction
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FinancialSummary;
