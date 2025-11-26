import React from "react";
import { CalendarClock, Tag } from "lucide-react";

const ViewNoticeModal = ({ notice, onClose, getCategoryColor, formatDate }) => {
  if (!notice) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6">
        {/* Header */}
        <div className="flex justify-between items-start mb-4">
          <h2 className="text-2xl font-bold text-gray-900">{notice.title}</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl leading-none"
          >
            ×
          </button>
        </div>

        {/* Category Badge */}
        <span
          className={`px-2 py-1 text-xs font-medium rounded border inline-flex items-center gap-1 ${getCategoryColor(
            notice.category
          )}`}
        >
          <Tag className="w-4 h-4" />
          {notice.category}
        </span>

        {/* Date */}
        <div className="flex items-center gap-2 mt-3 text-sm text-gray-600">
          <CalendarClock className="w-4 h-4" />
          <span>{formatDate(notice.date)}</span>
        </div>

        {/* Description */}
        <div className="mt-5">
          <p className="text-gray-700 leading-relaxed whitespace-pre-line">
            {notice.description}
          </p>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 pt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ViewNoticeModal;
