import React from "react";
import HomePageNavbar from "../components/navbar/HomePageNavbar";

const MainLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-green-950 text-neutral-200">
      <HomePageNavbar />
      <main>{children}</main>
    </div>
  );
};

export default MainLayout;
