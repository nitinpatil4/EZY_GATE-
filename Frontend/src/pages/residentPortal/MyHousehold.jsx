import React, { useState } from "react";
import { Phone, User, Car, Home, PlusCircle } from "lucide-react";
import ResidentSidebar from "../../components/sidebar/role_sidebars/ResidentSidebar";

import { useNavigate } from "react-router";

const MyHousehold = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeRoute, setActiveRoute] = useState("");
  const navigate = useNavigate();

  const handleCardClick = (route) => {
    setActiveRoute(route);
    navigate(route);
  };

  const household = {
    flatNumber: "A-105",
    owner: "Rohit Sharma",
    type: "Owner", // or "Tenant"
  };

  const familyMembers = [
    { name: "Rohit Sharma", relation: "Self", phone: "9876543210" },
    { name: "Anjali Sharma", relation: "Spouse", phone: "9876501234" },
    { name: "Aryan Sharma", relation: "Son", phone: "9876512345" },
  ];

  const services = [
    { name: "Maid - Kavita", role: "Cleaning", time: "9 AM - 11 AM" },
    { name: "Driver - Suresh", role: "Car Driver", time: "8 AM - 8 PM" },
    { name: "Cook - Lata", role: "Cooking", time: "7 AM - 10 AM" },
  ];

  const vehicles = [
    { number: "MH 12 AB 4321", type: "Car", parking: "P1-14" },
    { number: "MH 12 XY 8765", type: "Bike", parking: "P2-07" },
  ];

  return (
    <ResidentLayout>
      <div className="flex min-h-screen bg-gray-50">
        <div className="flex-1 p-4 sm:p-6 md:p-8">
          <div className="w-full max-w-6xl mx-auto bg-white rounded-xl shadow-md p-6 md:p-8">
            {/* Title */}
            <h1 className="text-3xl font-bold text-gray-800 text-center mb-6">
              🏠 My Household
            </h1>

            {/* Household Info */}
            <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg shadow-sm mb-8">
              <h2 className="text-xl font-semibold text-gray-700 flex items-center gap-2">
                <Home size={22} /> Household Information
              </h2>
              <p className="mt-2 text-gray-700">
                <span className="font-medium">Flat Number:</span>{" "}
                {household.flatNumber}
              </p>
              <p className="text-gray-700">
                <span className="font-medium">Owner:</span> {household.owner}
              </p>
              <p className="text-gray-700">
                <span className="font-medium">Type:</span> {household.type}
              </p>
            </div>

            {/* Family Members */}
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-gray-700 mb-4">
                👨‍👩‍👧‍👦 Family Members
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {familyMembers.map((member, idx) => (
                  <div
                    key={idx}
                    className="p-4 bg-gray-50 border rounded-lg shadow-sm hover:shadow-md transition"
                  >
                    <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                      <User size={18} /> {member.name}
                    </h3>
                    <p className="text-gray-600">Relation: {member.relation}</p>
                    <p className="text-gray-600 flex items-center gap-1">
                      <Phone size={16} /> {member.phone}
                    </p>
                  </div>
                ))}
              </div>
              <button className="mt-4 flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                <PlusCircle size={18} /> Add Family Member
              </button>
            </div>

            {/* Services */}
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-gray-700 mb-4">
                🧹 Services Linked
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {services.map((service, idx) => (
                  <div
                    key={idx}
                    className="p-4 bg-gray-50 border rounded-lg shadow-sm hover:shadow-md transition"
                  >
                    <h3 className="text-lg font-bold text-gray-800">
                      {service.name}
                    </h3>
                    <p className="text-gray-600">Role: {service.role}</p>
                    <p className="text-gray-600">Timing: {service.time}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Vehicles */}
            <div>
              <h2 className="text-xl font-semibold text-gray-700 mb-4">
                🚗 Vehicles Registered
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {vehicles.map((vehicle, idx) => (
                  <div
                    key={idx}
                    className="p-4 bg-gray-50 border rounded-lg shadow-sm hover:shadow-md transition"
                  >
                    <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                      <Car size={18} /> {vehicle.number}
                    </h3>
                    <p className="text-gray-600">Type: {vehicle.type}</p>
                    <p className="text-gray-600">
                      Parking Slot: {vehicle.parking}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </ResidentLayout>
  );
};

export default MyHousehold;
