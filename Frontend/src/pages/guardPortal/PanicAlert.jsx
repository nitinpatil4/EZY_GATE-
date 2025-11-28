import React, { useState } from "react";
import {
  AlertTriangle,
  Clock,
  MapPin,
  Phone,
  Shield,
  CheckCircle2,
} from "lucide-react";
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
    {
      id: 3,
      resident: "Amit Verma",
      flat: "C-305",
      time: "2025-08-15 03:15 PM",
      location: "Building C - 3rd Floor",
      status: "Resolved",
    },
  ];

  const emergencyContacts = [
    { id: 1, name: "Local Police", phone: "100", icon: Shield },
    { id: 2, name: "Fire Department", phone: "101", icon: AlertTriangle },
    { id: 3, name: "Ambulance", phone: "102", icon: Phone },
    { id: 4, name: "Society Manager", phone: "9876543210", icon: Phone },
  ];

  return (
    <GuardLayout
      sidebarCollapsed={sidebarCollapsed}
      setSidebarCollapsed={setSidebarCollapsed}
    >
      <div className="min-h-screen bg-gray-50 p-6">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-red-100 p-3 rounded-lg">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Panic Alert Dashboard
              </h1>
              <p className="text-gray-600 mt-1">
                Monitor and respond to emergency alerts from residents
              </p>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  Active Alerts
                </p>
                <p className="text-3xl font-bold text-red-600 mt-2">1</p>
              </div>
              <div className="bg-red-100 p-3 rounded-lg">
                <AlertTriangle className="w-6 h-6 text-red-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  Resolved Today
                </p>
                <p className="text-3xl font-bold text-green-600 mt-2">2</p>
              </div>
              <div className="bg-green-100 p-3 rounded-lg">
                <CheckCircle2 className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  Avg Response Time
                </p>
                <p className="text-3xl font-bold text-blue-600 mt-2">3m</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-lg">
                <Clock className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Section - Active Alerts */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
              <span className="w-1 h-6 bg-red-600 rounded-full"></span>
              Recent Alerts
            </h2>

            {alerts.map((alert) => (
              <div
                key={alert.id}
                className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
              >
                <div
                  className={`h-1 ${
                    alert.status === "Active" ? "bg-red-600" : "bg-green-600"
                  }`}
                ></div>
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <div
                          className={`p-2 rounded-lg ${
                            alert.status === "Active"
                              ? "bg-red-100"
                              : "bg-green-100"
                          }`}
                        >
                          {alert.status === "Active" ? (
                            <AlertTriangle className="w-5 h-5 text-red-600" />
                          ) : (
                            <CheckCircle2 className="w-5 h-5 text-green-600" />
                          )}
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">
                            {alert.resident}
                          </h3>
                          <p className="text-sm text-gray-500">
                            Flat {alert.flat}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-2 ml-14">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <MapPin className="w-4 h-4 text-gray-400" />
                          <span>{alert.location}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Clock className="w-4 h-4 text-gray-400" />
                          <span>{alert.time}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-3">
                      <span
                        className={`px-4 py-1.5 rounded-full text-xs font-semibold ${
                          alert.status === "Active"
                            ? "bg-red-600 text-white"
                            : "bg-green-600 text-white"
                        }`}
                      >
                        {alert.status}
                      </span>
                      {alert.status === "Active" && (
                        <button className="bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                          Mark Resolved
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right Section - Emergency Contacts */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sticky top-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center gap-2">
                <Phone className="w-5 h-5 text-blue-600" />
                Emergency Contacts
              </h2>
              <div className="space-y-3">
                {emergencyContacts.map((contact) => {
                  const Icon = contact.icon;
                  return (
                    <div
                      key={contact.id}
                      className="p-4 bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg border border-gray-200 hover:border-blue-300 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="bg-white p-2 rounded-lg shadow-sm">
                          <Icon className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">
                            {contact.name}
                          </p>
                          <p className="text-lg font-mono text-blue-600">
                            {contact.phone}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-xs text-blue-800 font-medium">
                  💡 Quick Tip: Keep this list handy for immediate response
                  during emergencies
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </GuardLayout>
  );
};

export default PanicAlert;
