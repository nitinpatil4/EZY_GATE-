import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  User,
  Phone,
  Mail,
  Home,
  Shield,
  Calendar,
  Car,
  Users,
  Edit2,
  MapPin,
} from "lucide-react";
import ResidentLayout from "../../layout/ResidentLayout";
import { useNavigate } from "react-router";
// import { getResidentProfile } from "../../features/ResidentSlice";

const MyProfile = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeRoute, setActiveRoute] = useState("");
  const navigate = useNavigate();

  const handleCardClick = (route) => {
    setActiveRoute(route);
    navigate(route);
  };

  const dispatch = useDispatch();
  const { profile, loading, error } = useSelector((state) => state.resident);

  // useEffect(() => {
  //   dispatch(getResidentProfile());
  // }, [dispatch]);

  if (loading) {
    return (
      <ResidentLayout>
        <div className="flex min-h-screen bg-gray-50">
          <div className="flex-1 flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        </div>
      </ResidentLayout>
    );
  }

  if (error) {
    return (
      <ResidentLayout>
        <div className="flex min-h-screen bg-gray-50">
          <div className="flex-1 flex items-center justify-center">
            <div className="text-red-600 text-center">
              <p className="text-xl font-semibold">Error loading profile</p>
              <p className="text-sm mt-2">{error}</p>
            </div>
          </div>
        </div>
      </ResidentLayout>
    );
  }

  const residentData = profile?.resident || {};
  const memberSince = residentData.createdAt
    ? new Date(residentData.createdAt).toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      })
    : "N/A";

  return (
    <ResidentLayout>
      <div className="flex min-h-screen bg-gray-50">
        <div
          className={`flex-1 transition-all duration-300 ${
            sidebarCollapsed ? "ml-20" : "ml-64"
          }`}
        >
          <div className="p-6 max-w-6xl mx-auto">
            {/* Header Section */}
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                    {residentData.name?.charAt(0).toUpperCase() || "R"}
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold text-gray-800">
                      {residentData.name || "Resident"}
                    </h1>
                    <p className="text-gray-500 flex items-center mt-1">
                      <MapPin className="w-4 h-4 mr-1" />
                      {profile?.wing && profile?.flatNumber
                        ? `Wing ${profile.wing}, Flat ${profile.flatNumber}`
                        : "No address available"}
                    </p>
                    <p className="text-sm text-gray-400 mt-1 flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      Member since {memberSince}
                    </p>
                  </div>
                </div>
                <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                  <Edit2 className="w-4 h-4" />
                  <span>Edit Profile</span>
                </button>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-white rounded-lg shadow-sm p-5 border-l-4 border-blue-500">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm">Family Members</p>
                    <p className="text-3xl font-bold text-gray-800 mt-1">
                      {profile?.familyMembers || 0}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <Users className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm p-5 border-l-4 border-green-500">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm">Vehicles</p>
                    <p className="text-3xl font-bold text-gray-800 mt-1">
                      {profile?.vehicles?.length || 0}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <Car className="w-6 h-6 text-green-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm p-5 border-l-4 border-purple-500">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm">Active Notices</p>
                    <p className="text-3xl font-bold text-gray-800 mt-1">
                      {profile?.notices?.length || 0}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                    <Shield className="w-6 h-6 text-purple-600" />
                  </div>
                </div>
              </div>
            </div>

            {/* Details Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Personal Information */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                  <User className="w-5 h-5 mr-2 text-blue-600" />
                  Personal Information
                </h2>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <Mail className="w-5 h-5 text-gray-400 mr-3 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-500">Email Address</p>
                      <p className="text-gray-800 font-medium">
                        {residentData.email || "Not provided"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Shield className="w-5 h-5 text-gray-400 mr-3 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-500">Role</p>
                      <p className="text-gray-800 font-medium capitalize">
                        {residentData.role || "Resident"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <User className="w-5 h-5 text-gray-400 mr-3 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-500">Security Question</p>
                      <p className="text-gray-800 font-medium">
                        {residentData.securityQuestion || "Not set"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Residence Information */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                  <Home className="w-5 h-5 mr-2 text-blue-600" />
                  Residence Information
                </h2>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <Home className="w-5 h-5 text-gray-400 mr-3 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-500">Wing</p>
                      <p className="text-gray-800 font-medium">
                        {profile?.wing || "N/A"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <MapPin className="w-5 h-5 text-gray-400 mr-3 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-500">Flat Number</p>
                      <p className="text-gray-800 font-medium">
                        {profile?.flatNumber || "N/A"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Users className="w-5 h-5 text-gray-400 mr-3 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-500">Family Members</p>
                      <p className="text-gray-800 font-medium">
                        {profile?.familyMembers || 0} members
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Vehicles Section */}
            {profile?.vehicles && profile.vehicles.length > 0 && (
              <div className="bg-white rounded-lg shadow-sm p-6 mt-6">
                <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                  <Car className="w-5 h-5 mr-2 text-blue-600" />
                  Registered Vehicles
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {profile.vehicles.map((vehicle, index) => (
                    <div
                      key={index}
                      className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <Car className="w-5 h-5 text-gray-600" />
                        <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">
                          Vehicle {index + 1}
                        </span>
                      </div>
                      <p className="text-gray-800 font-medium">
                        {vehicle.number || "N/A"}
                      </p>
                      <p className="text-sm text-gray-500">
                        {vehicle.type || "Unknown type"}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Account Activity */}
            <div className="bg-white rounded-lg shadow-sm p-6 mt-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                <Calendar className="w-5 h-5 mr-2 text-blue-600" />
                Account Activity
              </h2>
              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-600">Account Created</span>
                  <span className="text-gray-800 font-medium">
                    {residentData.createdAt
                      ? new Date(residentData.createdAt).toLocaleDateString(
                          "en-US",
                          {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          }
                        )
                      : "N/A"}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-600">Last Updated</span>
                  <span className="text-gray-800 font-medium">
                    {profile?.updatedAt
                      ? new Date(profile.updatedAt).toLocaleDateString(
                          "en-US",
                          {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          }
                        )
                      : "N/A"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ResidentLayout>
  );
};

export default MyProfile;
