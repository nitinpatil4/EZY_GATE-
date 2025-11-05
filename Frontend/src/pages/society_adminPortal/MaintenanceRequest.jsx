import React from "react";
import SocietyAdminLayout from "../../layout/SocietyAdminLayout";

const MaintenanceRequest = () => {
  return (
    <SocietyAdminLayout>
      <div className="flex">
        <div className="min-h-screen bg-gray-50 flex-grow p-6">
          <div className="max-w-7xl mx-auto bg-white rounded-xl shadow-md p-6 md:p-8">
            <h1 className="text-3xl font-bold text-gray-800">
              Maintenance Requests
            </h1>
            <p className="text-gray-600 mt-2">
              This page is under construction. Maintenance request management
              will be available here.
            </p>
          </div>
        </div>
      </div>
    </SocietyAdminLayout>
  );
};

export default MaintenanceRequest;
