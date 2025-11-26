import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getGuardDirectory } from "../../features/SocietyAdminSlice";
import SocietyAdminLayout from "../../layout/SocietyAdminLayout";
import { Search, Trash2 } from "lucide-react";

const GuardsDirectory = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const dispatch = useDispatch();
  const { guards, loading, error } = useSelector((state) => state.societyAdmin);

  useEffect(() => {
    dispatch(getGuardDirectory());
  }, [dispatch]);

  const safeGuards = Array.isArray(guards) ? guards : [];

  // Filter guards based on search term
  const filteredGuards = safeGuards.filter((guardData) => {
    const guardName = guardData?.guard?.name?.toLowerCase() || "";
    const guardEmail = guardData?.guard?.email?.toLowerCase() || "";
    const contactNumber = guardData?.contactNumber || "";
    const searchTermLower = searchTerm.toLowerCase();

    return (
      guardName.includes(searchTermLower) ||
      guardEmail.includes(searchTermLower) ||
      contactNumber.includes(searchTermLower)
    );
  });

  const handleDelete = (guardId) => {
    if (window.confirm("Are you sure you want to delete this guard?")) {
      // Frontend only deletion logic can be added here if needed,
      // for now, it just shows the confirmation.
      console.log("Delete guard with ID:", guardId);
    }
  };

  return (
    <SocietyAdminLayout>
      <div className="flex min-h-screen bg-gray-50">
        <div className="p-6 flex-grow">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Guards Directory
              </h1>
              <p className="text-gray-600 mt-1">
                Manage and view all guards in your society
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
                    placeholder="Search by name, email, or contact..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Guards Table */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Guard Name
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Contact Number
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Joined Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredGuards.map((guardData) => (
                    <tr key={guardData._id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">
                              {guardData.guard?.name || "N/A"}
                            </div>
                            <div className="text-sm text-gray-500">
                              {guardData.guard?.email}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {guardData.contactNumber || "N/A"}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(guardData.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => handleDelete(guardData._id)}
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
            {filteredGuards.length === 0 && (
              <div className="text-center py-12">
                <div className="text-gray-400 mb-4">
                  <Search className="w-16 h-16 mx-auto" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No guards found
                </h3>
                <p className="text-gray-500">
                  Try adjusting your search criteria.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </SocietyAdminLayout>
  );
};

export default GuardsDirectory;
