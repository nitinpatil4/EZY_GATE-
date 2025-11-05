import React, { useState } from "react";
import { Phone, Mail } from "lucide-react";
import ResidentSidebar from "../../components/sidebar/ResidentSidebar";

import { useNavigate } from "react-router";

const ImportantContacts = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeRoute, setActiveRoute] = useState("");
  const navigate = useNavigate();

  const handleCardClick = (route) => {
    setActiveRoute(route);
    navigate(route);
  };

  const contacts = [
    {
      category: "Emergency Services",
      list: [
        { name: "Police", phone: "100", email: "police@help.com" },
        { name: "Fire Department", phone: "101", email: "fire@help.com" },
        { name: "Ambulance", phone: "102", email: "ambulance@help.com" },
      ],
    },
    {
      category: "Society Contacts",
      list: [
        {
          name: "Society Manager",
          phone: "9876543210",
          email: "manager@society.com",
        },
        {
          name: "Security Head",
          phone: "9876501234",
          email: "security@society.com",
        },
        {
          name: "Maintenance Incharge",
          phone: "9876512345",
          email: "maintenance@society.com",
        },
      ],
    },
    {
      category: "Healthcare",
      list: [
        {
          name: "City Hospital",
          phone: "9876523456",
          email: "info@cityhospital.com",
        },
        {
          name: "Nearby Clinic",
          phone: "9876534567",
          email: "clinic@health.com",
        },
        {
          name: "24x7 Pharmacy",
          phone: "9876545678",
          email: "pharmacy@meds.com",
        },
      ],
    },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      <ResidentSidebar
        sidebarCollapsed={sidebarCollapsed}
        setSidebarCollapsed={setSidebarCollapsed}
        activeRoute={activeRoute}
        handleCardClick={handleCardClick}
      />
      <div className="flex-1 p-4 sm:p-6 md:p-8">
        <div className="w-full max-w-5xl mx-auto bg-white rounded-xl shadow-md p-6 md:p-8">
          {/* Title */}
          <h1 className="text-3xl font-bold text-gray-800 text-center mb-6">
            📞 Important Contacts
          </h1>

          {/* Categories */}
          <div className="space-y-8">
            {contacts.map((section, index) => (
              <div key={index}>
                <h2 className="text-xl font-semibold text-gray-700 mb-4">
                  {section.category}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {section.list.map((contact, idx) => (
                    <div
                      key={idx}
                      className="p-4 bg-gray-50 border rounded-lg shadow-sm hover:shadow-md transition"
                    >
                      <h3 className="text-lg font-bold text-gray-800">
                        {contact.name}
                      </h3>
                      <p className="text-gray-600 mt-1">📞 {contact.phone}</p>
                      <p className="text-gray-600">✉️ {contact.email}</p>
                      <div className="mt-3 flex gap-3">
                        <a
                          href={`tel:${contact.phone}`}
                          className="flex items-center gap-1 px-3 py-1 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                        >
                          <Phone size={16} /> Call
                        </a>
                        <a
                          href={`mailto:${contact.email}`}
                          className="flex items-center gap-1 px-3 py-1 text-sm bg-green-600 text-white rounded-lg hover:bg-green-700"
                        >
                          <Mail size={16} /> Email
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Footer Note */}
          <p className="text-center text-gray-500 text-sm mt-10">
            ⚠️ Please use emergency contacts responsibly. For urgent help, call
            the relevant number immediately.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ImportantContacts;
