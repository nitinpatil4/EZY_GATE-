import React, { useState } from "react";
import { Search, Filter, Plus, Edit, Trash2, Eye, Calendar, Clock, MapPin, User, Package, LogOut, LogIn } from "lucide-react";

const VisitorsDirectory = () => {
  // Sample visitor data - replace with actual API data
  const [visitors] = useState([
    {
      id: 1,
      name: "John Smith",
      phone: "+91 98765 43210",
      purpose: "Meeting with Resident",
      visitorType: "Guest",
      residentName: "Sarah Wilson",
      flat: "205",
      wing: "B",
      entryTime: "2024-01-15T10:30:00",
      exitTime: "2024-01-15T12:45:00",
      status: "Completed",
      idProof: "Aadhar Card",
      idNumber: "1234-5678-9012"
    },
    {
      id: 2,
      name: "Amazon Delivery",
      phone: "+91 98765 43211",
      purpose: "Package Delivery",
      visitorType: "Delivery",
      residentName: "Michael Chen",
      flat: "502",
      wing: "C",
      entryTime: "2024-01-15T14:20:00",
      exitTime: "2024-01-15T14:35:00",
      status: "Completed",
      idProof: "Company ID",
      idNumber: "AMZ-001"
    },
    {
      id: 3,
      name: "Maria Garcia",
      phone: "+91 98765 43212",
      purpose: "Family Visit",
      visitorType: "Guest",
      residentName: "Emily Rodriguez",
      flat: "102",
      wing: "A",
      entryTime: "2024-01-15T16:00:00",
      exitTime: null,
      status: "Inside",
      idProof: "Passport",
      idNumber: "P12345678"
    },
    {
      id: 4,
      name: "Swiggy Delivery",
      phone: "+91 98765 43213",
      purpose: "Food Delivery",
      visitorType: "Delivery",
      residentName: "David Thompson",
      flat: "408",
      wing: "B",
      entryTime: "2024-01-15T19:15:00",
      exitTime: "2024-01-15T19:25:00",
      status: "Completed",
      idProof: "Company ID",
      idNumber: "SWG-002"
    },
    {
      id: 5,
      name: "Robert Johnson",
      phone: "+91 98765 43214",
      purpose: "Business Meeting",
      visitorType: "Guest",
      residentName: "John Doe",
      flat: "301",
      wing: "A",
      entryTime: "2024-01-15T09:00:00",
      exitTime: null,
      status: "Inside",
      idProof: "Driving License",
      idNumber: "DL-12345678"
    }
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [filterVisitorType, setFilterVisitorType] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [filterDateRange, setFilterDateRange] = useState({
    startDate: "",
    endDate: ""
  });

  // Filter visitors based on search and filters
  const filteredVisitors = visitors.filter(visitor => {
    const matchesSearch = visitor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         visitor.residentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         visitor.flat.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesVisitorType = filterVisitorType === "" || visitor.visitorType === filterVisitorType;
    const matchesStatus = filterStatus === "" || visitor.status === filterStatus;
    
    let matchesDateRange = true;
    if (filterDateRange.startDate && filterDateRange.endDate) {
      const visitorDate = new Date(visitor.entryTime).toDateString();
      const startDate = new Date(filterDateRange.startDate).toDateString();
      const endDate = new Date(filterDateRange.endDate).toDateString();
      matchesDateRange = visitorDate >= startDate && visitorDate <= endDate;
    }
    
    return matchesSearch && matchesVisitorType && matchesStatus && matchesDateRange;
  });

  // Get unique values for filters
  const uniqueVisitorTypes = [...new Set(visitors.map(v => v.visitorType))];
  const uniqueStatuses = [...new Set(visitors.map(v => v.status))];

  // Format time for display
  const formatTime = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
  };

  // Format date for display
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Get status badge styling
  const getStatusBadgeStyle = (status) => {
    switch (status) {
      case 'Inside':
        return 'bg-blue-100 text-blue-800';
      case 'Completed':
        return 'bg-green-100 text-green-800';
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  // Get visitor type badge styling
  const getVisitorTypeBadgeStyle = (type) => {
    return type === 'Guest' ? 'bg-purple-100 text-purple-800' : 'bg-orange-100 text-orange-800';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="p-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Visitors Directory</h1>
            <p className="text-gray-600 mt-1">Manage and track all visitors entering your society</p>
          </div>
          <button className="mt-4 sm:mt-0 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors">
            <Plus className="w-4 h-4" />
            Add Visitor
          </button>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
            {/* Search */}
            <div className="lg:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search by visitor name, resident, or flat..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Visitor Type Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Visitor Type</label>
              <select
                value={filterVisitorType}
                onChange={(e) => setFilterVisitorType(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">All Types</option>
                {uniqueVisitorTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            {/* Status Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">All Status</option>
                {uniqueStatuses.map(status => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>

            {/* Date Range Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Start Date</label>
              <input
                type="date"
                value={filterDateRange.startDate}
                onChange={(e) => setFilterDateRange({...filterDateRange, startDate: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">End Date</label>
              <input
                type="date"
                value={filterDateRange.endDate}
                onChange={(e) => setFilterDateRange({...filterDateRange, endDate: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>

        {/* Visitors Table */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Visitor Details
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Resident & Flat
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Entry Time
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Exit Time
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredVisitors.map((visitor) => (
                  <tr key={visitor.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10">
                          <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                            <span className="text-sm font-medium text-blue-600">
                              {visitor.name.split(' ').map(n => n[0]).join('')}
                            </span>
                          </div>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{visitor.name}</div>
                          <div className="text-sm text-gray-500">{visitor.phone}</div>
                          <div className="text-xs text-gray-400">{visitor.purpose}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getVisitorTypeBadgeStyle(visitor.visitorType)}`}>
                        {visitor.visitorType === 'Guest' ? <User className="w-3 h-3 mr-1" /> : <Package className="w-3 h-3 mr-1" />}
                        {visitor.visitorType}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{visitor.residentName}</div>
                      <div className="text-sm text-gray-500">
                        <MapPin className="w-3 h-3 inline mr-1" />
                        Flat {visitor.flat}, Wing {visitor.wing}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{formatDate(visitor.entryTime)}</div>
                      <div className="text-sm text-gray-500">{formatTime(visitor.entryTime)}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {visitor.exitTime ? (
                        <>
                          <div className="text-sm text-gray-900">{formatDate(visitor.exitTime)}</div>
                          <div className="text-sm text-gray-500">{formatTime(visitor.exitTime)}</div>
                        </>
                      ) : (
                        <span className="text-sm text-gray-400">Not exited</span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusBadgeStyle(visitor.status)}`}>
                        {visitor.status === 'Inside' ? <LogIn className="w-3 h-3 mr-1" /> : 
                         visitor.status === 'Completed' ? <LogOut className="w-3 h-3 mr-1" /> : 
                         <Clock className="w-3 h-3 mr-1" />}
                        {visitor.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center space-x-2">
                        <button className="text-blue-600 hover:text-blue-900 p-1 rounded">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="text-indigo-600 hover:text-indigo-900 p-1 rounded">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="text-red-600 hover:text-red-900 p-1 rounded">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Empty State */}
          {filteredVisitors.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <Search className="w-16 h-16 mx-auto" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No visitors found</h3>
              <p className="text-gray-500">Try adjusting your search or filter criteria.</p>
            </div>
          )}
        </div>

        {/* Summary Stats */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <User className="w-4 h-4 text-blue-600" />
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Total Visitors</p>
                <p className="text-lg font-semibold text-gray-900">{visitors.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                  <User className="w-4 h-4 text-purple-600" />
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Guests</p>
                <p className="text-lg font-semibold text-gray-900">
                  {visitors.filter(v => v.visitorType === 'Guest').length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Package className="w-4 h-4 text-orange-600" />
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Deliveries</p>
                <p className="text-lg font-semibold text-gray-900">
                  {visitors.filter(v => v.visitorType === 'Delivery').length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                  <LogIn className="w-4 h-4 text-green-600" />
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Currently Inside</p>
                <p className="text-lg font-semibold text-gray-900">
                  {visitors.filter(v => v.status === 'Inside').length}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VisitorsDirectory;
