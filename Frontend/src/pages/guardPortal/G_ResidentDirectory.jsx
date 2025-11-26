import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getResidentDirectory } from "../../features/GuardSlice";
import {
  Users,
  Home,
  Phone,
  MapPin,
  AlertTriangle,
  Search,
} from "lucide-react";
import GuardLayout from "../../layout/GuardLayout";

const G_ResidentDirectory = () => {
  const dispatch = useDispatch();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterWing, setFilterWing] = useState("all");

  useEffect(() => {
    dispatch(getResidentDirectory());
  }, [dispatch]);

  const { residents, loading, error } = useSelector((state) => state.guard);

  const filteredResidents = residents.filter((r) => {
    const s = searchTerm.toLowerCase();
    const matchesSearch =
      r.resident?.name?.toLowerCase().includes(s) ||
      r.flatNumber?.toString().includes(s);
    const matchesWing = filterWing === "all" || r.wing === filterWing;
    return matchesSearch && matchesWing;
  });

  const wings = [...new Set(residents.map((r) => r.wing))];

  return (
    <GuardLayout>
      <div className="flex min-h-screen bg-gray-50">
        <div className="flex-1 p-6">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="mb-6 flex justify-between items-start">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
                  <Users className="w-8 h-8 text-blue-600" />
                  Resident Directory
                </h1>
                <p className="text-gray-600 mt-1">
                  View and verify resident information
                </p>
              </div>

              {/* Stats Card */}
              <div className="bg-white rounded-lg shadow p-4 text-center">
                <div className="text-2xl font-bold text-gray-900">
                  {filteredResidents.length}
                </div>
                <p className="text-gray-600 text-sm">Residents Found</p>
              </div>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-lg shadow p-4 mb-6">
              <div className="flex items-center gap-2 mb-4">
                <Search className="w-5 h-5 text-gray-600" />
                <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Search */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search by name or flat number..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                {/* Wing Dropdown */}
                <select
                  value={filterWing}
                  onChange={(e) => setFilterWing(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">All Wings</option>
                  {wings.map((wing) => (
                    <option key={wing} value={wing}>
                      Wing {wing}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Loading */}
            {loading && (
              <div className="flex items-center justify-center min-h-[300px]">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                  <p className="mt-4 text-gray-600 font-medium">Loading...</p>
                </div>
              </div>
            )}

            {/* Error */}
            {error && (
              <div className="bg-red-100 text-red-800 border border-red-200 rounded-lg shadow p-4 text-center font-medium">
                {error}
              </div>
            )}

            {/* Resident Cards */}
            {!loading && !error && (
              <div className="space-y-4">
                {filteredResidents.map((r) => (
                  <div
                    key={r._id}
                    className="bg-white rounded-lg shadow hover:shadow-md transition-shadow p-6"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                      <div className="flex-1">
                        {/* Name */}
                        <h3 className="text-lg font-semibold text-gray-900 mb-1">
                          {r.resident?.name || "Unknown Resident"}
                        </h3>

                        {/* Badges */}
                        <div className="flex flex-wrap items-center gap-2 mb-3">
                          <span className="px-2 py-1 text-xs font-medium rounded border bg-blue-100 text-blue-800 border-blue-200">
                            Wing {r.wing}
                          </span>
                          <span className="px-2 py-1 text-xs font-medium rounded border bg-green-100 text-green-800 border-green-200">
                            {r.familyMembers} Members
                          </span>

                          {r.isEmergencyContact && (
                            <span className="px-2 py-1 text-xs font-medium rounded border bg-red-100 text-red-800 border-red-200 flex items-center gap-1">
                              <AlertTriangle className="w-4 h-4" />
                              Emergency Contact
                            </span>
                          )}
                        </div>

                        {/* Metadata */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-700">
                          {r.resident?.phone && (
                            <div className="flex items-center gap-1">
                              <Phone className="w-4 h-4" />
                              {r.resident.phone}
                            </div>
                          )}

                          <div className="flex items-center gap-1">
                            <Home className="w-4 h-4" />
                            Flat {r.flatNumber}, Wing {r.wing}
                          </div>

                          <div className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            Society Premises
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Empty State */}
            {!loading && !error && filteredResidents.length === 0 && (
              <div className="bg-white rounded-lg shadow p-8 text-center">
                <Search className="w-14 h-14 mx-auto mb-3 text-gray-300" />
                <p className="text-gray-600">
                  No residents match your search or filter criteria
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
