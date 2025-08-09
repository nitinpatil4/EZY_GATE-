import React from "react";
import { useNavigate } from "react-router-dom";
import { Building, Home, Shield } from "lucide-react";

const Role = () => {
  const navigate = useNavigate();

  const handleRoleSelect = (role) => {
    navigate(`/signup/${role}`);
  };

  const roles = [
    {
      name: "Society Admin",
      role: "society_admin",
      icon: <Building className="w-12 h-12 text-blue-500" />,
      description: "Manage society settings, members, and facilities.",
    },
    {
      name: "Resident",
      role: "resident",
      icon: <Home className="w-12 h-12 text-green-500" />,
      description: "Access community features and manage your household.",
    },
    {
      name: "Guard",
      role: "guard",
      icon: <Shield className="w-12 h-12 text-gray-700" />,
      description: "Monitor entries, exits, and ensure security.",
    },
  ];

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-50 to-gray-200 p-4">
      <div className="w-full max-w-4xl p-8 space-y-8 bg-white rounded-lg shadow-lg">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900">
            Choose Your Role
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Select the role that best describes you to get started.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {roles.map((roleItem) => (
            <div
              key={roleItem.role}
              onClick={() => handleRoleSelect(roleItem.role)}
              className="cursor-pointer p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1 flex flex-col items-center text-center border border-gray-200"
            >
              <div className="mb-4">{roleItem.icon}</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                {roleItem.name}
              </h3>
              <p className="text-gray-600 text-sm">{roleItem.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Role;
