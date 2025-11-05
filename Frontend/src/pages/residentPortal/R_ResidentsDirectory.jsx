import React, { useState } from "react";
import ResidentSidebar from "../../components/sidebar/ResidentSidebar";

import { useNavigate } from "react-router";

const R_ResidentDirectory = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeRoute, setActiveRoute] = useState("");
  const navigate = useNavigate();

  const handleCardClick = (route) => {
    setActiveRoute(route);
    navigate(route);
  };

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
          <div className="p-10 space-y-10">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="p-6 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-2xl shadow-sm border border-emerald-200">
                <h2 className="text-xl font-semibold text-emerald-900 flex items-center gap-2 mb-4">
                  <User size={22} /> Resident Directory
                </h2>
                <p className="mb-2 text-emerald-800">
                  <span className="font-medium">Total Residents:</span> 120
                </p>
                <p className="mb-2 text-emerald-800">
                  <span className="font-medium">Active Residents:</span> 95
                </p>
                <p className="text-emerald-800">
                  <span className="font-medium">Pending Registrations:</span> 5
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default R_ResidentDirectory;
