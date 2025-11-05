import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

const Navbar = () => {
  const [showSocietyMenu, setShowSocietyMenu] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-3">
      <div className="flex items-center justify-end gap-4">
        {/* Society Selector */}
        <div className="relative">
          <button
            onClick={() => {
              setShowSocietyMenu(!showSocietyMenu);
              setShowProfileMenu(false);
            }}
            className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <span className="text-sm font-medium text-gray-700">
              MyGate Dev
            </span>
            <ChevronDown className="w-4 h-4 text-gray-500" />
          </button>

          {showSocietyMenu && (
            <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden">
              <div className="py-1">
                <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                  MyGate Dev
                </button>
                <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                  Sunshine Residency
                </button>
                <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                  Green Valley Apartments
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Help Icon */}
        <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
          <HelpCircle className="w-5 h-5 text-gray-500" />
        </button>

        {/* Profile Section */}
        <div className="relative">
          <button
            onClick={() => {
              setShowProfileMenu(!showProfileMenu);
              setShowSocietyMenu(false);
            }}
            className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-red-400 to-pink-500 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-semibold">A</span>
            </div>
            <div className="text-left">
              <p className="text-sm font-medium text-gray-900">Ankitha</p>
              <p className="text-xs text-gray-500">Society Admin</p>
            </div>
            <ChevronDown className="w-4 h-4 text-gray-500" />
          </button>

          {showProfileMenu && (
            <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden">
              <div className="p-3 border-b border-gray-200">
                <p className="font-medium text-sm text-gray-900">Ankitha</p>
                <p className="text-xs text-gray-500">ankitha@mygate.com</p>
              </div>
              <div className="py-1">
                <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                  My Profile
                </button>
                <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                  Settings
                </button>
                <button className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors">
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
