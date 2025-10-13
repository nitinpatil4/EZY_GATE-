import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { checkInVisitor } from "../../features/GuardSlice";
import { UserPlus } from "lucide-react";
import GuardSidebar from "./GuardSidebar";

const VisitorVerificationDashboard = () => {
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.guard);
  const [visitorName, setVisitorName] = useState("");
  const [wing, setWing] = useState("");
  const [flatNumber, setFlatNumber] = useState("");
  const [residentName, setResidentName] = useState("");
  const [gate, setGate] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [purpose, setPurpose] = useState("");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const handleCheckIn = (e) => {
    e.preventDefault();
    dispatch(
      checkInVisitor({
        visitorName,
        wing,
        flatNumber,
        residentName,
        gate,
        contactNumber,
        purpose,
      })
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <GuardSidebar
        sidebarCollapsed={sidebarCollapsed}
        setSidebarCollapsed={setSidebarCollapsed}
      />
      <div className="flex-1 overflow-auto p-6">
        <div className="w-full max-w-7xl bg-white shadow-lg rounded-2xl border border-gray-200 overflow-hidden">
          {/* Header */}
          <div className="px-8 py-6 border-b border-gray-200 bg-gray-50">
            <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
              Visitor Verification Dashboard
            </h1>
            <p className="text-gray-600 mt-1">
              Guards can manage and verify all visitor entries and exits here.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-8">
            {/* Quick Actions */}
            <div>
              <h2 className="text-lg font-semibold text-gray-800 mb-4">
                Manual Visitor Entry
              </h2>
              <form onSubmit={handleCheckIn} className="space-y-4">
                <input
                  type="text"
                  placeholder="Visitor Name"
                  value={visitorName}
                  onChange={(e) => setVisitorName(e.target.value)}
                  className="w-full px-4 py-2 border rounded-lg"
                  required
                />
                <input
                  type="text"
                  placeholder="Wing"
                  value={wing}
                  onChange={(e) => setWing(e.target.value)}
                  className="w-full px-4 py-2 border rounded-lg"
                  required
                />
                <input
                  type="text"
                  placeholder="Flat Number"
                  value={flatNumber}
                  onChange={(e) => setFlatNumber(e.target.value)}
                  className="w-full px-4 py-2 border rounded-lg"
                  required
                />
                <input
                  type="text"
                  placeholder="Resident Name"
                  value={residentName}
                  onChange={(e) => setResidentName(e.target.value)}
                  className="w-full px-4 py-2 border rounded-lg"
                  required
                />
                <input
                  type="text"
                  placeholder="Gate"
                  value={gate}
                  onChange={(e) => setGate(e.target.value)}
                  className="w-full px-4 py-2 border rounded-lg"
                  required
                />
                <input
                  type="text"
                  placeholder="Contact Number"
                  value={contactNumber}
                  onChange={(e) => setContactNumber(e.target.value)}
                  className="w-full px-4 py-2 border rounded-lg"
                  required
                />
                <input
                  type="text"
                  placeholder="Purpose"
                  value={purpose}
                  onChange={(e) => setPurpose(e.target.value)}
                  className="w-full px-4 py-2 border rounded-lg"
                  required
                />
                <button
                  type="submit"
                  className="w-full px-4 py-3 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm flex items-center justify-center gap-2"
                  disabled={loading}
                >
                  <UserPlus size={18} />{" "}
                  {loading ? "Checking In..." : "Check In"}
                </button>
                {error && <p className="text-red-500">{error}</p>}
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VisitorVerificationDashboard;
