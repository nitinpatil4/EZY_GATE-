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
      <div className="min-h-screen bg-gray-50 flex">
        <div className="flex-1 overflow-auto">
          <div className="max-w-7xl mx-auto p-4 md:p-6">
            {/* Modern Header */}
            <div className="bg-white rounded-2xl shadow-sm mb-6 overflow-hidden">
              <div className="bg-gradient-to-r from-gray-800 to-gray-900 p-8">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-3 bg-white/10 rounded-xl">
                        <Shield className="text-white" size={28} />
                      </div>
                      <h1 className="text-3xl md:text-4xl font-bold text-white">
                        Resident Directory
                      </h1>
                    </div>
                    <p className="text-gray-300 text-sm md:text-base">
                      Quick access to resident information and verification
                    </p>
                  </div>
                  <div className="hidden md:block">
                    <div className="bg-white/10 rounded-2xl p-4 text-center">
                      <div className="text-3xl font-bold text-white">
                        {filteredResidents.length}
                      </div>
                      <div className="text-gray-300 text-sm">Residents</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Search and Filter Bar */}
              <div className="p-6 border-t border-gray-100">
                <div className="flex flex-col md:flex-row gap-4">
                  {/* Search Input */}
                  <div className="flex-1 relative">
                    <Search
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
                      size={20}
                    />
                    <input
                      type="text"
                      placeholder="Search by name or flat number..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition text-gray-700"
                    />
                  </div>

                  {/* Wing Filter */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => setFilterWing("all")}
                      className={`px-4 py-3 rounded-xl font-medium transition ${
                        filterWing === "all"
                          ? "bg-blue-600 text-white shadow-md"
                          : "bg-gray-100 text-gray-600 hover:bg-gray-200"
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
                            ? "bg-blue-600 text-white shadow-md"
                            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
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
                  <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
                  <p className="text-gray-600 font-medium">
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
                    className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden group border border-gray-200"
                  >
                    {/* Card Header */}
                    <div className="bg-gray-50 p-4 relative border-b border-gray-200">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                            <Users className="text-blue-600" size={24} />
                          </div>
                          <div>
                            <h3 className="text-lg font-bold text-gray-800">
                              {r.resident?.name || "Unknown Resident"}
                            </h3>
                            <div className="flex items-center gap-1 text-gray-500 text-sm">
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
                        <div className="px-3 py-1 bg-blue-100 rounded-full">
                          <span className="text-blue-700 text-sm font-semibold">
                            Wing {r.wing}
                          </span>
                        </div>
                        <div className="px-3 py-1 bg-green-100 rounded-full">
                          <span className="text-green-700 text-xs font-medium">
                            {r.familyMembers} Members
                          </span>
                        </div>
                      </div>

                      {/* Contact Info */}
                      {r.resident?.phone && (
                        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                            <Phone className="text-blue-600" size={18} />
                          </div>
                          <div>
                            <p className="text-xs text-gray-500 font-medium">
                              Contact Number
                            </p>
                            <p className="text-sm font-semibold text-gray-700">
                              {r.resident.phone}
                            </p>
                          </div>
                        </div>
                      )}

                      {/* Flat Details */}
                      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                        <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center border border-gray-200">
                          <Home className="text-blue-600" size={18} />
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 font-medium">
                            Residence
                          </p>
                          <p className="text-sm font-semibold text-gray-700">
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
