import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getGuardProfile } from "../../features/GuardSlice";
import {
  User,
  Clock,
  Phone,
  MapPin,
  Shield,
  Calendar,
  Edit2,
  ChevronRight,
} from "lucide-react";
import GuardLayout from "../../layout/GuardLayout";

const GuardProfile = () => {
  const dispatch = useDispatch();
  const {
    profile: guardData,
    loading,
    error,
  } = useSelector((state) => state.guard);

  useEffect(() => {
    dispatch(getGuardProfile());
  }, [dispatch]);

  const getShiftDetails = (shift) => {
    const shifts = {
      morning: {
        time: "6:00 AM - 2:00 PM",
        color: "bg-amber-100 text-amber-800",
        icon: "🌅",
      },
      evening: {
        time: "2:00 PM - 10:00 PM",
        color: "bg-orange-100 text-orange-800",
        icon: "🌆",
      },
      night: {
        time: "10:00 PM - 6:00 AM",
        color: "bg-indigo-100 text-indigo-800",
        icon: "🌙",
      },
    };
    return shifts[shift] || shifts.morning;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-xl font-semibold">Loading profile...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-xl text-red-500">Error: {error}</div>
      </div>
    );
  }

  if (!guardData) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-xl font-semibold">No profile data found.</div>
      </div>
    );
  }

  const shiftDetails = getShiftDetails(guardData.shift);
  return (
    <GuardLayout>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-4 shadow-md">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-xl font-semibold">Guard Profile</h1>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 py-6 space-y-4">
          {/* Profile Card */}
          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            {/* Profile Header */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 border-b">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-4">
                  <div className="bg-blue-600 rounded-full p-4">
                    <Shield className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800">
                      {guardData.guard.name}
                    </h2>
                    <p className="text-gray-600 flex items-center mt-1">
                      <User className="w-4 h-4 mr-1" />
                      Security Guard
                    </p>
                  </div>
                </div>
                <button className="p-2 hover:bg-white rounded-full transition-colors">
                  <Edit2 className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>

            {/* Shift Information */}
            <div className="p-6 border-b">
              <div
                className={`${shiftDetails.color} rounded-lg p-4 flex items-center justify-between`}
              >
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{shiftDetails.icon}</span>
                  <div>
                    <p className="text-sm font-medium opacity-75">
                      Current Shift
                    </p>
                    <p className="text-lg font-bold capitalize">
                      {guardData.shift} Shift
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium opacity-75">Timing</p>
                  <p className="font-semibold">{shiftDetails.time}</p>
                </div>
              </div>
            </div>

            {/* Contact & Location Info */}
            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
                <div className="flex items-center space-x-3">
                  <div className="bg-green-100 p-2 rounded-full">
                    <Phone className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Contact Number</p>
                    <p className="font-semibold text-gray-800">
                      {guardData.contactNumber}
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
                <div className="flex items-center space-x-3">
                  <div className="bg-purple-100 p-2 rounded-full">
                    <MapPin className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Assigned Gate</p>
                    <p className="font-semibold text-gray-800">
                      {guardData.assignedGate}
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </div>
            </div>
          </div>

          {/* Society Information */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
              <div className="bg-blue-100 p-2 rounded-lg mr-3">
                <MapPin className="w-5 h-5 text-blue-600" />
              </div>
              Society Details
            </h3>
            <div className="space-y-3 ml-11">
              <div>
                <p className="text-sm text-gray-600">Society Name</p>
                <p className="font-medium text-gray-800">
                  {guardData.society.name}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Address</p>
                <p className="font-medium text-gray-800">
                  {guardData.society.address}
                </p>
              </div>
            </div>
          </div>

          {/* Account Information */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
              <div className="bg-indigo-100 p-2 rounded-lg mr-3">
                <Calendar className="w-5 h-5 text-indigo-600" />
              </div>
              Account Information
            </h3>
            <div className="space-y-3 ml-11">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm text-gray-600">Email Address</p>
                  <p className="font-medium text-gray-800">
                    {guardData.guard.email}
                  </p>
                </div>
              </div>
              <div className="flex justify-between items-center pt-2 border-t">
                <div>
                  <p className="text-sm text-gray-600">Joined On</p>
                  <p className="font-medium text-gray-800">
                    {formatDate(guardData.createdAt)}
                  </p>
                </div>
              </div>
              <div className="flex justify-between items-center pt-2 border-t">
                <div>
                  <p className="text-sm text-gray-600">Last Updated</p>
                  <p className="font-medium text-gray-800">
                    {formatDate(guardData.updatedAt)}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-4 pt-2">
            <button className="bg-white border-2 border-blue-600 text-blue-600 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
              Edit Profile
            </button>
            <button className="bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-md">
              Contact Guard
            </button>
          </div>
        </div>
      </div>
    </GuardLayout>
  );
};

export default GuardProfile;
