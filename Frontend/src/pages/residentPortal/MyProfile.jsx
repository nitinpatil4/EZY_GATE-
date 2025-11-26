import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateResidentProfile } from "../../features/ResidentSlice";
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
import UpdateProfileModal from "./modals/UpdateProfileModal";

const Section = ({ icon: Icon, title, children }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border p-6 min-h-[240px]">
      <div className="flex items-center gap-2 text-gray-800 font-semibold text-lg mb-5">
        <Icon className="text-blue-600 w-5 h-5" />
        {title}
      </div>
      {children}
    </div>
  );
};

const MyProfile = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { profile, loading, error } = useSelector((state) => state.resident);

  const handleUpdateProfile = (formData) => {
    dispatch(updateResidentProfile(formData));
    setIsModalOpen(false);
  };

  if (loading) {
    return (
      <ResidentLayout>
        <div className="flex min-h-screen bg-gray-50 items-center justify-center">
          <div className="animate-spin rounded-full h-11 w-11 border-4 border-blue-600 border-t-transparent"></div>
        </div>
      </ResidentLayout>
    );
  }

  if (error) {
    return (
      <ResidentLayout>
        <div className="flex min-h-screen bg-gray-50 items-center justify-center">
          <div className="text-center text-red-600">
            <p className="text-xl font-semibold">Error loading profile</p>
            <p className="text-sm mt-2">{error}</p>
          </div>
        </div>
      </ResidentLayout>
    );
  }

  const resident = profile?.resident || {};
  const memberSince = resident.createdAt
    ? new Date(resident.createdAt).toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      })
    : "N/A";

  return (
    <ResidentLayout>
      <div className="min-h-screen bg-gray-100 flex justify-center px-5 py-10">
        <div className="w-full max-w-6xl space-y-8">
          {/* ---------------- HEADER ---------------- */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl text-white shadow-lg p-8">
            <div className="flex justify-between items-start gap-6 flex-wrap">
              <div className="flex items-center gap-5">
                <div className="w-20 h-20 rounded-full flex items-center justify-center text-3xl font-semibold bg-white bg-opacity-20 border border-white">
                  {resident.name?.charAt(0).toUpperCase() || "R"}
                </div>
                <div>
                  <h1 className="text-3xl font-bold leading-tight">
                    {resident.name || "Resident"}
                  </h1>
                  <p className="flex items-center gap-2 opacity-90 mt-1">
                    <MapPin size={18} />
                    {profile?.wing && profile?.flatNumber
                      ? `Wing ${profile.wing}, Flat ${profile.flatNumber}`
                      : "Address not available"}
                  </p>
                  <p className="flex items-center gap-2 text-sm opacity-80 mt-1">
                    <Calendar size={16} />
                    Member since {memberSince}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsModalOpen(true)}
                className="flex items-center gap-2 bg-white/20 hover:bg-white/30 px-5 py-2.5 rounded-xl font-semibold text-sm transition"
              >
                <Edit2 size={16} />
                Edit Profile
              </button>
            </div>
          </div>

          {/* ---------------- STATS ---------------- */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                label: "Family Members",
                value: profile?.familyMembers || 0,
                icon: Users,
                color: "blue",
              },
              {
                label: "Vehicles",
                value: profile?.vehicles?.length || 0,
                icon: Car,
                color: "green",
              },
            ].map(({ label, value, icon: Icon, color }, index) => (
              <div
                key={index}
                className={`rounded-xl bg-white shadow-sm border-l-4 border-${color}-500 p-6 flex justify-between items-center`}
              >
                <div>
                  <p className="text-gray-500">{label}</p>
                  <p className="text-4xl font-bold text-gray-800">{value}</p>
                </div>
                <div className={`p-3 rounded-full bg-${color}-100`}>
                  <Icon className={`text-${color}-600 w-7 h-7`} />
                </div>
              </div>
            ))}
          </div>

          {/* ---------------- STATIC SECTIONS ---------------- */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Personal Info */}
            <Section title="Personal Information" icon={User}>
              <div className="space-y-4">
                {[
                  { label: "Email", value: resident.email, icon: Mail },
                  { label: "Phone", value: profile?.phone, icon: Phone },
                  { label: "Role", value: resident.role, icon: Shield },
                ].map(({ label, value, icon: Icon }, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <Icon className="text-gray-400 w-5 h-5 mt-1" />
                    <div>
                      <p className="text-gray-500 text-sm">{label}</p>
                      <p className="text-gray-800 font-medium">
                        {value || "Not provided"}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Section>

            {/* Residence Info */}
            <Section title="Residence Information" icon={Home}>
              <div className="space-y-4">
                {[
                  { label: "Wing", value: profile?.wing, icon: Home },
                  {
                    label: "Flat Number",
                    value: profile?.flatNumber,
                    icon: MapPin,
                  },
                  {
                    label: "Family Members",
                    value: `${profile?.familyMembers || 0} members`,
                    icon: Users,
                  },
                ].map(({ label, value, icon: Icon }, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <Icon className="text-gray-400 w-5 h-5 mt-1" />
                    <div>
                      <p className="text-gray-500 text-sm">{label}</p>
                      <p className="text-gray-800 font-medium">
                        {value || "N/A"}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Section>

            {/* Vehicles */}
            {profile?.vehicles?.length > 0 && (
              <Section title="Registered Vehicles" icon={Car}>
                <div className="space-y-5">
                  {profile.vehicles.map((v, i) => (
                    <div key={i} className="border rounded-xl p-4 shadow-sm">
                      <p className="font-semibold text-gray-800">{v.number}</p>
                      <p className="text-sm text-gray-500">
                        {v.type || "Unknown"}
                      </p>
                    </div>
                  ))}
                </div>
              </Section>
            )}

            {/* Activity */}
            <Section title="Account Activity" icon={Calendar}>
              <div className="space-y-4">
                <div className="flex justify-between py-2 border-b">
                  <span className="text-gray-600">Account Created</span>
                  <span className="font-medium text-gray-800">
                    {resident.createdAt
                      ? new Date(resident.createdAt).toLocaleDateString(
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
                <div className="flex justify-between py-2">
                  <span className="text-gray-600">Last Updated</span>
                  <span className="font-medium text-gray-800">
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
            </Section>
          </div>
        </div>
      </div>
      {isModalOpen && (
        <UpdateProfileModal
          resident={resident}
          profile={profile}
          onClose={() => setIsModalOpen(false)}
          onUpdate={handleUpdateProfile}
        />
      )}
    </ResidentLayout>
  );
};

export default MyProfile;
