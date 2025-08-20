// // import React from "react";
// // import { User, Phone, Mail, Home, MapPin, Shield, Calendar } from "lucide-react";

// // const MyProfile = () => {
// //   const resident = {
// //     name: "Rohit Sharma",
// //     email: "rohit.sharma@example.com",
// //     phone: "+91 9876543210",
// //     flat: "A-105",
// //     block: "Block A",
// //     role: "Owner",
// //     address: "Sunrise Residency, Pune, Maharashtra",
// //     emergencyContact: "+91 9822009988",
// //     moveInDate: "15th Jan 2022",
// //   };

// //   return (
// //     <div className="min-h-screen bg-gray-50 flex justify-center py-10 px-6">
// //       <div className="w-full max-w-5xl bg-white shadow-lg rounded-2xl border border-gray-200 p-8">
// //         {/* Header */}
// //         <div className="flex flex-col md:flex-row items-center gap-6 mb-10">
// //           <div className="w-32 h-32 bg-gradient-to-br from-blue-200 to-blue-400 rounded-full flex items-center justify-center text-4xl font-bold text-white">
// //             {resident.name.charAt(0)}
// //           </div>
// //           <div>
// //             <h1 className="text-3xl font-bold text-gray-800">{resident.name}</h1>
// //             <p className="text-gray-600">{resident.role}</p>
// //             <p className="text-gray-500">{resident.address}</p>
// //           </div>
// //         </div>

// //         {/* Profile Info */}
// //         <div className="grid md:grid-cols-2 gap-8 mb-12">
// //           <div className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border">
// //             <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2 mb-3">
// //               <User size={20} /> Personal Details
// //             </h2>
// //             <p><span className="font-medium">Name:</span> {resident.name}</p>
// //             <p><span className="font-medium">Role:</span> {resident.role}</p>
// //             <p><span className="font-medium">Move-in Date:</span> {resident.moveInDate}</p>
// //           </div>

// //           <div className="p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-xl border">
// //             <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2 mb-3">
// //               <Phone size={20} /> Contact Information
// //             </h2>
// //             <p className="flex items-center gap-2"><Phone size={16} /> {resident.phone}</p>
// //             <p className="flex items-center gap-2"><Mail size={16} /> {resident.email}</p>
// //             <p className="flex items-center gap-2"><Shield size={16} /> Emergency: {resident.emergencyContact}</p>
// //           </div>
// //         </div>

// //         {/* Apartment Details */}
// //         <div className="p-6 bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-xl border mb-12">
// //           <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2 mb-3">
// //             <Home size={20} /> Apartment Details
// //           </h2>
// //           <p><span className="font-medium">Flat No:</span> {resident.flat}</p>
// //           <p><span className="font-medium">Block:</span> {resident.block}</p>
// //           <p><span className="font-medium">Address:</span> {resident.address}</p>
// //         </div>

// //         {/* Activity Summary */}
// //         <div className="p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl border">
// //           <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2 mb-3">
// //             <Calendar size={20} /> Activity Summary
// //           </h2>
// //           <ul className="list-disc list-inside text-gray-700 space-y-2">
// //             <li>Last login: 2 days ago</li>
// //             <li>Maintenance dues: ₹2,500 pending</li>
// //             <li>2 Vehicles registered under this profile</li>
// //             <li>Participated in 3 society polls</li>
// //           </ul>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default MyProfile;
// import React from "react";
// import {
//   User,
//   Phone,
//   Mail,
//   Home,
//   MapPin,
//   Shield,
//   Calendar,
// } from "lucide-react";

// const MyProfile = () => {
//   const resident = {
//     name: "Rohit Sharma",
//     email: "rohit.sharma@example.com",
//     phone: "+91 9876543210",
//     flat: "A-105",
//     block: "Block A",
//     role: "Owner",
//     address: "Sunrise Residency, Pune, Maharashtra",
//     emergencyContact: "+91 9822009988",
//     moveInDate: "15th Jan 2022",
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 flex justify-center py-12 px-6">
//       <div className="w-full max-w-5xl bg-white shadow-2xl rounded-3xl border border-slate-200 overflow-hidden">
//         {/* Header */}
//         <div className="bg-gradient-to-r from-indigo-600 to-indigo-800 text-white p-10 flex flex-col md:flex-row items-center gap-8">
//           <div className="w-32 h-32 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-4xl font-bold shadow-lg">
//             {resident.name.charAt(0)}
//           </div>
//           <div>
//             <h1 className="text-4xl font-bold">{resident.name}</h1>
//             <p className="text-indigo-200">{resident.role}</p>
//             <p className="text-indigo-100">{resident.address}</p>
//           </div>
//         </div>

//         <div className="p-10 space-y-10">
//           {/* Profile Info */}
//           <div className="grid md:grid-cols-2 gap-8">
//             <div className="p-6 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-2xl shadow-md border border-emerald-200">
//               <h2 className="text-xl font-semibold text-emerald-900 flex items-center gap-2 mb-4">
//                 <User size={22} /> Personal Details
//               </h2>
//               <p className="mb-2">
//                 <span className="font-medium text-emerald-800">Name:</span>{" "}
//                 {resident.name}
//               </p>
//               <p className="mb-2">
//                 <span className="font-medium text-emerald-800">Role:</span>{" "}
//                 {resident.role}
//               </p>
//               <p>
//                 <span className="font-medium text-emerald-800">Move-in Date:</span>{" "}
//                 {resident.moveInDate}
//               </p>
//             </div>

