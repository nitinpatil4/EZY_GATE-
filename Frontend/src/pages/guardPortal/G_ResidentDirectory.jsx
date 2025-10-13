import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getResidentDirectory } from "../../features/GuardSlice";
import {
  Users,
  Home,
  Phone,
  Shield,
  Search,
  AlertTriangle,
} from "lucide-react";
import GuardSidebar from "./GuardSidebar";

const G_ResidentDirectory = () => {
  const dispatch = useDispatch();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  useEffect(() => {
    dispatch(getResidentDirectory());
  }, [dispatch]);

  const { residents, loading, error } = useSelector((state) => state.guard);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 flex">
      <GuardSidebar
        sidebarCollapsed={sidebarCollapsed}
        setSidebarCollapsed={setSidebarCollapsed}
      />
      <div className="flex-1 overflow-auto">
        <div className="w-full max-w-7xl bg-white shadow-2xl rounded-3xl border border-slate-200 overflow-hidden m-4">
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
            {loading && <p>Loading...</p>}
            {error && <p>{error}</p>}
            {residents.map((r) => (
              <div
                key={r._id}
                className="p-6 bg-gradient-to-br from-white to-slate-50 rounded-2xl border border-slate-200 shadow-md hover:shadow-lg transition"
              >
                {/* Resident Name */}
                <h3 className="text-xl font-semibold text-slate-800 flex items-center gap-2">
                  <Users size={20} className="text-slate-600" />{" "}
                  {r.resident?.name || "Unknown"}
                </h3>

                {/* Flat & Wing */}
                <p className="text-slate-600 flex items-center gap-2 mt-2">
                  <Home size={18} className="text-emerald-600" /> Flat{" "}
                  {r.flatNumber}, Wing {r.wing}
                </p>

                {/* Phone (only if you populate it later) */}
                {r.resident?.phone && (
                  <p className="text-slate-600 flex items-center gap-2 mt-1">
                    <Phone size={18} className="text-teal-600" />{" "}
                    {r.resident.phone}
                  </p>
                )}

                {/* Family Members */}
                <p className="text-sm text-slate-500 mt-2">
                  Family Members:{" "}
                  <span className="font-medium">{r.familyMembers}</span>
                </p>

                {/* Emergency Contact Example */}
                {r.isEmergencyContact && (
                  <div className="mt-3 flex items-center gap-2 text-red-600 text-sm font-semibold">
                    <AlertTriangle size={18} /> Emergency Contact
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default G_ResidentDirectory;
