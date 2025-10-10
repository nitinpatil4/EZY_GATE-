import React from "react";
import { ChevronDown } from "lucide-react";
import SidebarCardItem from "./sa-dashboard/SidebarCardItem";

const Sidebar = ({
  sidebarCollapsed,
  setSidebarCollapsed,
  cards,
  activeRoute,
  handleCardClick,
  portalName,
}) => {
  return (
    <div
      className={`bg-white shadow-xl transition-all duration-300 ${
        sidebarCollapsed ? "w-16" : "w-64"
      }`}
    >
      <div className="p-4 border-b border-gray-200 flex items-center justify-between">
        {!sidebarCollapsed && (
          <div>
            <h2 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              EzyGate
            </h2>
            <p className="text-sm text-gray-600 mt-1">{portalName}</p>
          </div>
        )}
        <button
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <ChevronDown
            className={`w-5 h-5 text-gray-600 transition-transform ${
              sidebarCollapsed ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>
      <nav className="p-4 space-y-2">
        {cards.map((card, index) => (
          <SidebarCardItem
            key={index}
            card={card}
            isActive={activeRoute === card.route}
            onClick={handleCardClick}
            sidebarCollapsed={sidebarCollapsed}
          />
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;
