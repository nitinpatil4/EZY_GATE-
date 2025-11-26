import React, { useEffect } from "react";
import { CalendarDays, Tag, X } from "lucide-react";

const ViewNoticeModal = ({ isOpen, notice, onClose }) => {
  // Close modal on Escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  if (!isOpen || !notice) return null;

  // Category color mapping
  const getCategoryColor = (category) => {
    switch (category) {
      case "General":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "Maintenance":
        return "bg-orange-100 text-orange-800 border-orange-200";
      case "Events":
        return "bg-purple-100 text-purple-800 border-purple-200";
      case "Emergency":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const noticeDate = new Date(notice.date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      {/* Backdrop */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Modal */}
      <div className="relative bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-start mb-4">
            <h2 className="text-2xl font-bold text-gray-900">Notice Details</h2>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 text-2xl"
            >
              ×
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {notice.title}
              </h3>
              <div className="flex flex-wrap gap-2 mb-4">
                <span
                  className={`px-3 py-1 text-sm font-medium rounded border flex items-center gap-1 ${getCategoryColor(
                    notice.category
                  )}`}
                >
                  <Tag className="w-4 h-4" />
                  {notice.category}
                </span>
                <span className="px-3 py-1 text-sm font-medium rounded border bg-gray-100 text-gray-800 border-gray-200 flex items-center gap-1">
                  <CalendarDays className="w-4 h-4" />
                  {noticeDate}
                </span>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Description</h4>
              <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                {notice.description}
              </p>
            </div>

            <div className="flex gap-2 pt-4 border-t">
              <button
                onClick={onClose}
                className="flex-1 px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewNoticeModal;
