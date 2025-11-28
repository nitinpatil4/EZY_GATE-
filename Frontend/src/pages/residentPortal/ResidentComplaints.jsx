import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getComplaints } from "../../features/ResidentSlice";
import {
  FileText,
  Search,
  Plus,
  Eye,
  Clock,
  AlertCircle,
  CheckCircle,
  Wrench,
  Zap,
  Sparkles,
  Shield,
  Car,
  Volume2,
  Building2,
  Droplets,
  Tag,
  MapPin,
  Calendar,
  X,
} from "lucide-react";
import RaiseComplaintModal from "./modals/RaiseComplaintModal";
import ResidentLayout from "../../layout/ResidentLayout";

const ResidentComplaints = () => {
  const dispatch = useDispatch();
  const { complaints, loading } = useSelector((s) => s.resident);

  const [activeFilter, setActiveFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [selectedComplaint, setSelectedComplaint] = useState(null);

  useEffect(() => {
    dispatch(getComplaints());
  }, [dispatch]);

  const statusTabs = {
    all: complaints?.length || 0,
    pending: complaints?.filter((c) => c.status === "pending").length || 0,
    "in-progress":
      complaints?.filter((c) => c.status === "in-progress").length || 0,
    resolved: complaints?.filter((c) => c.status === "resolved").length || 0,
  };

  const filtered =
    complaints?.filter((c) => {
      const matchesFilter = activeFilter === "all" || c.status === activeFilter;
      const matchesSearch =
        searchQuery === "" ||
        [c.title, c.category, c.description].some((v) =>
          v?.toLowerCase().includes(searchQuery.toLowerCase())
        );
      return matchesFilter && matchesSearch;
    }) || [];

  const getCategoryIcon = (cat) =>
    ({
      Plumbing: Wrench,
      Electrical: Zap,
      Cleaning: Sparkles,
      Security: Shield,
      Parking: Car,
      "Noise Complaint": Volume2,
      "Common Area": Building2,
      "Lift/Elevator": Building2,
      "Water Supply": Droplets,
    }[cat] || FileText);

  const getStatusConfig = (s) =>
    ({
      pending: {
        label: "Pending",
        color: "bg-yellow-100 border-yellow-200 text-yellow-700",
        icon: Clock,
      },
      "in-progress": {
        label: "In Progress",
        color: "bg-blue-100 border-blue-200 text-blue-700",
        icon: AlertCircle,
      },
      resolved: {
        label: "Resolved",
        color: "bg-green-100 border-green-200 text-green-700",
        icon: CheckCircle,
      },
    }[s]);

  const getUrgencyConfig = (u) =>
    ({
      low: {
        badge: "bg-green-100 border-green-200 text-green-700",
        label: "Low",
      },
      medium: {
        badge: "bg-orange-100 border-orange-200 text-orange-700",
        label: "Medium",
      },
      high: { badge: "bg-red-100 border-red-200 text-red-700", label: "High" },
    }[u]);

  return (
    <ResidentLayout>
      <div className="p-6 min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-3xl font-bold">Complaints</h1>
              <p className="text-gray-600">Track and manage your complaints</p>
            </div>
            <button
              onClick={() => setIsModalOpen(true)}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md flex items-center gap-2"
            >
              <Plus size={18} /> Raise Complaint
            </button>
          </div>

          {/* Filters */}
          <div className="bg-white rounded-xl border shadow p-4 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="relative">
                <Search
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  size={18}
                />
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search complaints..."
                  className="w-full pl-10 pr-3 py-2 border rounded-md"
                />
              </div>

              <div className="flex gap-2 overflow-x-auto">
                {Object.keys(statusTabs).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveFilter(tab)}
                    className={`px-4 py-2 text-sm rounded-md whitespace-nowrap border transition 
                      ${
                        activeFilter === tab
                          ? "bg-blue-600 text-white border-blue-600"
                          : "bg-gray-100 border-gray-300"
                      }`}
                  >
                    {tab.toUpperCase()} ({statusTabs[tab]})
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* List */}
          {loading ? (
            <div className="text-center py-10 text-gray-500">Loading...</div>
          ) : filtered.length === 0 ? (
            <div className="bg-white rounded-xl border shadow p-10 text-center">
              <FileText size={40} className="text-gray-400 mx-auto mb-4" />
              <p className="font-semibold text-gray-800 mb-2">
                No complaints found
              </p>
              <p className="text-gray-500 text-sm">
                {searchQuery
                  ? "Try changing search text"
                  : "Click Raise Complaint to add your first one"}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filtered.map((c) => {
                const S = getStatusConfig(c.status);
                const U = getUrgencyConfig(c.urgency);
                const Icon = getCategoryIcon(c.category);

                return (
                  <div
                    key={c._id}
                    className="bg-white rounded-xl border shadow hover:shadow-md transition overflow-hidden"
                  >
                    <div className="p-6">
                      <div className="flex gap-3 mb-3">
                        <div className="w-11 h-11 bg-blue-50 rounded-md flex items-center justify-center">
                          <Icon className="text-blue-600" size={22} />
                        </div>
                        <h3 className="text-lg font-semibold">{c.title}</h3>
                      </div>

                      <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-4">
                        <span className="flex items-center gap-1">
                          <MapPin size={16} /> {c.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Tag size={16} /> {c.category}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar size={16} />{" "}
                          {new Date(c.createdAt).toDateString()}
                        </span>
                      </div>

                      <div className="flex justify-between items-center pt-4 border-t">
                        <div className="flex gap-2">
                          <span
                            className={`px-3 py-1 text-xs rounded-md border inline-flex items-center gap-1 ${S.color}`}
                          >
                            <S.icon size={14} /> {S.label}
                          </span>
                          <span
                            className={`px-3 py-1 text-xs rounded-md border ${U.badge}`}
                          >
                            {U.label} Priority
                          </span>
                        </div>

                        <button
                          onClick={() => {
                            setSelectedComplaint(c);
                            setIsViewModalOpen(true);
                          }}
                          className="px-4 py-2 bg-blue-50 text-blue-700 border border-blue-200 rounded-md flex items-center gap-1"
                        >
                          <Eye size={16} /> View
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Raise Complaint Modal (BLUR BACKGROUND) */}
      {isModalOpen && (
        <div className="fixed inset-0 backdrop-blur-md bg-white/10 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl border max-w-2xl w-full overflow-hidden shadow-xl">
            <div className="flex justify-between items-center p-5 border-b">
              <h2 className="text-xl font-bold">Raise Complaint</h2>
              <button onClick={() => setIsModalOpen(false)}>
                <X size={26} className="text-gray-500 hover:text-gray-700" />
              </button>
            </div>
            <div className="p-6">
              <RaiseComplaintModal onClose={() => setIsModalOpen(false)} />
            </div>
          </div>
        </div>
      )}

      {/* View Complaint Modal (BLUR BACKGROUND) */}
      {isViewModalOpen && selectedComplaint && (
        <div className="fixed inset-0 backdrop-blur-md bg-white/10 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl border max-w-3xl w-full overflow-hidden shadow-xl">
            <div className="flex justify-between items-center p-5 border-b">
              <h2 className="text-xl font-bold">{selectedComplaint.title}</h2>
              <button onClick={() => setIsViewModalOpen(false)}>
                <X size={26} className="text-gray-500 hover:text-gray-700" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <p className="text-gray-700 whitespace-pre-line">
                {selectedComplaint.description}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600">Category</p>
                  <p className="font-semibold">{selectedComplaint.category}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600">Location</p>
                  <p className="font-semibold">{selectedComplaint.location}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600">Submitted</p>
                  <p className="font-semibold">
                    {new Date(selectedComplaint.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t text-right">
                <button
                  onClick={() => setIsViewModalOpen(false)}
                  className="px-5 py-2 bg-gray-200 hover:bg-gray-300 rounded-md text-gray-700"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </ResidentLayout>
  );
};

export default ResidentComplaints;
