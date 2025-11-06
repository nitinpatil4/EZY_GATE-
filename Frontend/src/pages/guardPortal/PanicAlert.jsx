import React, { useState } from "react";
import { AlertTriangle, CheckCircle, PhoneCall, MapPin } from "lucide-react";
import GuardLayout from "../../layout/GuardLayout";
const PanicAlert = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const alerts = [
    {
      id: 1,
      resident: "Rajesh Sharma",
      flat: "A-101",
      time: "2025-08-16 10:30 AM",
      location: "Building A - Lobby",
      status: "Active",
    },
    {
      id: 2,
      resident: "Sneha Kapoor",
      flat: "B-202",
      time: "2025-08-15 08:45 PM",
      location: "Building B - Parking",
      status: "Resolved",
    },
  ];

  const emergencyContacts = [
    { id: 1, name: "Local Police", phone: "100" },
    { id: 2, name: "Fire Department", phone: "101" },
    { id: 3, name: "Ambulance", phone: "102" },
    { id: 4, name: "Society Manager", phone: "9876543210" },
  ];

  return (
    <GuardLayout>
      <div className="min-h-screen bg-gray-50 flex">
        <div className="flex-1 overflow-auto p-6">
          <div className="w-full max-w-7xl bg-white shadow-lg rounded-2xl border border-gray-200 overflow-hidden">
            {/* Header */}
            <div className="px-8 py-6 border-b border-gray-200 bg-gray-50">
              <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
                <AlertTriangle size={28} className="text-red-600" />
                Panic Alert / Emergency
              </h1>
              <p className="text-gray-600 mt-1">
                Guards can monitor and respond to emergency alerts raised by
                residents.
              </p>
            </div>

            {/* Main Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-8">
              {/* Left Section - Active Alerts */}
              <div className="lg:col-span-2">
                <h2 className="text-lg font-semibold text-gray-800 mb-4">
                  Active & Recent Alerts
                </h2>
                <div className="space-y-4">
                  {alerts.map((alert) => (
                    <div
                      key={alert.id}
                      className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition"
                    >
                      <div className="flex justify-between items-center">
                        <h3 className="text-lg font-bold text-gray-800">
                          {alert.resident}{" "}
                          <span className="text-gray-500">({alert.flat})</span>
                        </h3>
                        <span
                          className={`px-3 py-1 rounded-full text-sm font-medium ${
                            alert.status === "Active"
                              ? "bg-red-100 text-red-700"
                              : "bg-emerald-100 text-emerald-700"
                          }`}
                        >
                          {alert.status}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mt-1 flex items-center gap-2">
                        <MapPin size={16} className="text-blue-500" />{" "}
                        {alert.location}
                      </p>
                      <p className="text-sm text-gray-500 mt-1">
                        ⏱ {alert.time}
                      </p>

                      {/* Actions */}
                      {alert.status === "Active" && (
                        <div className="mt-4 flex gap-3">
                          <button className="px-4 py-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm flex items-center gap-2">
                            <CheckCircle size={16} /> Mark as Resolved
                          </button>
                          <button className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                            <PhoneCall size={16} /> Call Resident
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Section - Emergency Contacts */}
              <div>
                <h2 className="text-lg font-semibold text-gray-800 mb-4">
                  Emergency Contacts
                </h2>
                <div className="space-y-3">
                  {emergencyContacts.map((c) => (
                    <div
                      key={c.id}
                      className="p-4 bg-gray-50 rounded-lg border border-gray-200 flex items-center justify-between hover:bg-gray-100 transition"
                    >
                      <div>
                        <p className="font-medium text-gray-800">{c.name}</p>
                        <p className="text-sm text-gray-600">{c.phone}</p>
                      </div>
                      <button className="px-3 py-1 rounded-lg bg-blue-600 text-white hover:bg-blue-700 shadow-sm flex items-center gap-1 text-sm">
                        <PhoneCall size={14} /> Call
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </GuardLayout>
  );
};

export default PanicAlert;
