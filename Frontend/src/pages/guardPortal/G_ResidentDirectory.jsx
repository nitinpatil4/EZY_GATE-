import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getResidentDirectory } from "../../features/GuardSlice";
import {
  Users,
  Home,
  Phone,
  AlertTriangle,
  Search,
  Filter,
  User,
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
      <div className="min-h-screen bg-gray-50">
        <div className="p-6">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">
                    Resident Directory
                  </h1>
                  <p className="text-gray-600 mt-1">
                    Complete list of residents with contact information
                  </p>
                </div>
              </div>
            </div>

            {/* Stats and Filters Section */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
              {/* Total Residents Card */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">
                      Total Residents
                    </p>
                    <p className="text-3xl font-bold text-blue-600 mt-2">
                      {filteredResidents.length}
                    </p>
                  </div>
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <Users className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
              </div>

              {/* Search */}
              <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search by name or flat number..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Wing Filter */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="relative">
                  <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <select
                    value={filterWing}
                    onChange={(e) => setFilterWing(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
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
            </div>

            {/* Loading */}
            {loading && (
              <div className="flex items-center justify-center min-h-[400px]">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                  <p className="mt-4 text-gray-600 font-medium">
                    Loading residents...
                  </p>
                </div>
              </div>
            )}

            {/* Error */}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl shadow-sm p-6 text-center">
                <AlertTriangle className="w-12 h-12 text-red-500 mx-auto mb-3" />
                <p className="text-red-800 font-medium">{error}</p>
              </div>
            )}

            {/* Resident Table */}
            {!loading && !error && filteredResidents.length > 0 && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                {/* Table Header */}
                <div className="bg-gradient-to-r from-blue-50 to-blue-100 border-b border-gray-200">
                  <div className="grid grid-cols-12 gap-4 px-6 py-4 text-sm font-semibold text-gray-700">
                    <div className="col-span-4 flex items-center gap-2">
                      <User className="w-4 h-4 text-blue-600" />
                      Resident Name
                    </div>
                    <div className="col-span-2 flex items-center gap-2">
                      <Home className="w-4 h-4 text-blue-600" />
                      Wing
                    </div>
                    <div className="col-span-2 flex items-center gap-2">
                      <Home className="w-4 h-4 text-blue-600" />
                      Flat Number
                    </div>
                    <div className="col-span-4 flex items-center gap-2">
                      <Phone className="w-4 h-4 text-blue-600" />
                      Phone Number
                    </div>
                  </div>
                </div>

                {/* Table Body */}
                <div className="divide-y divide-gray-200">
                  {filteredResidents.map((r, index) => (
                    <div
                      key={r._id}
                      className={`grid grid-cols-12 gap-4 px-6 py-4 hover:bg-gray-50 transition-colors ${
                        index % 2 === 0 ? "bg-white" : "bg-gray-50"
                      }`}
                    >
                      {/* Name */}
                      <div className="col-span-4 flex items-center">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                            <User className="w-5 h-5 text-blue-600" />
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900">
                              {r.resident?.name || "Unknown"}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Wing */}
                      <div className="col-span-2 flex items-center">
                        <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-lg font-medium text-sm">
                          Wing {r.wing}
                        </span>
                      </div>

                      {/* Flat Number */}
                      <div className="col-span-2 flex items-center">
                        <span className="px-3 py-1 bg-gray-100 text-gray-800 rounded-lg font-medium text-sm">
                          Flat {r.flatNumber}
                        </span>
                      </div>

                      {/* Phone */}
                      <div className="col-span-4 flex items-center">
                        <div className="flex items-center gap-2 text-gray-700">
                          <Phone className="w-4 h-4 text-gray-400" />
                          <span className="font-mono">
                            {r.resident?.phone || "Not Available"}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Empty State */}
            {!loading && !error && filteredResidents.length === 0 && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
                <Search className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  No Residents Found
                </h3>
                <p className="text-gray-600">
                  No residents match your search or filter criteria. Try
                  adjusting your filters.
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
