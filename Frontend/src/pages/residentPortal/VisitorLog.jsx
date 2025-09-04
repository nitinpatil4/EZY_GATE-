import React from "react";
import { Users, UserCheck, UserX, Clock } from "lucide-react";

const VisitorLog = () => {
  const visitors = [
    {
      id: 1,
      name: "Amit Verma",
      purpose: "Courier Delivery",
      checkIn: "10:30 AM",
      checkOut: "10:45 AM",
      status: "Checked Out",
      remarks: "Delivered parcel at flat A-105",
    },
    {
      id: 2,
      name: "Priya Mehta",
      purpose: "Guest Visit",
      checkIn: "12:15 PM",
      checkOut: "-",
      status: "Checked In",
      remarks: "Meeting with resident of B-202",
    },
    {
      id: 3,
      name: "Delivery Executive",
      purpose: "Food Delivery",
      checkIn: "01:05 PM",
      checkOut: "01:20 PM",
      status: "Checked Out",
      remarks: "Zomato order delivered",
    },
    {
      id: 4,
      name: "Rahul Singh",
      purpose: "Guest Visit",
      checkIn: "02:40 PM",
      checkOut: "-",
      status: "Pending Approval",
      remarks: "Waiting for resident confirmation",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 py-10 px-6 flex justify-center">
      <div className="w-full max-w-6xl bg-white shadow-2xl rounded-3xl border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-500 via-teal-500 to-green-600 text-white p-10">
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            <Users size={32} /> Visitor Log
          </h1>
          <p className="text-green-100 mt-2">
            Track all guest and delivery entries in your society.
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-8">
          <div className="p-6 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-2xl shadow-sm border border-emerald-200">
            <div className="flex items-center gap-3">
              <UserCheck className="text-emerald-700" size={28} />
              <h2 className="text-lg font-semibold text-emerald-900">Today's Visitors</h2>
            </div>
            <p className="mt-3 text-2xl font-bold text-emerald-800">12</p>
          </div>

          <div className="p-6 bg-gradient-to-br from-teal-50 to-teal-100 rounded-2xl shadow-sm border border-teal-200">
            <div className="flex items-center gap-3">
              <Clock className="text-teal-700" size={28} />
              <h2 className="text-lg font-semibold text-teal-900">Currently Inside</h2>
            </div>
            <p className="mt-3 text-2xl font-bold text-teal-800">5</p>
          </div>

          <div className="p-6 bg-gradient-to-br from-rose-50 to-rose-100 rounded-2xl shadow-sm border border-rose-200">
            <div className="flex items-center gap-3">
              <UserX className="text-rose-700" size={28} />
              <h2 className="text-lg font-semibold text-rose-900">Denied Entries</h2>
            </div>
            <p className="mt-3 text-2xl font-bold text-rose-800">2</p>
          </div>
        </div>

        {/* Visitor Table */}
        <div className="p-8">
          <h2 className="text-2xl font-semibold text-slate-800 mb-4">
            Recent Visitor Records
          </h2>
          <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead className="bg-slate-100 text-slate-700 text-sm">
                <tr>
                  <th className="py-3 px-4">Name</th>
                  <th className="py-3 px-4">Purpose</th>
                  <th className="py-3 px-4">Check-In</th>
                  <th className="py-3 px-4">Check-Out</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Remarks</th>
                </tr>
              </thead>
              <tbody>
                {visitors.map((v) => (
                  <tr
                    key={v.id}
                    className="border-t border-slate-200 hover:bg-slate-50 transition"
                  >
                    <td className="py-3 px-4 font-medium text-slate-800">{v.name}</td>
                    <td className="py-3 px-4 text-slate-700">{v.purpose}</td>
                    <td className="py-3 px-4 text-slate-700">{v.checkIn}</td>
                    <td className="py-3 px-4 text-slate-700">{v.checkOut}</td>
                    <td
                      className={`py-3 px-4 font-medium ${
                        v.status === "Checked In"
                          ? "text-emerald-700"
                          : v.status === "Checked Out"
                          ? "text-slate-600"
                          : "text-amber-600"
                      }`}
                    >
                      {v.status}
                    </td>
                    <td className="py-3 px-4 text-slate-600">{v.remarks}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VisitorLog;
