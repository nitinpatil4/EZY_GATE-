// // import React from "react";

// // const GuardsDirectory = () => {
// //   return (
// //     <div className="min-h-screen bg-gray-100">
// //       <div className="p-4">
// //         <h1 className="text-2xl font-bold text-gray-800">Guards Directory</h1>
// //         <div className="mt-4 p-4 bg-white rounded-lg shadow-md">
// //           <p className="text-gray-600">
// //             Placeholder for Guards Directory content.
// //           </p>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default GuardsDirectory;




// import React from "react";

// const GuardsDirectory = () => {
//   const guards = [
//     {
//       id: 1,
//       name: "Ramesh Kumar",
//       shift: "Day",
//       contact: "+91 98765 43210",
//       status: "On Duty",
//     },
//     {
//       id: 2,
//       name: "Suresh Yadav",
//       shift: "Night",
//       contact: "+91 99876 54321",
//       status: "On Duty",
//     },
//     {
//       id: 3,
//       name: "Amit Sharma",
//       shift: "Day",
//       contact: "+91 91234 56789",
//       status: "Off Duty",
//     },
//   ];

//   return (
//     <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-8">
//       <div className="w-full max-w-5xl bg-white rounded-xl shadow-md p-6 md:p-8">
//         {/* Title */}
//         <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
//           Guards Directory
//         </h1>

//         {/* Guard Table */}
//         <div className="mt-6 overflow-x-auto">
//           <table className="w-full border border-gray-200 rounded-lg text-left">
//             <thead className="bg-gray-100 text-gray-700 text-sm">
//               <tr>
//                 <th className="px-4 py-2">Name</th>
//                 <th className="px-4 py-2">Shift</th>
//                 <th className="px-4 py-2">Contact</th>
//                 <th className="px-4 py-2">Status</th>
//               </tr>
//             </thead>
//             <tbody className="text-gray-600 text-sm divide-y divide-gray-200">
//               {guards.map((guard) => (
//                 <tr key={guard.id}>
//                   <td className="px-4 py-2 font-medium text-gray-800">
//                     {guard.name}
//                   </td>
//                   <td className="px-4 py-2">{guard.shift}</td>
//                   <td className="px-4 py-2">{guard.contact}</td>
//                   <td className="px-4 py-2">
//                     <span
//                       className={`px-2 py-1 text-xs font-semibold rounded-full ${
//                         guard.status === "On Duty"
//                           ? "bg-green-100 text-green-700"
//                           : "bg-red-100 text-red-700"
//                       }`}
//                     >
//                       {guard.status}
//                     </span>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>

//         {/* Quick Action Cards */}
//         <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//           {guards.map((guard) => (
//             <div
//               key={guard.id}
//               className="p-4 bg-gray-50 rounded-lg shadow-sm border border-gray-200"
//             >
//               <h2 className="text-lg font-semibold text-gray-800">
//                 {guard.name}
//               </h2>
//               <p className="text-sm text-gray-600">Shift: {guard.shift}</p>
//               <p className="text-sm text-gray-600">Contact: {guard.contact}</p>
//               <p className="mt-2">
//                 <span
//                   className={`px-2 py-1 text-xs font-semibold rounded-full ${
//                     guard.status === "On Duty"
//                       ? "bg-green-100 text-green-700"
//                       : "bg-red-100 text-red-700"
//                   }`}
//                 >
//                   {guard.status}
//                 </span>
//               </p>
//             </div>
//           ))}
//         </div>

//         {/* Action Buttons */}
//         <div className="mt-6 flex justify-end gap-3">
//           <button className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50">
//             Export List
//           </button>
//           <button className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 shadow-sm">
//             Add Guard
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default GuardsDirectory;





import React, { useState } from "react";

