// import React from "react";

// const PollsSurveys = () => {
//   return (
//     <div className="min-h-screen bg-gray-100">
//       <div className="p-4">
//         <h1 className="text-2xl font-bold text-gray-800">Polls & Surveys</h1>
//         <div className="mt-4 p-4 bg-white rounded-lg shadow-md">
//           <p className="text-gray-600">
//             Placeholder for Polls & Surveys content.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default PollsSurveys;



// import React from "react";

// const PollsSurveys = () => {
//   return (
//     <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-8">
//       <div className="w-full max-w-6xl bg-white rounded-xl shadow-md p-6 md:p-8">
//         {/* Title */}
//         <h1 className="text-3xl font-bold text-gray-800">Polls & Surveys</h1>
//         <p className="text-gray-600 mt-2">
//           Manage community polls, track survey participation, and analyze
//           responses.
//         </p>

//         {/* Summary Cards */}
//         <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//           <div className="p-4 bg-blue-50 rounded-lg shadow-sm">
//             <p className="text-sm text-gray-600">Total Polls</p>
//             <h2 className="text-2xl font-bold text-gray-800 mt-2">15</h2>
//           </div>
//           <div className="p-4 bg-green-50 rounded-lg shadow-sm">
//             <p className="text-sm text-gray-600">Active Surveys</p>
//             <h2 className="text-2xl font-bold text-gray-800 mt-2">4</h2>
//           </div>
//           <div className="p-4 bg-yellow-50 rounded-lg shadow-sm">
//             <p className="text-sm text-gray-600">Total Responses</p>
//             <h2 className="text-2xl font-bold text-gray-800 mt-2">320</h2>
//           </div>
//           <div className="p-4 bg-purple-50 rounded-lg shadow-sm">
//             <p className="text-sm text-gray-600">Participation Rate</p>
//             <h2 className="text-2xl font-bold text-gray-800 mt-2">82%</h2>
//           </div>
//         </div>

//         {/* Active Surveys */}
//         <div className="mt-10">
//           <h2 className="text-xl font-semibold text-gray-800">Active Surveys</h2>
//           <p className="text-gray-600 text-sm mt-1">
//             Ongoing surveys and their response stats.
//           </p>
//           <div className="mt-4 overflow-x-auto">
//             <table className="w-full border border-gray-200 rounded-lg text-left">
//               <thead className="bg-gray-100 text-gray-700 text-sm">
//                 <tr>
//                   <th className="px-4 py-2">Survey Title</th>
//                   <th className="px-4 py-2">Start Date</th>
//                   <th className="px-4 py-2">End Date</th>
//                   <th className="px-4 py-2">Responses</th>
//                   <th className="px-4 py-2">Status</th>
//                 </tr>
//               </thead>
//               <tbody className="text-gray-600 text-sm divide-y divide-gray-200">
//                 <tr>
//                   <td className="px-4 py-2">Annual Maintenance Feedback</td>
//                   <td className="px-4 py-2">2025-08-01</td>
//                   <td className="px-4 py-2">2025-08-20</td>
//                   <td className="px-4 py-2">120</td>
//                   <td className="px-4 py-2 text-green-600 font-medium">Active</td>
//                 </tr>
//                 <tr>
//                   <td className="px-4 py-2">Community Event Ideas</td>
//                   <td className="px-4 py-2">2025-08-05</td>
//                   <td className="px-4 py-2">2025-08-25</td>
//                   <td className="px-4 py-2">75</td>
//                   <td className="px-4 py-2 text-green-600 font-medium">Active</td>
//                 </tr>
//                 <tr>
//                   <td className="px-4 py-2">Gym Equipment Upgrade</td>
//                   <td className="px-4 py-2">2025-08-10</td>
//                   <td className="px-4 py-2">2025-08-30</td>
//                   <td className="px-4 py-2">55</td>
//                   <td className="px-4 py-2 text-yellow-600 font-medium">Pending</td>
//                 </tr>
//               </tbody>
//             </table>
//           </div>
//         </div>

//         {/* Recent Polls */}
//         <div className="mt-10">
//           <h2 className="text-xl font-semibold text-gray-800">Recent Polls</h2>
//           <ul className="mt-4 space-y-3">
//             <li className="p-4 bg-gray-50 rounded-lg border">
//               <h3 className="font-medium text-gray-800">
//                 Should we organize a cultural fest this year?
//               </h3>
//               <p className="text-sm text-gray-600 mt-1">Votes: 200 | Yes: 70% | No: 30%</p>
//             </li>
//             <li className="p-4 bg-gray-50 rounded-lg border">
//               <h3 className="font-medium text-gray-800">
//                 Do you support installing more CCTV cameras?
//               </h3>
//               <p className="text-sm text-gray-600 mt-1">Votes: 150 | Yes: 85% | No: 15%</p>
//             </li>
//             <li className="p-4 bg-gray-50 rounded-lg border">
//               <h3 className="font-medium text-gray-800">
//                 Should we start weekend yoga sessions?
//               </h3>
//               <p className="text-sm text-gray-600 mt-1">Votes: 180 | Yes: 60% | No: 40%</p>
//             </li>
//           </ul>
//         </div>

//         {/* Action Buttons */}
//         <div className="mt-8 flex justify-end gap-3">
//           <button className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50">
//             Create Poll
//           </button>
//           <button className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 shadow-sm">
//             Launch Survey
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default PollsSurveys;


import React from "react";

