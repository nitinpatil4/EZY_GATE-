import React from "react";
import Navbar from "../components/navbar/Navbar";
import ResidentSidebar from "../components/sidebar/ResidentSidebar";

const ResidentLayout = ({ children }) => {
  return (
    <div>
      <Navbar />
      <ResidentSidebar />
      <main>{children}</main>
    </div>
  );
};

export default ResidentLayout;
