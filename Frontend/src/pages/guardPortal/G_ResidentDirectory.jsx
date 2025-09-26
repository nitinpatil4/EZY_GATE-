// import React from "react";

// const G_ResidentDirectory = () => {
//   return (
//     <div>
//       <h1>Resident Directory</h1>
//       <p>View and manage resident information here.</p>
//     </div>
//   );
// };

// export default G_ResidentDirectory;

import React from "react";
import {
  Users,
  Home,
  Phone,
  Shield,
  Search,
  AlertTriangle,
} from "lucide-react";

const G_ResidentDirectory = () => {
  const residents = [
    {
      id: 1,
      name: "Rajesh Sharma",
      flat: "A-101",
      contact: "9876543210",
      type: "Owner",
      status: "Active",
      emergency: true,
    },
    {
      id: 2,
      name: "Sneha Kapoor",
      flat: "B-202",
      contact: "9865321470",
      type: "Tenant",
      status: "Active",
      emergency: false,
    },
    {
      id: 3,
      name: "Arjun Mehta",
      flat: "C-305",
      contact: "9123456780",
      type: "Owner",
      status: "Inactive",
      emergency: false,
    },
    {
      id: 4,
      name: "Meera Joshi",
      flat: "D-404",
      contact: "9988776655",
      type: "Tenant",
      status: "Active",
      emergency: true,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 py-10 px-6 flex justify-center">
      <div className="w-full max-w-7xl bg-white shadow-2xl rounded-3xl border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-700 via-slate-800 to-slate-900 text-white p-10">
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            <Shield size={32} /> Resident Directory (Guard Access)
          </h1>
          <p className="text-slate-300 mt-2">
            Guards can view and verify resident information quickly.
          </p>
        </div>

        {/* Search Bar */}
        <div className="px-8 mt-6">
          <div className="flex items-center bg-slate-100 rounded-xl px-4 py-3 shadow-sm border border-slate-200">
            <Search className="text-slate-500 mr-3" size={20} />
            <input
              type="text"
              placeholder="Search resident by name or flat number..."
              className="bg-transparent outline-none w-full text-slate-700"
            />
          </div>
        </div>

        {/* Resident Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-8">
          {residents.map((r) => (
            <div
              key={r.id}
              className="p-6 bg-gradient-to-br from-white to-slate-50 rounded-2xl border border-slate-200 shadow-md hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold text-slate-800 flex items-center gap-2">
                <Users size={20} className="text-slate-600" /> {r.name}
              </h3>
              <p className="text-slate-600 flex items-center gap-2 mt-2">
                <Home size={18} className="text-emerald-600" /> Flat {r.flat}
              </p>
              <p className="text-slate-600 flex items-center gap-2 mt-1">
                <Phone size={18} className="text-teal-600" /> {r.contact}
              </p>
              <p className="text-sm text-slate-500 mt-2">
                Type: <span className="font-medium">{r.type}</span>
              </p>
              <p
                className={`mt-1 text-sm font-medium ${
                  r.status === "Active" ? "text-emerald-600" : "text-rose-600"
                }`}
              >
                Status: {r.status}
              </p>

              {r.emergency && (
                <div className="mt-3 flex items-center gap-2 text-red-600 text-sm font-semibold">
                  <AlertTriangle size={18} /> Emergency Contact
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default G_ResidentDirectory;