//             <div className="p-6 bg-gradient-to-br from-rose-50 to-rose-100 rounded-2xl shadow-md border border-rose-200">
//               <h2 className="text-xl font-semibold text-rose-900 flex items-center gap-2 mb-4">
//                 <Phone size={22} /> Contact Information
//               </h2>
//               <p className="flex items-center gap-2 mb-2 text-rose-800">
//                 <Phone size={16} /> {resident.phone}
//               </p>
//               <p className="flex items-center gap-2 mb-2 text-rose-800">
//                 <Mail size={16} /> {resident.email}
//               </p>
//               <p className="flex items-center gap-2 text-rose-800">
//                 <Shield size={16} /> Emergency: {resident.emergencyContact}
//               </p>
//             </div>
//           </div>

//           {/* Apartment Details */}
//           <div className="p-6 bg-gradient-to-br from-amber-50 to-amber-100 rounded-2xl shadow-md border border-amber-200">
//             <h2 className="text-xl font-semibold text-amber-900 flex items-center gap-2 mb-4">
//               <Home size={22} /> Apartment Details
//             </h2>
//             <p className="mb-2">
//               <span className="font-medium text-amber-800">Flat No:</span>{" "}
//               {resident.flat}
//             </p>
//             <p className="mb-2">
//               <span className="font-medium text-amber-800">Block:</span>{" "}
//               {resident.block}
//             </p>
//             <p>
//               <span className="font-medium text-amber-800">Address:</span>{" "}
//               {resident.address}
//             </p>
//           </div>

//           {/* Activity Summary */}
//           <div className="p-6 bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-2xl shadow-md border border-indigo-200">
//             <h2 className="text-xl font-semibold text-indigo-900 flex items-center gap-2 mb-4">
//               <Calendar size={22} /> Activity Summary
//             </h2>
//             <ul className="list-disc list-inside text-indigo-800 space-y-2">
//               <li>Last login: 2 days ago</li>
//               <li>Maintenance dues: ₹2,500 pending</li>
//               <li>2 Vehicles registered under this profile</li>
//               <li>Participated in 3 society polls</li>
//             </ul>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default MyProfile;






import React from "react";
import {
  User,
  Phone,
  Mail,
  Home,
  Shield,
  Calendar,
} from "lucide-react";

const MyProfile = () => {
  const resident = {
    name: "Rohit Sharma",
    email: "rohit.sharma@example.com",
    phone: "+91 9876543210",
    flat: "A-105",
    block: "Block A",
    role: "Owner",
    address: "Sunrise Residency, Pune, Maharashtra",
    emergencyContact: "+91 9822009988",
    moveInDate: "15th Jan 2022",
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 flex justify-center py-12 px-6">
      <div className="w-full max-w-5xl bg-white shadow-2xl rounded-3xl border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-teal-500 via-emerald-500 to-green-600 text-white p-10 flex flex-col md:flex-row items-center gap-8">
          <div className="w-32 h-32 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-4xl font-bold shadow-lg">
            {resident.name.charAt(0)}
          </div>
          <div>
            <h1 className="text-4xl font-bold tracking-tight">{resident.name}</h1>
            <p className="text-green-100 text-lg">{resident.role}</p>
            <p className="text-green-50">{resident.address}</p>
          </div>
        </div>

        {/* Main Content */}
        <div className="p-10 space-y-10">
          {/* Profile Info */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Personal Details */}
            <div className="p-6 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-2xl shadow-sm border border-emerald-200">
              <h2 className="text-xl font-semibold text-emerald-900 flex items-center gap-2 mb-4">
                <User size={22} /> Personal Details
              </h2>
              <p className="mb-2 text-emerald-800">
                <span className="font-medium">Name:</span> {resident.name}
              </p>
              <p className="mb-2 text-emerald-800">
                <span className="font-medium">Role:</span> {resident.role}
              </p>
              <p className="text-emerald-800">
                <span className="font-medium">Move-in Date:</span> {resident.moveInDate}
              </p>
            </div>

            {/* Contact Info */}
            <div className="p-6 bg-gradient-to-br from-teal-50 to-teal-100 rounded-2xl shadow-sm border border-teal-200">
              <h2 className="text-xl font-semibold text-teal-900 flex items-center gap-2 mb-4">
                <Phone size={22} /> Contact Information
              </h2>
              <p className="flex items-center gap-2 mb-2 text-teal-800">
                <Phone size={16} /> {resident.phone}
              </p>
              <p className="flex items-center gap-2 mb-2 text-teal-800">
                <Mail size={16} /> {resident.email}
              </p>
              <p className="flex items-center gap-2 text-teal-800">
                <Shield size={16} /> Emergency: {resident.emergencyContact}
              </p>
            </div>
          </div>

          {/* Apartment Details */}
          <div className="p-6 bg-gradient-to-br from-lime-50 to-lime-100 rounded-2xl shadow-sm border border-lime-200">
            <h2 className="text-xl font-semibold text-lime-900 flex items-center gap-2 mb-4">
              <Home size={22} /> Apartment Details
            </h2>
            <p className="mb-2 text-lime-800">
              <span className="font-medium">Flat No:</span> {resident.flat}
            </p>
            <p className="mb-2 text-lime-800">
              <span className="font-medium">Block:</span> {resident.block}
            </p>
            <p className="text-lime-800">
              <span className="font-medium">Address:</span> {resident.address}
            </p>
          </div>

          {/* Activity Summary */}
          <div className="p-6 bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl shadow-sm border border-slate-200">
            <h2 className="text-xl font-semibold text-slate-800 flex items-center gap-2 mb-4">
              <Calendar size={22} /> Activity Summary
            </h2>
            <ul className="list-disc list-inside text-slate-700 space-y-2">
              <li>Last login: 2 days ago</li>
              <li>Maintenance dues: ₹2,500 pending</li>
              <li>2 Vehicles registered under this profile</li>
              <li>Participated in 3 society polls</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyProfile;
