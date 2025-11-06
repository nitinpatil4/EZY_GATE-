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
  MapPin,
  UserCheck,
  Filter,
  SortAsc,
} from "lucide-react";
import Navbar from "../../components/navbar/Navbar";
import GuardLayout from "../../layout/GuardLayout";
const G_ResidentDirectory = () => {
  const dispatch = useDispatch();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterWing, setFilterWing] = useState("all");

  useEffect(() => {
    dispatch(getResidentDirectory());
  }, [dispatch]);

  const { residents, loading, error } = useSelector((state) => state.guard);
  console.log(residents);

  // Filter logic
  const filteredResidents = residents.filter((r) => {
    const matchesSearch =
      r.resident?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.flatNumber?.toString().includes(searchTerm);
    const matchesWing = filterWing === "all" || r.wing === filterWing;
    return matchesSearch && matchesWing;
  });

  // Get unique wings for filter
  const wings = [...new Set(residents.map((r) => r.wing))];

  return (
    <GuardLayout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex">
        <div className="flex-1 overflow-auto">
          <div className="max-w-7xl mx-auto p-4 md:p-6">
            {/* Modern Header */}
            <div className="bg-white rounded-2xl shadow-lg mb-6 overflow-hidden">
              <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 p-8">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                        <Shield className="text-white" size={28} />
                      </div>
                      <h1 className="text-3xl md:text-4xl font-bold text-white">
                        Resident Directory
                      </h1>
                    </div>
                    <p className="text-indigo-100 text-sm md:text-base">
                      Quick access to resident information and verification
                    </p>
                  </div>
                  <div className="hidden md:block">
                    <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 text-center">
                      <div className="text-3xl font-bold text-white">
                        {filteredResidents.length}
                      </div>
                      <div className="text-indigo-100 text-sm">Residents</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Search and Filter Bar */}
              <div className="p-6 border-t border-slate-100">
                <div className="flex flex-col md:flex-row gap-4">
                  {/* Search Input */}
                  <div className="flex-1 relative">
                    <Search
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400"
                      size={20}
                    />
                    <input
                      type="text"
                      placeholder="Search by name or flat number..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition text-slate-700"
                    />
                  </div>

                  {/* Wing Filter */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => setFilterWing("all")}
                      className={`px-4 py-3 rounded-xl font-medium transition ${
                        filterWing === "all"
                          ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      }`}
                    >
                      All Wings
                    </button>
                    {wings.map((wing) => (
                      <button
                        key={wing}
                        onClick={() => setFilterWing(wing)}
                        className={`px-4 py-3 rounded-xl font-medium transition ${
                          filterWing === wing
                            ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200"
                            : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                        }`}
                      >
                        Wing {wing}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Loading State */}
            {loading && (
              <div className="flex items-center justify-center py-20">
                <div className="text-center">
                  <div className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mx-auto mb-4"></div>
                  <p className="text-slate-600 font-medium">
                    Loading residents...
                  </p>
                </div>
              </div>
            )}

            {/* Error State */}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
                <AlertTriangle
                  className="text-red-500 mx-auto mb-3"
                  size={48}
                />
                <p className="text-red-700 font-medium">{error}</p>
              </div>
            )}

            {/* Resident Cards Grid */}
            {!loading && !error && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredResidents.map((r) => (
                  <div
                    key={r._id}
                    className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group border border-slate-100"
                  >
                    {/* Card Header with Gradient */}
                    <div className="bg-gradient-to-r from-indigo-500 to-purple-500 p-4 relative">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                            <Users className="text-white" size={24} />
                          </div>
                          <div>
                            <h3 className="text-lg font-bold text-white">
                              {r.resident?.name || "Unknown Resident"}
                            </h3>
                            <div className="flex items-center gap-1 text-indigo-100 text-sm">
                              <MapPin size={14} />
                              <span>Flat {r.flatNumber}</span>
                            </div>
                          </div>
                        </div>
                        {r.isEmergencyContact && (
                          <div className="absolute top-4 right-4">
                            <div className="bg-red-500 text-white px-2 py-1 rounded-lg text-xs font-semibold flex items-center gap-1">
                              <AlertTriangle size={12} />
                              SOS
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="p-5 space-y-3">
                      {/* Wing Badge */}
                      <div className="flex items-center gap-2">
                        <div className="px-3 py-1 bg-gradient-to-r from-indigo-100 to-purple-100 rounded-full">
                          <span className="text-indigo-700 text-sm font-semibold">
                            Wing {r.wing}
                          </span>
                        </div>
                        <div className="px-3 py-1 bg-emerald-100 rounded-full">
                          <span className="text-emerald-700 text-xs font-medium">
                            {r.familyMembers} Members
                          </span>
                        </div>
                      </div>

                      {/* Contact Info */}
                      {r.resident?.phone && (
                        <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                          <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                            <Phone className="text-indigo-600" size={18} />
                          </div>
                          <div>
                            <p className="text-xs text-slate-500 font-medium">
                              Contact Number
                            </p>
                            <p className="text-sm font-semibold text-slate-700">
                              {r.resident.phone}
                            </p>
                          </div>
                        </div>
                      )}

                      {/* Flat Details */}
                      <div className="flex items-center gap-3 p-3 bg-gradient-to-br from-slate-50 to-indigo-50 rounded-xl">
                        <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm">
                          <Home className="text-indigo-600" size={18} />
                        </div>
                        <div>
                          <p className="text-xs text-slate-500 font-medium">
                            Residence
                          </p>
                          <p className="text-sm font-semibold text-slate-700">
                            Flat {r.flatNumber}, Wing {r.wing}
                          </p>
                        </div>
                      </div>

                      {/* Action Button */}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Empty State */}
            {!loading && !error && filteredResidents.length === 0 && (
              <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
                <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="text-slate-400" size={40} />
                </div>
                <h3 className="text-xl font-bold text-slate-700 mb-2">
                  No Residents Found
                </h3>
                <p className="text-slate-500">
                  Try adjusting your search or filter criteria
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </GuardLayout>
  );
};

export default G_ResidentDirectory;
