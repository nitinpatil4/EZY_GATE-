import React from "react";
import Navbar from "../components/Navbar";

const MainLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-green-950 text-neutral-200">
      <Navbar />
      <main>{children}</main>
    </div>
  );
};

export default MainLayout;
