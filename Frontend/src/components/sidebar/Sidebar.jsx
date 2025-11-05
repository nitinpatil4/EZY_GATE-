import React from "react";
import { ChevronDown } from "lucide-react";
import SidebarCardItem from "./SidebarCardItem";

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
      <div className="p-4   flex items-center justify-between">
        {!sidebarCollapsed && (
          <div>
            <img
              src="/EzyGate_Logo.png"
              alt="EzyGate Logo"
              className="h-10 rounded-xl"
            />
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
