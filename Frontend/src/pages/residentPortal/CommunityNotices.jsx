import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getNotices } from "../../features/ResidentSlice";
import { Bell, CalendarClock, Tag } from "lucide-react";
import ResidentLayout from "../../layout/ResidentLayout";
import ViewNoticeModal from "./modals/ViewNoticeModal";

const CommunityNotices = () => {
  const dispatch = useDispatch();
  const notices = useSelector((state) => state.resident?.notices || []);

  const [selectedNotice, setSelectedNotice] = useState(null);

  useEffect(() => {
    dispatch(getNotices());
  }, [dispatch]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const getCategoryColor = (category) => {
    const colors = {
      General: "bg-blue-100 text-blue-800 border-blue-200",
      Important: "bg-red-100 text-red-800 border-red-200",
      Maintenance: "bg-orange-100 text-orange-800 border-orange-200",
      Event: "bg-purple-100 text-purple-800 border-purple-200",
      Alert: "bg-yellow-100 text-yellow-800 border-yellow-200",
    };
    return colors[category] || colors.General;
  };

  return (
    <ResidentLayout>
      <div className="flex min-h-screen bg-gray-50">
        <div className="flex-1 p-6">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="mb-6 flex justify-between items-start">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
                  <Bell className="w-8 h-8 text-blue-600" />
                  Community Notices
                </h1>
                <p className="text-gray-600 mt-1">
                  Stay updated with the latest announcements.
                </p>
              </div>
            </div>

            {/* Empty State */}
            {notices.length === 0 && (
              <div className="bg-white rounded-lg shadow p-8 text-center">
                <Bell className="w-14 h-14 mx-auto mb-3 text-gray-300" />
                <p className="text-gray-600">No notices posted yet</p>
              </div>
            )}

            {/* Notices List */}
            <div className="space-y-4">
              {notices.map((notice) => (
                <div
                  key={notice._id}
                  className="bg-white rounded-lg shadow hover:shadow-md transition-shadow p-6"
                >
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                    <div className="flex-1">
                      {/* Category Badge */}
                      <span
                        className={`px-2 py-1 text-xs font-medium rounded border inline-flex items-center gap-1 ${getCategoryColor(
                          notice.category
                        )}`}
                      >
                        <Tag className="w-4 h-4" />
                        {notice.category}
                      </span>

                      {/* Title */}
                      <h3 className="text-lg font-semibold text-gray-900 mt-2">
                        {notice.title}
                      </h3>

                      {/* Date */}
                      <div className="flex items-center gap-2 mt-3 text-sm text-gray-600">
                        <CalendarClock className="w-4 h-4" />
                        <span>{formatDate(notice.date)}</span>
                      </div>
                    </div>

                    {/* View Button */}
                    <div className="flex lg:flex-col gap-2">
                      <button
                        onClick={() => setSelectedNotice(notice)}
                        className="px-4 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50 border border-blue-600 rounded-lg transition-colors"
                      >
                        View Notice
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer Count */}
            {notices.length > 0 && (
              <div className="text-center text-gray-500 text-sm mt-6">
                Showing {notices.length}{" "}
                {notices.length === 1 ? "notice" : "notices"}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modal */}
      <ViewNoticeModal
        notice={selectedNotice}
        onClose={() => setSelectedNotice(null)}
        getCategoryColor={getCategoryColor}
        formatDate={formatDate}
      />
    </ResidentLayout>
  );
};

export default CommunityNotices;
