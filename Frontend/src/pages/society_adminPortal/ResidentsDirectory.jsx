import React, { useState, useEffect } from "react";
import { Search, Plus, Trash2, Eye } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import {
  getResidentDirectory,
  deleteResident,
} from "../../features/SocietyAdminSlice";
import SocietyAdminSidebar from "../../components/sidebar/role_sidebars/SocietyAdminSidebar";
import SocietyAdminLayout from "../../layout/SocietyAdminLayout";
import ResidentProfileModal from "./modals/ResidentProfileModal";

const ResidentsDirectory = () => {
  const dispatch = useDispatch();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedResidentId, setSelectedResidentId] = useState(null);

  useEffect(() => {
    dispatch(getResidentDirectory());
  }, [dispatch]);

  const residents = useSelector((state) => state.societyAdmin.residents);

  const [searchTerm, setSearchTerm] = useState("");
  const [filterWing, setFilterWing] = useState("");

  const handleViewProfile = (residentId) => {
    setSelectedResidentId(residentId);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedResidentId(null);
  };

  const handleDelete = (residentId) => {
    if (window.confirm("Are you sure you want to delete this resident?")) {
      dispatch(deleteResident({ residentId }));
    }
  };

  const safeResidents = Array.isArray(residents) ? residents : [];

  // Filtering
  const filteredResidents = safeResidents.filter((resident) => {
    const matchesSearch =
      resident.resident?.name
        ?.toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      resident.flatNumber?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesWing = filterWing === "" || resident.wing === filterWing;

    return matchesSearch && matchesWing;
  });

  const uniqueWings = [...new Set(safeResidents.map((r) => r.wing))];

  return (
    <SocietyAdminLayout>
      <>
        <div className="flex min-h-screen bg-gray-50">
          <div className="p-6 flex-grow">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  Residents Directory
                </h1>
                <p className="text-gray-600 mt-1">
                  Manage and view all residents in your society
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600">Total Residents</p>
                <p className="text-2xl font-bold text-gray-900">
                  {safeResidents.length}
                </p>
              </div>
            </div>

            {/* Search and Filters */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Search */}
                <div className="lg:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Search
                  </label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="text"
                      placeholder="Search by name or flat number..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                {/* Wing Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Wing
                  </label>
                  <select
                    value={filterWing}
                    onChange={(e) => setFilterWing(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">All Wings</option>
                    {uniqueWings.map((wing) => (
                      <option key={wing} value={wing}>
                        Wing {wing}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Residents Table */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Resident Name
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Wing No
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Flat No
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Family Members
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Vehicles
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Move-in Date
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredResidents.map((resident) => (
                      <tr key={resident._id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="ml-4">
                              <div className="text-sm font-medium text-gray-900">
                                {resident.resident?.name || "N/A"}
                              </div>
                              <div className="text-sm text-gray-500">
                                {resident.resident?.email}
                              </div>
                              <div className="text-sm text-gray-500">
                                {resident.resident?.phone}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          Wing {resident.wing || "N/A"}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          Flat {resident.flatNumber || "N/A"}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {resident.familyMembers}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {resident.vehicles?.length > 0
                            ? resident.vehicles.join(", ")
                            : "—"}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {new Date(resident.createdAt).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() =>
                                handleViewProfile(resident.resident._id)
                              }
                              className="text-blue-600 hover:text-blue-900 p-1 rounded"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() =>
                                handleDelete(resident.resident._id)
                              }
                              className="text-red-600 hover:text-red-900 p-1 rounded"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Empty State */}
              {filteredResidents.length === 0 && (
                <div className="text-center py-12">
                  <div className="text-gray-400 mb-4">
                    <Search className="w-16 h-16 mx-auto" />
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    No residents found
                  </h3>
                  <p className="text-gray-500">
                    Try adjusting your search or filter criteria.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
        <ResidentProfileModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          residentId={selectedResidentId}
        />
      </>
    </SocietyAdminLayout>
  );
};

export default ResidentsDirectory;
