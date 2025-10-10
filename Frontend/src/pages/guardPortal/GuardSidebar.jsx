import React from "react";
import Sidebar from "../../components/Sidebar";

const GuardSidebar = ({
  sidebarCollapsed,
  setSidebarCollapsed,
  activeRoute,
  handleCardClick,
}) => {
  const cards = [
    // Add guard specific cards here
  ];

  return (
    <Sidebar
      sidebarCollapsed={sidebarCollapsed}
      setSidebarCollapsed={setSidebarCollapsed}
      cards={cards}
      activeRoute={activeRoute}
      handleCardClick={handleCardClick}
      portalName="Guard Portal"
    />
  );
};

export default GuardSidebar;
