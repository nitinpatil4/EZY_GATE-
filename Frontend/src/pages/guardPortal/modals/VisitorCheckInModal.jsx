import React from "react";
import { UserPlus, XCircle } from "lucide-react";

const VisitorCheckInModal = ({
  isOpen,
  onClose,
  visitorName,
  setVisitorName,
  wing,
  setWing,
  flatNumber,
  setFlatNumber,
  residentName,
  setResidentName,
  gate,
  setGate,
  contactNumber,
  setContactNumber,
  purpose,
  setPurpose,
  isDelivery,
  setIsDelivery,
  handleCheckIn,
  loading,
  error,
  purposeOptions,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
      <div className="bg-white rounded-xl shadow-xl border border-gray-200 overflow-hidden w-full max-w-lg">
        <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 px-6 py-4 flex justify-between items-center">
          <h2 className="text-lg font-semibold text-white flex items-center gap-2">
            <UserPlus size={20} />
            New Visitor Entry
          </h2>
          <button
            onClick={onClose}
            className="text-indigo-200 hover:text-white"
          >
            <XCircle size={24} />
          </button>
        </div>

        <form onSubmit={handleCheckIn} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Visitor Name *
            </label>
            <input
              type="text"
              placeholder="Enter full name"
              value={visitorName}
              onChange={(e) => setVisitorName(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Wing *
              </label>
              <input
                type="text"
                placeholder="A, B, C..."
                value={wing}
                onChange={(e) => setWing(e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Flat No *
              </label>
              <input
                type="text"
                placeholder="101, 202..."
                value={flatNumber}
                onChange={(e) => setFlatNumber(e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Resident Name *
            </label>
            <input
              type="text"
              placeholder="Name of resident to visit"
              value={residentName}
              onChange={(e) => setResidentName(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Contact Number *
            </label>
            <input
              type="tel"
              placeholder="+91 XXXXX XXXXX"
              value={contactNumber}
              onChange={(e) => setContactNumber(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Gate *
            </label>
            <select
              value={gate}
              onChange={(e) => setGate(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all bg-white"
              required
            >
              <option value="">Select Gate</option>
              <option value="Gate A">Gate A - Main Entrance</option>
              <option value="Gate B">Gate B - Side Entrance</option>
              <option value="Gate C">Gate C - Service Entry</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Purpose of Visit *
            </label>
            <select
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all bg-white"
              required
            >
              <option value="">Select Purpose</option>
              {purposeOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
              <input
                type="checkbox"
                checked={isDelivery}
                onChange={(e) => setIsDelivery(e.target.checked)}
                className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
              />
              Is this a delivery?
            </label>
          </div>

          {error && (
            <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
              <XCircle className="text-red-600" size={18} />
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          <button
            type="submit"
            className="w-full px-4 py-3 rounded-lg bg-gradient-to-r from-indigo-600 to-indigo-700 text-white hover:from-indigo-700 hover:to-indigo-800 shadow-lg hover:shadow-xl transition-all font-medium flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={loading}
          >
            <UserPlus size={20} />
            {loading ? "Processing..." : "Check In Visitor"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default VisitorCheckInModal;
