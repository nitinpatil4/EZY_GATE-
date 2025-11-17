import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { viewResident } from "../../../features/SocietyAdminSlice";
import {
  User,
  Home,
  Users,
  Calendar,
  Bell,
  Phone,
  Mail,
  X,
} from "lucide-react";

const ResidentProfileModal = ({ isOpen, onClose, residentId }) => {
  const dispatch = useDispatch();
  const { resident, loading, error } = useSelector(
    (state) => state.societyAdmin
  );

  useEffect(() => {
    if (isOpen && residentId) {
      dispatch(viewResident({ residentId }));
    }
  }, [isOpen, residentId, dispatch]);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  // Close modal on Escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black bg-opacity-50 transition-opacity"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden mx-4">
        {loading ? (
          <div className="h-96 flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : error ? (
          <div className="h-96 flex flex-col items-center justify-center text-center px-6">
            <p className="text-red-500 text-lg">
              Failed to load resident data.
            </p>
            <p className="text-gray-600 mt-2">{error}</p>
          </div>
        ) : resident ? (
          <>
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-6 relative">
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 hover:bg-white/20 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-4">
                <div className="bg-white/20 backdrop-blur-sm p-3 rounded-full">
                  <User className="w-10 h-10" />
                </div>
                <div>
                  <h2 className="text-xl font-bold">
                    {resident.resident?.name}
                  </h2>
                  <p className="text-blue-100 flex items-center gap-2 mt-1 text-sm">
                    <Home className="w-4 h-4" />
                    Wing {resident.wing}, Flat {resident.flatNumber}
                  </p>
                </div>
              </div>
            </div>

            {/* Scrollable Content */}
            <div className="overflow-y-auto max-h-[calc(90vh-140px)] px-6 py-6 space-y-4">
              {/* Contact Information */}
              <div className="bg-gray-50 rounded-xl p-4">
                <h3 className="font-semibold text-gray-900 mb-3 text-sm">
                  Contact Information
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-100 p-2 rounded-lg">
                      <Phone className="w-4 h-4 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Phone Number</p>
                      <p className="font-medium text-gray-900 text-sm">
                        {resident.resident?.phone}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-100 p-2 rounded-lg">
                      <Mail className="w-4 h-4 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Email Address</p>
                      <p className="font-medium text-gray-900 text-sm">
                        {resident.resident?.email}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Residence Details */}
              <div className="bg-gray-50 rounded-xl p-4">
                <h3 className="font-semibold text-gray-900 mb-3 text-sm">
                  Residence Details
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-center gap-3">
                    <div className="bg-purple-100 p-2 rounded-lg">
                      <Home className="w-4 h-4 text-purple-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Flat</p>
                      <p className="font-medium text-gray-900 text-sm">
                        {resident.wing}-{resident.flatNumber}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="bg-green-100 p-2 rounded-lg">
                      <Users className="w-4 h-4 text-green-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Family Members</p>
                      <p className="font-medium text-gray-900 text-sm">
                        {resident.familyMembers}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 pt-3 mt-3 border-t border-gray-200">
                  <div className="bg-orange-100 p-2 rounded-lg">
                    <Calendar className="w-4 h-4 text-orange-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Resident Since</p>
                    <p className="font-medium text-gray-900 text-sm">
                      {resident.createdAt && formatDate(resident.createdAt)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Notices & Polls */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-yellow-50 rounded-xl p-4 text-center">
                  <div className="bg-yellow-100 w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Bell className="w-5 h-5 text-yellow-600" />
                  </div>
                  <p className="text-xl font-bold text-gray-900">
                    {resident.notices?.length || 0}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">Active Notices</p>
                </div>
                <div className="bg-teal-50 rounded-xl p-4 text-center">
                  <div className="bg-teal-100 w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-2">
                    <svg
                      className="w-5 h-5 text-teal-600"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
                      />
                    </svg>
                  </div>
                  <p className="text-xl font-bold text-gray-900">
                    {resident.polls?.length || 0}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    Polls Participated
                  </p>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="h-96 flex items-center justify-center">
            <p>No resident data found.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResidentProfileModal;
