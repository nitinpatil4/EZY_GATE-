import React from "react";

const SidebarCardItem = ({ card, isActive, onClick, sidebarCollapsed }) => (
  <button
    onClick={() => onClick(card.route)}
    className={`w-full flex items-center ${
      sidebarCollapsed ? "justify-center" : "space-x-3"
    } px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
      isActive
        ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-md"
        : "text-gray-700 hover:bg-gray-100"
    }`}
    title={sidebarCollapsed ? card.title : undefined} // Show tooltip when collapsed
  >
    <div className="w-6 h-6 flex items-center justify-center flex-shrink-0">
      {card.icon}
    </div>
    {!sidebarCollapsed && (
      <>
        <span className="truncate flex-1 text-left">{card.title}</span>
        <span
          className={`ml-auto px-2 py-1 rounded-full text-xs flex-shrink-0 ${
            isActive
              ? "bg-white bg-opacity-20 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          {card.count}
        </span>
      </>
    )}
  </button>
);

export default SidebarCardItem;
