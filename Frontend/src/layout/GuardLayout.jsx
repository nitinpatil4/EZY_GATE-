import React from "react";
import Navbar from "../components/navbar/Navbar";
import GuardSidebar from "../components/sidebar/role_sidebars/GuardSidebar";

const GuardLayout = ({ children }) => {
  return (
    <div className="flex h-screen bg-gray-100">
      <GuardSidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar role={"g"} />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-200 p-1 ">
          {children}
        </main>
      </div>
    </div>
  );
};

export default GuardLayout;
