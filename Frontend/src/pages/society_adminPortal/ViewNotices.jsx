import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getNotices } from "../../features/SocietyAdminSlice";
import SocietyAdminLayout from "../../layout/SocietyAdminLayout";
import CreatePublishNoticesModal from "./modals/CreatePublishNoticesModal";
import ViewNoticeModal from "./modals/ViewNoticeModal";
import {
  CalendarDays,
  Tag,
  Filter,
  Search,
  Plus,
  FileText,
} from "lucide-react";

const ViewNotices = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedNotice, setSelectedNotice] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [societyName, setSocietyName] = useState("");

  const dispatch = useDispatch();
  const { notices, loading, error } = useSelector(
    (state) => state.societyAdmin
  );

  useEffect(() => {
    dispatch(getNotices());
  }, [dispatch]);

  const toggleExpand = (id) => {
    setSelectedNotice(notices.find((n) => n._id === id));
  };

  // Categories
  const categories = ["General", "Maintenance", "Events", "Emergency"];

  // Filter notices
  const filteredNotices = notices.filter((notice) => {
    const matchesSearch =
      notice.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      notice.description?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "all" || notice.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // Category counts
  const getCategoryCount = (category) => {
    if (category === "all") return notices.length;
    return notices.filter((n) => n.category === category).length;
  };

  if (loading && notices.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading notices...</p>
        </div>
      </div>
    );
  }

  return (
    <SocietyAdminLayout>
      <div className="flex min-h-screen bg-gray-50">
        <div className="flex-1 p-6">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="mb-6 flex justify-between items-start">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  Society Notices
                </h1>
                <p className="text-gray-600 mt-1">{societyName}</p>
              </div>
              <button
                onClick={() => setIsModalOpen(true)}
                className="px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow transition flex items-center gap-2"
              >
                <Plus size={18} />
                Publish Notice
              </button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-white rounded-lg shadow p-4">
                <div className="text-sm text-gray-600">Total Notices</div>
                <div className="text-2xl font-bold text-gray-900">
                  {notices.length}
                </div>
              </div>
              <div className="bg-white rounded-lg shadow p-4">
                <div className="text-sm text-gray-600">General</div>
                <div className="text-2xl font-bold text-blue-600">
                  {getCategoryCount("General")}
                </div>
              </div>
              <div className="bg-white rounded-lg shadow p-4">
                <div className="text-sm text-gray-600">Maintenance</div>
                <div className="text-2xl font-bold text-orange-600">
                  {getCategoryCount("Maintenance")}
                </div>
              </div>
              <div className="bg-white rounded-lg shadow p-4">
                <div className="text-sm text-gray-600">Emergency</div>
                <div className="text-2xl font-bold text-red-600">
                  {getCategoryCount("Emergency")}
                </div>
              </div>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-lg shadow p-4 mb-6">
              <div className="flex items-center gap-2 mb-4">
                <Filter className="w-5 h-5 text-gray-600" />
                <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Search */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search notices..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                {/* Category Filter */}
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">All Categories</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 text-red-700 border border-red-200 rounded-lg p-4 mb-6">
                {error}
              </div>
            )}

            {/* Notices List */}
            <div className="space-y-4">
              {filteredNotices.length === 0 ? (
                <div className="bg-white rounded-lg shadow p-8 text-center">
                  <p className="text-gray-500">No notices found</p>
                </div>
              ) : (
                filteredNotices.map((notice) => {
                  const noticeDate = new Date(notice.date).toLocaleDateString(
                    "en-IN",
                    { day: "2-digit", month: "short", year: "numeric" }
                  );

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

                  return (
                    <div
                      key={notice._id}
                      className="bg-white rounded-lg shadow hover:shadow-md transition-shadow p-6"
                    >
                      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-gray-900 mb-2">
                            {notice.title}
                          </h3>
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`px-2 py-1 text-xs font-medium rounded border flex items-center gap-1 ${getCategoryColor(
                                notice.category
                              )}`}
                            >
                              <Tag className="w-3 h-3" />
                              {notice.category}
                            </span>
                            <span className="px-2 py-1 text-xs font-medium rounded border bg-gray-100 text-gray-800 border-gray-200 flex items-center gap-1">
                              <CalendarDays className="w-3 h-3" />
                              {noticeDate}
                            </span>
                          </div>
                        </div>

                        {/* Action Button */}
                        <div className="flex lg:flex-col gap-2">
                          <button
                            onClick={() => toggleExpand(notice._id)}
                            className="px-4 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50 border border-blue-600 rounded-lg transition-colors"
                          >
                            View Details
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>

      <CreatePublishNoticesModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

      {/* View Notice Details Modal */}
      <ViewNoticeModal
        isOpen={selectedNotice !== null}
        notice={selectedNotice}
        onClose={() => setSelectedNotice(null)}
      />
    </SocietyAdminLayout>
  );
};

export default ViewNotices;