const GuardsDirectory = () => {
  const [search, setSearch] = useState("");
  const guards = [
    {
      id: 1,
      name: "Ramesh Kumar",
      age: 42,
      shift: "Day",
      contact: "+91 98765 43210",
      status: "On Duty",
      address: "Building A, Block 2",
      experience: "6 years",
    },
    {
      id: 2,
      name: "Suresh Yadav",
      age: 38,
      shift: "Night",
      contact: "+91 99876 54321",
      status: "On Duty",
      address: "Building B, Gate 1",
      experience: "4 years",
    },
    {
      id: 3,
      name: "Amit Sharma",
      age: 45,
      shift: "Day",
      contact: "+91 91234 56789",
      status: "Off Duty",
      address: "Building C, Main Gate",
      experience: "8 years",
    },
    {
      id: 4,
      name: "Rajesh Verma",
      age: 40,
      shift: "Night",
      contact: "+91 92345 67891",
      status: "On Duty",
      address: "Tower D, Parking Area",
      experience: "5 years",
    },
  ];

  const filteredGuards = guards.filter((g) =>
    g.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-8">
      <div className="max-w-7xl mx-auto bg-white rounded-xl shadow-md p-6 md:p-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <h1 className="text-3xl font-bold text-gray-800">Guards Directory</h1>
          <div className="flex gap-3">
            <input
              type="text"
              placeholder="Search guard..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="rounded-lg border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 shadow-sm">
              Add Guard
            </button>
          </div>
        </div>

        {/* Table View */}
        <div className="mt-8 overflow-x-auto">
          <table className="w-full border border-gray-200 rounded-lg text-left">
            <thead className="bg-gray-100 text-gray-700 text-sm">
              <tr>
                <th className="px-4 py-2">Name</th>
                <th className="px-4 py-2">Age</th>
                <th className="px-4 py-2">Shift</th>
                <th className="px-4 py-2">Contact</th>
                <th className="px-4 py-2">Experience</th>
                <th className="px-4 py-2">Status</th>
                <th className="px-4 py-2">Address</th>
              </tr>
            </thead>
            <tbody className="text-gray-600 text-sm divide-y divide-gray-200">
              {filteredGuards.map((guard) => (
                <tr key={guard.id} className="hover:bg-gray-50">
                  <td className="px-4 py-2 font-medium text-gray-800">
                    {guard.name}
                  </td>
                  <td className="px-4 py-2">{guard.age}</td>
                  <td className="px-4 py-2">{guard.shift}</td>
                  <td className="px-4 py-2">{guard.contact}</td>
                  <td className="px-4 py-2">{guard.experience}</td>
                  <td className="px-4 py-2">
                    <span
                      className={`px-2 py-1 text-xs font-semibold rounded-full ${
                        guard.status === "On Duty"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {guard.status}
                    </span>
                  </td>
                  <td className="px-4 py-2">{guard.address}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Profile Cards */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGuards.map((guard) => (
            <div
              key={guard.id}
              className="p-5 bg-gray-50 rounded-lg shadow-sm border border-gray-200"
            >
              <h2 className="text-lg font-semibold text-gray-800">
                {guard.name}
              </h2>
              <p className="text-sm text-gray-600">Age: {guard.age}</p>
              <p className="text-sm text-gray-600">Shift: {guard.shift}</p>
              <p className="text-sm text-gray-600">Contact: {guard.contact}</p>
              <p className="text-sm text-gray-600">
                Experience: {guard.experience}
              </p>
              <p className="text-sm text-gray-600">Address: {guard.address}</p>
              <p className="mt-2">
                <span
                  className={`px-2 py-1 text-xs font-semibold rounded-full ${
                    guard.status === "On Duty"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {guard.status}
                </span>
              </p>
              <div className="mt-4 flex gap-2">
                <button className="px-3 py-1 text-xs rounded-md bg-blue-600 text-white hover:bg-blue-700">
                  View Profile
                </button>
                <button className="px-3 py-1 text-xs rounded-md border border-gray-300 text-gray-700 hover:bg-gray-100">
                  Edit
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Actions */}
        <div className="mt-10 flex justify-end gap-3">
          <button className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50">
            Export Directory
          </button>
          <button className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 shadow-sm">
            Add New Guard
          </button>
        </div>
      </div>
    </div>
  );
};

export default GuardsDirectory;
