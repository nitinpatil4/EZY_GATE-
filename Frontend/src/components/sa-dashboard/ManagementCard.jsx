import React from "react";
import { ChevronDown, TrendingUp, TrendingDown } from "lucide-react";

const ManagementCard = ({
  card,
  isActive,
  onClick,
  onMouseEnter,
  onMouseLeave,
}) => (
  <div
    className={`bg-white rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:-translate-y-1 ${
      isActive ? "ring-2 ring-indigo-500 ring-opacity-50 shadow-lg" : ""
    }`}
    onClick={() => onClick(card.route)}
    onMouseEnter={onMouseEnter}
    onMouseLeave={onMouseLeave}
  >
    <div className="p-6">
      {/* Card Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-md">
          <div className="text-white">{card.icon}</div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-gray-900">{card.count}</div>
          <div className="text-xs text-gray-500">{card.label}</div>
        </div>
      </div>

      {/* Card Content */}
      <div className="space-y-3">
        <h3 className="font-semibold text-gray-900 text-lg">{card.title}</h3>
        <p className="text-sm text-gray-600 leading-relaxed">
          {card.description}
        </p>
      </div>

      {/* Status and Trend */}
      <div className="mt-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div
            className={`w-2 h-2 rounded-full ${
              card.status === "active" ? "bg-emerald-500" : "bg-yellow-500"
            }`}
          ></div>
          <span className="text-xs text-gray-500 capitalize">
            {card.status}
          </span>
        </div>
        <div
          className={`flex items-center text-xs font-medium ${
            card.trendDirection === "up" ? "text-emerald-600" : "text-rose-600"
          }`}
        >
          {card.trendDirection === "up" ? (
            <TrendingUp className="w-3 h-3 mr-1" />
          ) : (
            <TrendingDown className="w-3 h-3 mr-1" />
          )}
          {card.trend}
        </div>
      </div>

      {/* Action Button */}
      <div className="mt-4">
        <button className="w-full py-2.5 bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-sm font-medium rounded-lg hover:from-indigo-600 hover:to-purple-700 transition-all duration-200 flex items-center justify-center space-x-2 shadow-md hover:shadow-lg">
          <span>Manage</span>
          <ChevronDown className="w-4 h-4" />
        </button>
      </div>
    </div>
  </div>
);

export default ManagementCard;
