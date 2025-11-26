import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getSocietyInfo } from "../../features/SocietyAdminSlice";
import {
  Building2,
  MapPin,
  Home,
  DoorOpen,
  Users,
  Calendar,
  Phone,
  Mail,
  TrendingUp,
  Clock,
  Edit,
  CheckCircle,
  AlertCircle,
  Package,
} from "lucide-react";
import SocietyAdminLayout from "../../layout/SocietyAdminLayout";

const SocietyInfo = () => {
  const dispatch = useDispatch();
  const { society, loading, error } = useSelector(
    (state) => state.societyAdmin
  );
  const hasFetchedRef = useRef(false);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    if (!hasFetchedRef.current && !loading) {
      hasFetchedRef.current = true;
      dispatch(getSocietyInfo());
    }
  }, [dispatch, loading]);

  if (loading) {
    return (
      <SocietyAdminLayout>
        <div className="flex items-center justify-center h-screen bg-slate-50">
          <div className="text-center">
            <div className="relative w-16 h-16 mx-auto mb-4">
              <div className="absolute top-0 left-0 w-full h-full border-4 border-slate-200 rounded-full"></div>
              <div className="absolute top-0 left-0 w-full h-full border-4 border-indigo-600 rounded-full animate-spin border-t-transparent"></div>
            </div>
            <div className="text-lg font-semibold text-slate-700">
              Loading society information...
            </div>
          </div>
        </div>
      </SocietyAdminLayout>
    );
  }

  if (error) {
    return (
      <SocietyAdminLayout>
        <div className="flex items-center justify-center h-screen bg-slate-50">
          <div className="text-center p-8 bg-white rounded-xl shadow-lg max-w-md border border-red-100">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertCircle className="text-red-600" size={32} />
            </div>
            <div className="text-xl font-bold text-slate-900 mb-2">
              Unable to Load Society Information
            </div>
            <div className="text-slate-600 mb-6">{error}</div>
            <button
              onClick={() => {
                hasFetchedRef.current = false;
                dispatch(getSocietyInfo());
              }}
              className="px-6 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all font-medium shadow-sm"
            >
              Try Again
            </button>
          </div>
        </div>
      </SocietyAdminLayout>
    );
  }

  const StatCard = ({
    icon: Icon,
    label,
    value,
    sublabel,
    bgColor,
    iconColor,
    trend,
  }) => (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200 hover:shadow-md transition-all duration-200 group">
      <div className="flex items-start justify-between mb-3">
        <div
          className={`${bgColor} p-3 rounded-lg group-hover:scale-110 transition-transform duration-200`}
        >
          <Icon className={`${iconColor}`} size={22} />
        </div>
        {trend && (
          <div className="flex items-center gap-1 text-xs font-semibold text-green-600">
            <TrendingUp size={12} />
            <span>{trend}</span>
          </div>
        )}
      </div>
      <div>
        <p className="text-2xl font-bold text-slate-900 mb-1">{value}</p>
        <p className="text-sm font-medium text-slate-600">{label}</p>
        {sublabel && <p className="text-xs text-slate-500 mt-1">{sublabel}</p>}
      </div>
    </div>
  );

  const InfoRow = ({ label, value, icon: Icon }) => (
    <div className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0">
      <div className="flex items-center gap-2 text-slate-600">
        {Icon && <Icon size={16} />}
        <span className="text-sm font-medium">{label}</span>
      </div>
      <span className="text-sm font-semibold text-slate-900">{value}</span>
    </div>
  );

  const tabs = [{ id: "overview", label: "Overview", icon: Home }];

  return (
    <SocietyAdminLayout>
      <div className="h-full bg-gradient-to-br from-slate-50 via-white to-slate-50 flex flex-col">
        {/* Professional Header with Hero Section */}
        <div className="bg-white border-b border-slate-200 shadow-sm flex-shrink-0">
          {/* Hero Banner */}
          <div className="bg-gradient-to-br from-indigo-600 via-indigo-700 to-indigo-800 px-8 py-8">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-white/10 backdrop-blur-sm p-3 rounded-xl">
                    <Building2 className="text-white" size={28} />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-white tracking-tight">
                      {society?.name || "Society Name"}
                    </h1>
                    <div className="flex items-center gap-2 text-indigo-100 mt-1">
                      <MapPin size={14} />
                      <span className="text-sm">
                        {society?.address || "Address"},{" "}
                        {society?.city || "City"} -{" "}
                        {society?.pincode || "000000"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl px-4 py-3 border border-white/20">
                  <p className="text-xs text-indigo-200 mb-1">Society ID</p>
                  <p className="text-sm font-bold text-white">
                    SOC-{society?.pincode || "000000"}
                  </p>
                </div>
              </div>
            </div>

            {/* Status Indicators */}
            <div className="flex items-center gap-4 mt-6">
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
                <Calendar size={14} className="text-indigo-200" />
                <span className="text-sm text-white">
                  Est.{" "}
                  {society?.createdAt
                    ? new Date(society.createdAt).toLocaleDateString("en-IN", {
                        month: "short",
                        year: "numeric",
                      })
                    : "N/A"}
                </span>
              </div>
            </div>
          </div>

          {/* Tabs Navigation */}
          <div className="px-8">
            <div className="flex items-center gap-1 -mb-px">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-6 py-4 font-medium text-sm transition-all relative ${
                    activeTab === tab.id
                      ? "text-indigo-600"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <tab.icon size={18} />
                  {tab.label}
                  {activeTab === tab.id && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600"></div>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content - Scrollable */}
        <div className="flex-1 overflow-y-auto">
          <div className="px-8 py-6 space-y-6">
            {activeTab === "overview" && (
              <>
                {/* Primary Stats Grid */}
                <div>
                  <h2 className="text-lg font-bold text-slate-900 mb-4">
                    Key Metrics
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    <StatCard
                      icon={Building2}
                      label="Total Buildings"
                      value={society?.numberOfBuildings || "0"}
                      sublabel="Across society"
                      bgColor="bg-purple-50"
                      iconColor="text-purple-600"
                      trend="+2.5%"
                    />
                    <StatCard
                      icon={Home}
                      label="Residential Units"
                      value={society?.totalFlats || "0"}
                      sublabel="Total flats"
                      bgColor="bg-green-50"
                      iconColor="text-green-600"
                    />
                    <StatCard
                      icon={DoorOpen}
                      label="Entry Gates"
                      value={society?.gateCount || "0"}
                      sublabel="Security checkpoints"
                      bgColor="bg-orange-50"
                      iconColor="text-orange-600"
                    />
                    <StatCard
                      icon={Users}
                      label="Active Members"
                      value="248"
                      sublabel="Registered residents"
                      bgColor="bg-blue-50"
                      iconColor="text-blue-600"
                      trend="+12"
                    />
                  </div>
                </div>

                {/* Two Column Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
                  {/* Society Details Card */}
                  <div className="lg:col-span-1 bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                    <div className="flex items-center justify-between mb-5">
                      <h2 className="text-lg font-bold text-slate-900">
                        Society Details
                      </h2>
                      <button className="text-indigo-600 hover:bg-indigo-50 p-2 rounded-lg transition-colors">
                        <Edit size={18} />
                      </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-1">
                        <InfoRow
                          label="Full Address"
                          value={society?.address || "N/A"}
                          icon={MapPin}
                        />
                        <InfoRow label="City" value={society?.city || "N/A"} />
                        <InfoRow
                          label="Pincode"
                          value={society?.pincode || "N/A"}
                        />
                        <InfoRow
                          label="State"
                          value={society?.state || "Maharashtra"}
                        />
                      </div>
                      <div className="space-y-1">
                        <InfoRow
                          label="Contact Number"
                          value="+91 98765 43210"
                          icon={Phone}
                        />
                        <InfoRow
                          label="Email"
                          value="admin@society.com"
                          icon={Mail}
                        />
                        <InfoRow
                          label="Registration No."
                          value="SOC/2024/1234"
                        />
                        <InfoRow label="Admin" value="John Doe" icon={Users} />
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </SocietyAdminLayout>
  );
};

export default SocietyInfo;