const PollsSurveys = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-6xl bg-white rounded-xl shadow-md p-6 md:p-8">
        {/* Title */}
        <h1 className="text-3xl font-bold text-gray-800">Polls & Surveys</h1>
        <p className="text-gray-600 mt-2">
          Manage community polls, track survey participation, and analyze
          responses.
        </p>

        {/* Summary Cards */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-4 bg-blue-50 rounded-lg shadow-sm">
            <p className="text-sm text-gray-600">Total Polls</p>
            <h2 className="text-2xl font-bold text-gray-800 mt-2">15</h2>
          </div>
          <div className="p-4 bg-green-50 rounded-lg shadow-sm">
            <p className="text-sm text-gray-600">Active Surveys</p>
            <h2 className="text-2xl font-bold text-gray-800 mt-2">4</h2>
          </div>
          <div className="p-4 bg-yellow-50 rounded-lg shadow-sm">
            <p className="text-sm text-gray-600">Total Responses</p>
            <h2 className="text-2xl font-bold text-gray-800 mt-2">320</h2>
          </div>
          <div className="p-4 bg-purple-50 rounded-lg shadow-sm">
            <p className="text-sm text-gray-600">Participation Rate</p>
            <h2 className="text-2xl font-bold text-gray-800 mt-2">82%</h2>
          </div>
        </div>

        {/* Active Surveys */}
        <div className="mt-10">
          <h2 className="text-xl font-semibold text-gray-800">Active Surveys</h2>
          <p className="text-gray-600 text-sm mt-1">
            Ongoing surveys and their response stats.
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full border border-gray-200 rounded-lg text-left">
              <thead className="bg-gray-100 text-gray-700 text-sm">
                <tr>
                  <th className="px-4 py-2">Survey Title</th>
                  <th className="px-4 py-2">Start Date</th>
                  <th className="px-4 py-2">End Date</th>
                  <th className="px-4 py-2">Responses</th>
                  <th className="px-4 py-2">Status</th>
                </tr>
              </thead>
              <tbody className="text-gray-600 text-sm divide-y divide-gray-200">
                <tr>
                  <td className="px-4 py-2">Annual Maintenance Feedback</td>
                  <td className="px-4 py-2">2025-08-01</td>
                  <td className="px-4 py-2">2025-08-20</td>
                  <td className="px-4 py-2">120</td>
                  <td className="px-4 py-2 text-green-600 font-medium">Active</td>
                </tr>
                <tr>
                  <td className="px-4 py-2">Community Event Ideas</td>
                  <td className="px-4 py-2">2025-08-05</td>
                  <td className="px-4 py-2">2025-08-25</td>
                  <td className="px-4 py-2">75</td>
                  <td className="px-4 py-2 text-green-600 font-medium">Active</td>
                </tr>
                <tr>
                  <td className="px-4 py-2">Gym Equipment Upgrade</td>
                  <td className="px-4 py-2">2025-08-10</td>
                  <td className="px-4 py-2">2025-08-30</td>
                  <td className="px-4 py-2">55</td>
                  <td className="px-4 py-2 text-yellow-600 font-medium">Pending</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Enhanced Recent Polls */}
        <div className="mt-10">
          <h2 className="text-xl font-semibold text-gray-800">Recent Polls</h2>
          <div className="mt-4 space-y-5">
            {/* Poll 1 */}
            <div className="p-5 bg-gray-50 rounded-lg border shadow-sm">
              <h3 className="font-medium text-gray-800">
                Should we organize a cultural fest this year?
              </h3>
              <p className="text-sm text-gray-500 mt-1">200 votes</p>
              {/* Progress Bars */}
              <div className="mt-3">
                <div className="flex justify-between text-sm mb-1">
                  <span>Yes</span>
                  <span>70%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div className="bg-green-500 h-3 rounded-full" style={{ width: "70%" }}></div>
                </div>
              </div>
              <div className="mt-3">
                <div className="flex justify-between text-sm mb-1">
                  <span>No</span>
                  <span>30%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div className="bg-red-500 h-3 rounded-full" style={{ width: "30%" }}></div>
                </div>
              </div>
            </div>

            {/* Poll 2 */}
            <div className="p-5 bg-gray-50 rounded-lg border shadow-sm">
              <h3 className="font-medium text-gray-800">
                Do you support installing more CCTV cameras?
              </h3>
              <p className="text-sm text-gray-500 mt-1">150 votes</p>
              <div className="mt-3">
                <div className="flex justify-between text-sm mb-1">
                  <span>Yes</span>
                  <span>85%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div className="bg-green-500 h-3 rounded-full" style={{ width: "85%" }}></div>
                </div>
              </div>
              <div className="mt-3">
                <div className="flex justify-between text-sm mb-1">
                  <span>No</span>
                  <span>15%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div className="bg-red-500 h-3 rounded-full" style={{ width: "15%" }}></div>
                </div>
              </div>
            </div>

            {/* Poll 3 */}
            <div className="p-5 bg-gray-50 rounded-lg border shadow-sm">
              <h3 className="font-medium text-gray-800">
                Should we start weekend yoga sessions?
              </h3>
              <p className="text-sm text-gray-500 mt-1">180 votes</p>
              <div className="mt-3">
                <div className="flex justify-between text-sm mb-1">
                  <span>Yes</span>
                  <span>60%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div className="bg-green-500 h-3 rounded-full" style={{ width: "60%" }}></div>
                </div>
              </div>
              <div className="mt-3">
                <div className="flex justify-between text-sm mb-1">
                  <span>No</span>
                  <span>40%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div className="bg-red-500 h-3 rounded-full" style={{ width: "40%" }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-10 flex justify-end gap-3">
          <button className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50">
            Create Poll
          </button>
          <button className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 shadow-sm">
            Launch Survey
          </button>
        </div>
      </div>
    </div>
  );
};

export default PollsSurveys;

