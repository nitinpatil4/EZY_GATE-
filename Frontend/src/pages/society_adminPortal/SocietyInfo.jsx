import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getSocietyInfo } from "../../features/SocietyAdminSlice";
import { Building2, MapPin, Home, DoorOpen, Vote, Bell } from "lucide-react";
import SocietyAdminLayout from "../../layout/SocietyAdminLayout";

const SocietyInfo = () => {
  const dispatch = useDispatch();
  const {
    profile: societyData,
    loading,
    error,
  } = useSelector((state) => state.societyAdmin);

  useEffect(() => {
    dispatch(getSocietyInfo());
  }, [dispatch]);

  if (loading) {
    return <div>Loading...</div>;
  }

  const InfoCard = ({ icon: Icon, label, value, bgColor }) => (
    <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
      <div className="flex items-center gap-3">
        <div className={`${bgColor} p-3 rounded-lg`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
        <div>
          <p className="text-xs text-gray-500 font-medium">{label}</p>
          <p className="text-lg font-bold text-gray-800">{value}</p>
        </div>
      </div>
    </div>
  );

  return (
    <SocietyAdminLayout>
      <div className="flex">
        <div className="flex-1 max-w-4xl mx-auto p-4 bg-gray-50 min-h-screen">
          {/* Header Section */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-6 shadow-lg mb-6">
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-2xl font-bold text-white mb-2">
                  {societyData?.name || "Society Name"}
                </h1>
                <div className="flex items-center gap-2 text-blue-50">
                  <MapPin className="w-4 h-4" />
                  <p className="text-sm">
                    {societyData?.address || "Address"},{" "}
                    {societyData?.city || "City"} -{" "}
                    {societyData?.pincode || "Pincode"}
                  </p>
                </div>
              </div>
              <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-lg px-3 py-1">
                <p className="text-xs text-blue-50">Society ID</p>
                <p className="text-sm font-semibold text-white">
                  SOC-{societyData?.pincode || "Pincode"}
                </p>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="mb-6">
            <h2 className="text-lg font-bold text-gray-800 mb-4">Overview</h2>
            <div className="grid grid-cols-2 gap-3">
              <InfoCard
                icon={Building2}
                label="Buildings"
                value={societyData?.numberOfBuildings || "N/A"}
                bgColor="bg-purple-500"
              />
              <InfoCard
                icon={Home}
                label="Total Flats"
                value={societyData?.totalFlats || "N/A"}
                bgColor="bg-green-500"
              />
              <InfoCard
                icon={DoorOpen}
                label="Gate Count"
                value={societyData?.gateCount || "N/A"}
                bgColor="bg-orange-500"
              />
              <InfoCard
                icon={Vote}
                label="Active Polls"
                value={societyData?.polls || "N/A"}
                bgColor="bg-blue-500"
              />
            </div>
          </div>

          {/* Activity Section */}
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 mb-6">
            <h2 className="text-lg font-bold text-gray-800 mb-4">
              Community Activity
            </h2>

            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg border border-yellow-100">
                <div className="flex items-center gap-3">
                  <div className="bg-yellow-500 p-2 rounded-lg">
                    <Bell className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">Notices</p>
                    <p className="text-xs text-gray-500">
                      Important announcements
                    </p>
                  </div>
                </div>
                <div className="bg-yellow-500 text-white font-bold text-sm px-3 py-1 rounded-full">
                  {societyData?.notices || "N/A"}
                </div>
              </div>

              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-100">
                <div className="flex items-center gap-3">
                  <div className="bg-blue-500 p-2 rounded-lg">
                    <Vote className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">Polls</p>
                    <p className="text-xs text-gray-500">Community voting</p>
                  </div>
                </div>
                <div className="bg-blue-500 text-white font-bold text-sm px-3 py-1 rounded-full">
                  {societyData?.polls || "N/A"}
                </div>
              </div>
            </div>
          </div>

          {/* Footer Info */}
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <p className="text-xs text-gray-500 text-center">
              Society established on{" "}
              {societyData?.createdAt
                ? new Date(societyData.createdAt).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })
                : "N/A"}
            </p>
          </div>
        </div>
      </div>
    </SocietyAdminLayout>
  );
};

export default SocietyInfo;
