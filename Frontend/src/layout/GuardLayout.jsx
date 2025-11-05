import React from "react";
import Navbar from "../components/navbar/Navbar";
import GuardSidebar from "../components/sidebar/GuardSidebar";

const GuardLayout = ({ children }) => {
  return (
    <div>
      <Navbar />
      <GuardSidebar />
      <main>{children}</main>
    </div>
  );
};

export default GuardLayout;
