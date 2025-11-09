import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { checkInVisitor, getVisitorDirectory } from "../../features/GuardSlice";
import {
  UserPlus,
  Users,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Shield,
  Search,
} from "lucide-react";
import GuardLayout from "../../layout/GuardLayout";

const VisitorVerificationDashboard = () => {
  const dispatch = useDispatch();
  const { loading, error, visitors } = useSelector((state) => state.guard);
  const [visitorName, setVisitorName] = useState("");
  const [wing, setWing] = useState("");
  const [flatNumber, setFlatNumber] = useState("");
  const [residentName, setResidentName] = useState("");
  const [gate, setGate] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [purpose, setPurpose] = useState("");
  const [isDelivery, setIsDelivery] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [showSuccessAlert, setShowSuccessAlert] = useState(false);
  const [lastCheckedInVisitor, setLastCheckedInVisitor] = useState(null);

  useEffect(() => {
    dispatch(getVisitorDirectory());
  }, [dispatch]);

  const handleCheckIn = (e) => {
    e.preventDefault();

    // Store visitor info before clearing
    setLastCheckedInVisitor({
      visitorName,
      wing,
      flatNumber,
      residentName,
      gate,
      contactNumber,
      purpose,
      isDelivery,
      time: new Date().toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    });

    dispatch(
      checkInVisitor({
        name: visitorName,
        wing,
        flatNumber,
        residentName,
        gate,
        contactNumber,
        purpose,
        isDelivery,
      })
    );

    // Show success alert
    setShowSuccessAlert(true);

    // Clear form
    setVisitorName("");
    setWing("");
    setFlatNumber("");
    setResidentName("");
    setGate("");
    setContactNumber("");
    setPurpose("");
    setIsDelivery(false);

    // Hide alert after 5 seconds
    setTimeout(() => {
      setShowSuccessAlert(false);
    }, 5000);
  };

  const stats = [
    {
      label: "Total Visitors Today",
      value: "24",
      icon: Users,
      color: "blue",
      bgColor: "bg-blue-50",
      iconColor: "text-blue-600",
    },
    {
      label: "Currently Inside",
      value: "8",
      icon: Clock,
      color: "orange",
      bgColor: "bg-orange-50",
      iconColor: "text-orange-600",
    },
    {
      label: "Checked Out",
      value: "16",
      icon: CheckCircle,
      color: "green",
      bgColor: "bg-green-50",
      iconColor: "text-green-600",
    },
    {
      label: "Pending Approval",
      value: "3",
      icon: AlertCircle,
      color: "yellow",
      bgColor: "bg-yellow-50",
      iconColor: "text-yellow-600",
    },
  ];

  const purposeOptions = [
    "Delivery",
    "Guest Visit",
    "Maintenance",
    "Service Provider",
    "Courier",
    "Family Visit",
    "Other",
  ];

  return (
    <GuardLayout>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex">
        <div className="flex-1 overflow-auto">
          <div className="bg-white shadow-sm border-b border-gray-200 px-6 py-4 sticky top-0 z-10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-indigo-600 p-2 rounded-lg">
                  <Shield className="text-white" size={24} />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900">
                    Visitor Management
                  </h1>
                  <p className="text-sm text-gray-500">
                    Security Gate Control System
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">
                    Gate A - Main Entrance
                  </p>
                  <p className="text-xs text-gray-500">Guard on Duty</p>
                </div>
                <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center">
                  <Shield className="text-indigo-600" size={20} />
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 space-y-6">
            {/* Success Alert */}
            {showSuccessAlert && lastCheckedInVisitor && (
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-l-4 border-green-500 rounded-lg shadow-lg p-4 animate-fade-in">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div className="bg-green-500 rounded-full p-2 mt-0.5">
                      <CheckCircle className="text-white" size={20} />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-green-900 mb-1">
                        Visitor Checked In Successfully!
                      </h4>
                      <div className="text-sm text-green-800 space-y-1">
                        <p>
                          <span className="font-medium">Name:</span>{" "}
                          {lastCheckedInVisitor.visitorName}
                        </p>
                        <p>
                          <span className="font-medium">Visiting:</span>{" "}
                          {lastCheckedInVisitor.residentName} - Wing{" "}
                          {lastCheckedInVisitor.wing}, Flat{" "}
                          {lastCheckedInVisitor.flatNumber}
                        </p>
                        <p>
                          <span className="font-medium">Purpose:</span>{" "}
                          {lastCheckedInVisitor.purpose} •{" "}
                          <span className="font-medium">Gate:</span>{" "}
                          {lastCheckedInVisitor.gate}
                        </p>
                        <p>
                          <span className="font-medium">Check-in Time:</span>{" "}
                          {lastCheckedInVisitor.time}
                        </p>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowSuccessAlert(false)}
                    className="text-green-700 hover:text-green-900 transition-colors"
                  >
                    <XCircle size={20} />
                  </button>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl p-5 shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600 mb-1">
                        {stat.label}
                      </p>
                      <p className="text-3xl font-bold text-gray-900">
                        {stat.value}
                      </p>
                    </div>
                    <div className={`${stat.bgColor} p-3 rounded-lg`}>
                      <stat.icon className={stat.iconColor} size={24} />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-1">
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                  <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 px-6 py-4">
                    <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                      <UserPlus size={20} />
                      New Visitor Entry
                    </h2>
                    <p className="text-indigo-100 text-sm mt-1">
                      Fill in visitor details below
                    </p>
                  </div>

                  <div className="p-6 space-y-4">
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
                      type="button"
                      onClick={handleCheckIn}
                      className="w-full px-4 py-3 rounded-lg bg-gradient-to-r from-indigo-600 to-indigo-700 text-white hover:from-indigo-700 hover:to-indigo-800 shadow-lg hover:shadow-xl transition-all font-medium flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                      disabled={loading}
                    >
                      <UserPlus size={20} />
                      {loading ? "Processing..." : "Check In Visitor"}
                    </button>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-2 space-y-6">
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <Search size={20} />
                    Quick Search
                  </h3>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Search by visitor name, flat number, or phone..."
                      className="w-full px-4 py-3 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                    <Search
                      className="absolute left-3 top-3.5 text-gray-400"
                      size={20}
                    />
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-200">
                  <div className="px-6 py-4 border-b border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                      <Clock size={20} />
                      Recent Entries
                    </h3>
                  </div>
                  <div className="p-6">
                    <div className="space-y-3">
                      {visitors &&
                        visitors.map((visitor) => (
                          <div
                            key={visitor._id}
                            className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                          >
                            <div className="flex items-center gap-4">
                              <div className="h-12 w-12 rounded-full bg-indigo-100 flex items-center justify-center">
                                <Users className="text-indigo-600" size={20} />
                              </div>
                              <div>
                                <p className="font-medium text-gray-900">
                                  {visitor.name}
                                </p>
                                <p className="text-sm text-gray-600">
                                  Wing {visitor.wing} - Flat{" "}
                                  {visitor.flatNumber} • {visitor.purpose}
                                </p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="text-sm font-medium text-gray-900">
                                {new Date(
                                  visitor.checkInTime
                                ).toLocaleTimeString([], {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                })}
                              </p>
                              <span
                                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                  visitor.status === "approved"
                                    ? "bg-green-100 text-green-800"
                                    : "bg-yellow-100 text-yellow-800"
                                } mt-1`}
                              >
                                {visitor.status}
                              </span>
                            </div>
                          </div>
                        ))}
                    </div>
                    <button className="w-full mt-4 px-4 py-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors font-medium">
                      View All Entries →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </GuardLayout>
  );
};

export default VisitorVerificationDashboard;
