import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getNotices } from "../../features/ResidentSlice";
import { Bell, Calendar, Tag, AlertCircle } from "lucide-react";
import ResidentLayout from "../../layout/ResidentLayout";
const CommunityNotices = () => {
  const dispatch = useDispatch();
  const notices = useSelector((state) => state.resident?.notices || []);

  useEffect(() => {
    dispatch(getNotices());
  }, [dispatch]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const options = { day: "2-digit", month: "short", year: "numeric" };
    return date.toLocaleDateString("en-IN", options);
  };

  const getCategoryColor = (category) => {
    const colors = {
      General: "bg-blue-100 text-blue-700 border-blue-200",
      Important: "bg-red-100 text-red-700 border-red-200",
      Maintenance: "bg-orange-100 text-orange-700 border-orange-200",
      Event: "bg-purple-100 text-purple-700 border-purple-200",
      Alert: "bg-yellow-100 text-yellow-700 border-yellow-200",
    };
    return colors[category] || colors.General;
  };

  if (!notices || notices.length === 0) {
    return (
      <ResidentLayout>
        <div className="flex">
          <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6 flex-grow">
            <div className="max-w-4xl mx-auto">
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-12 text-center">
                <Bell className="w-16 h-16 mx-auto mb-4 text-slate-300" />
                <h3 className="text-xl font-semibold text-slate-700 mb-2">
                  No Notices Yet
                </h3>
                <p className="text-slate-500">
                  Community notices will appear here when posted
                </p>
              </div>
            </div>
          </div>
        </div>
      </ResidentLayout>
    );
  }

  return (
    <ResidentLayout>
      <div className="flex">
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6 flex-grow">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
                  <Bell className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-slate-800">
                    Community Notices
                  </h1>
                  <p className="text-slate-600 text-sm">
                    Stay updated with the latest announcements
                  </p>
                </div>
              </div>
            </div>

            {/* Notices List */}
            <div className="space-y-4">
              {notices.map((notice, index) => (
                <div
                  key={notice._id || index}
                  className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-all duration-300 hover:border-blue-300"
                >
                  <div className="p-6">
                    {/* Header with Category Badge */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <span
                            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${getCategoryColor(
                              notice.category
                            )}`}
                          >
                            <Tag className="w-3 h-3" />
                            {notice.category}
                          </span>
                        </div>
                        <h2 className="text-xl font-bold text-slate-800 mb-2 leading-tight">
                          {notice.title}
                        </h2>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-slate-600 leading-relaxed mb-4">
                      {notice.description}
                    </p>

                    {/* Footer with Date */}
                    <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                      <div className="flex items-center gap-2 text-slate-500 text-sm">
                        <Calendar className="w-4 h-4" />
                        <span>{formatDate(notice.date)}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-gradient-to-br from-slate-100 to-slate-200 rounded-full flex items-center justify-center">
                          <span className="text-xs font-semibold text-slate-600">
                            SA
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Accent Bar */}
                  <div className="h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>
                </div>
              ))}
            </div>

            {/* Footer Info */}
            <div className="mt-8 text-center">
              <p className="text-sm text-slate-500">
                Showing {notices.length}{" "}
                {notices.length === 1 ? "notice" : "notices"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </ResidentLayout>
  );
};

export default CommunityNotices;
