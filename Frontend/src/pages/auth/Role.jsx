import React from "react";
import { useNavigate } from "react-router-dom";

const Role = () => {
  const navigate = useNavigate();

  const handleRoleSelect = (role) => {
    console.log(role);

    navigate(`/signup/${role}`);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <h2 className="text-2xl font-bold mb-8">Select Your Role</h2>
      <div className="space-y-4 w-full max-w-xs">
        <button
          onClick={() => handleRoleSelect("society_admin")}
          className="w-full py-3 px-4 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
        >
          Society Admin
        </button>
        <button
          onClick={() => handleRoleSelect("resident")}
          className="w-full py-3 px-4 bg-green-600 text-white rounded hover:bg-green-700 transition"
        >
          Resident
        </button>
        <button
          onClick={() => handleRoleSelect("guard")}
          className="w-full py-3 px-4 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition"
        >
          Guard
        </button>
      </div>
    </div>
  );
};

export default Role;
