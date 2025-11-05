import React from "react";

const SidebarCardItem = ({ card, isActive, onClick, sidebarCollapsed }) => (
  <button
    onClick={() => onClick(card.route)}
    className={`w-full flex items-center ${
      sidebarCollapsed ? "justify-center" : "space-x-3"
    } px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 relative ${
      isActive ? "text-gray-900" : "text-gray-700 hover:bg-gray-100"
    }`}
    title={sidebarCollapsed ? card.title : undefined}
  >
    <div className="w-6 h-6 flex items-center justify-center flex-shrink-0">
      {card.icon}
    </div>
    {!sidebarCollapsed && (
      <>
        <span className="truncate flex-1 text-left">{card.title}</span>
      </>
    )}
    {isActive && (
      <div className="absolute bottom-0 left-0 right-6 h-1 bg-gradient-to-r from-cyan-400 via-white to-yellow-400" />
    )}
  </button>
);

export default SidebarCardItem;
