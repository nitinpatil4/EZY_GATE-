import React from "react";
import Sidebar from "../../components/Sidebar";

const SocietyAdminSidebar = ({
  sidebarCollapsed,
  setSidebarCollapsed,
  activeRoute,
  handleCardClick,
}) => {
  const cards = [
    // Add society admin specific cards here
  ];

  return (
    <Sidebar
      sidebarCollapsed={sidebarCollapsed}
      setSidebarCollapsed={setSidebarCollapsed}
      cards={cards}
      activeRoute={activeRoute}
      handleCardClick={handleCardClick}
      portalName="Society Admin Portal"
    />
  );
};

export default SocietyAdminSidebar;
