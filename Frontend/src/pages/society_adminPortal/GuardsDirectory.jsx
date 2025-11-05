import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getGuardDirectory } from "../../features/SocietyAdminSlice";
import SocietyAdminLayout from "../../layout/SocietyAdminLayout";

const GuardsDirectory = () => {
  const [search, setSearch] = useState("");
  const dispatch = useDispatch();
  const { guards, loading, error } = useSelector((state) => state.societyAdmin);

  useEffect(() => {
    dispatch(getGuardDirectory());
  }, [dispatch]);

  // Filter guards based on search term
  const filteredGuards = (guards || []).filter((guardData) => {
    const guardName = guardData?.guard?.name?.toLowerCase() || "";
    const guardEmail = guardData?.guard?.email?.toLowerCase() || "";
    const contactNumber = guardData?.contactNumber || "";
    const searchTerm = search.toLowerCase();

    return (
      guardName.includes(searchTerm) ||
      guardEmail.includes(searchTerm) ||
      contactNumber.includes(searchTerm)
    );
  });

  // Helper function to format date
  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString();
  };

  // Helper function to get guard status (you can modify this logic based on your requirements)
  const getGuardStatus = (guardData) => {
    // This is just example logic - modify based on your actual status determination
    const createdAt = new Date(guardData?.createdAt);
    const now = new Date();
    const daysDiff = Math.floor((now - createdAt) / (1000 * 60 * 60 * 24));

    // Example: Consider guards active if created within last 30 days
    return daysDiff <= 30 ? "Active" : "Inactive";
  };

  return (
    <SocietyAdminLayout>
      <div className="flex">
        <div className="min-h-screen bg-gray-50 px-6 py-8 flex-grow">
          <div className="max-w-7xl mx-auto bg-white rounded-xl shadow-md p-6 md:p-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <h1 className="text-3xl font-bold text-gray-800">
                Guards Directory
              </h1>
              <div className="flex gap-3">
                <input
                  type="text"
                  placeholder="Search by name, email, or contact..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="rounded-lg border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Stats */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="text-lg font-semibold text-blue-800">
                  Total Guards
                </h3>
                <p className="text-2xl font-bold text-blue-600">
                  {guards?.length || 0}
                </p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <h3 className="text-lg font-semibold text-green-800">
                  Active Guards
                </h3>
                <p className="text-2xl font-bold text-green-600">
                  {guards?.filter((g) => getGuardStatus(g) === "Active")
                    .length || 0}
                </p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-800">
                  Search Results
                </h3>
                <p className="text-2xl font-bold text-gray-600">
                  {filteredGuards.length}
                </p>
              </div>
            </div>

            {/* Table View */}
            <div className="mt-8 overflow-x-auto">
              {loading ? (
                <div className="text-center py-8">
                  <p className="text-lg text-gray-600">Loading guards...</p>
                </div>
              ) : error ? (
                <div className="text-center py-8">
                  <p className="text-lg text-red-600">Error: {error}</p>
                </div>
              ) : !guards || guards.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-lg text-gray-600">
                    No guards found in the system.
                  </p>
                </div>
              ) : filteredGuards.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-lg text-gray-600">
                    No guards match your search criteria.
                    {search && (
                      <span className="block mt-2 text-sm">
                        Searching for: "{search}"
                      </span>
                    )}
                  </p>
                </div>
              ) : (
                <table className="w-full border border-gray-200 rounded-lg text-left">
                  <thead className="bg-gray-100 text-gray-700 text-sm">
                    <tr>
                      <th className="px-4 py-2">Name</th>
                      <th className="px-4 py-2">Email</th>
                      <th className="px-4 py-2">Contact Number</th>
                      <th className="px-4 py-2">Role</th>
                      <th className="px-4 py-2">Status</th>
                      <th className="px-4 py-2">Created Date</th>
                      <th className="px-4 py-2">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="text-gray-600 text-sm divide-y divide-gray-200">
                    {filteredGuards.map((guardData) => (
                      <tr key={guardData._id} className="hover:bg-gray-50">
                        <td className="px-4 py-2 font-medium text-gray-800">
                          {guardData?.guard?.name || "N/A"}
                        </td>
                        <td className="px-4 py-2">
                          {guardData?.guard?.email || "N/A"}
                        </td>
                        <td className="px-4 py-2">
                          {guardData?.contactNumber || "N/A"}
                        </td>
                        <td className="px-4 py-2 capitalize">
                          {guardData?.guard?.role || "N/A"}
                        </td>
                        <td className="px-4 py-2">
                          <span
                            className={`px-2 py-1 text-xs font-semibold rounded-full ${
                              getGuardStatus(guardData) === "Active"
                                ? "bg-green-100 text-green-700"
                                : "bg-red-100 text-red-700"
                            }`}
                          >
                            {getGuardStatus(guardData)}
                          </span>
                        </td>
                        <td className="px-4 py-2">
                          {formatDate(guardData?.createdAt)}
                        </td>
                        <td className="px-4 py-2">
                          <div className="flex gap-2">
                            <button className="px-2 py-1 text-xs rounded bg-blue-100 text-blue-600 hover:bg-blue-200">
                              View
                            </button>
                            <button className="px-2 py-1 text-xs rounded bg-gray-100 text-gray-600 hover:bg-gray-200">
                              Edit
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>

            {/* Profile Cards - Only show if we have guards */}
            {filteredGuards && filteredGuards.length > 0 && (
              <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredGuards.map((guardData) => (
                  <div
                    key={guardData._id}
                    className="p-5 bg-gray-50 rounded-lg shadow-sm border border-gray-200"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <h2 className="text-lg font-semibold text-gray-800">
                        {guardData?.guard?.name || "Unknown Guard"}
                      </h2>
                      <span
                        className={`px-2 py-1 text-xs font-semibold rounded-full ${
                          getGuardStatus(guardData) === "Active"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {getGuardStatus(guardData)}
                      </span>
                    </div>

                    <div className="space-y-2 mb-4">
                      <p className="text-sm text-gray-600">
                        <span className="font-medium">Email:</span>{" "}
                        {guardData?.guard?.email || "N/A"}
                      </p>
                      <p className="text-sm text-gray-600">
                        <span className="font-medium">Contact:</span>{" "}
                        {guardData?.contactNumber || "N/A"}
                      </p>
                      <p className="text-sm text-gray-600">
                        <span className="font-medium">Role:</span>{" "}
                        {guardData?.guard?.role || "N/A"}
                      </p>
                      <p className="text-sm text-gray-600">
                        <span className="font-medium">Created:</span>{" "}
                        {formatDate(guardData?.createdAt)}
                      </p>
                      <p className="text-sm text-gray-600">
                        <span className="font-medium">Last Updated:</span>{" "}
                        {formatDate(guardData?.updatedAt)}
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <button className="flex-1 px-3 py-2 text-sm rounded-md bg-blue-600 text-white hover:bg-blue-700">
                        View Profile
                      </button>
                      <button className="flex-1 px-3 py-2 text-sm rounded-md border border-gray-300 text-gray-700 hover:bg-gray-100">
                        Edit
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Footer Actions */}
            <div className="mt-10 flex justify-end gap-3">
              <button className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50">
                Export Directory
              </button>
            </div>
          </div>
        </div>
      </div>
    </SocietyAdminLayout>
  );
};

export default GuardsDirectory;
