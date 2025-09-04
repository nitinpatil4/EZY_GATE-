// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { Building, Home, Shield, ArrowRight, CheckCircle } from "lucide-react";

// const Role = () => { 
//   const navigate = useNavigate();
//   const [selectedRole, setSelectedRole] = useState(null);
//   const [isHovered, setIsHovered] = useState(null);

//   const handleRoleSelect = (role) => {
//     setSelectedRole(role);
//     // Add a small delay for better UX
//     setTimeout(() => {
//       navigate(`/signup/${role}`);
//     }, 300);
//   };

//   const roles = [
//     {
//       name: "Society Admin",
//       role: "society_admin",
//       icon: <Building className="w-16 h-16" />,
//       description: "Manage society settings, members, and facilities with full administrative control.",
//       features: ["Create & manage societies", "Financial oversight", "Member management", "Security coordination"],
//       color: "#e0f89a",
//       accent: "#866340"
//     },
//     {
//       name: "Resident",
//       role: "resident",
//       icon: <Home className="w-16 h-16" />,
//       description: "Access community features and manage your household with ease.",
//       features: ["View community updates", "Submit maintenance requests", "Access facilities", "Participate in polls"],
//       color: "#e0f89a",
//       accent: "#866340"
//     },
//     {
//       name: "Guard",
//       role: "guard",
//       icon: <Shield className="w-16 h-16" />,
//       description: "Monitor entries, exits, and ensure security of the premises.",
//       features: ["Visitor management", "Security monitoring", "Incident reporting", "Access control"],
//       color: "#e2f99d",
//       accent: "#866340"
//     },
//   ];

//   return (
//     <div className="min-h-screen" style={{ backgroundColor: '#f9f9f8' }}>
//       {/* Hero Section */}
//       <div className="relative overflow-hidden" style={{ backgroundColor: '#2e4b3b' }}>
//         <div className="absolute inset-0 bg-gradient-to-br from-[#2e4b3b] via-[#866340] via-[#e2f99d] to-[#2e4b3b] opacity-90"></div>
//         <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(226,249,157,0.1),transparent_50%)]"></div>
//         <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
//           <div className="text-center">
//             <h1 className="text-5xl font-black text-white mb-4 leading-tight drop-shadow-lg">
//               Choose Your Role
//             </h1>
//             <p className="text-lg text-white max-w-2xl mx-auto leading-relaxed font-semibold opacity-95 drop-shadow-md">
//               Select the role that best describes your position in the community. 
//               Each role comes with specific features and permissions tailored to your needs.
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* Role Selection Cards */}
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10 pb-8">
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
//           {roles.map((roleItem, index) => (
//             <div
//               key={roleItem.role}
//               className={`relative cursor-pointer transition-all duration-500 transform hover:-translate-y-1 hover:scale-105 h-full ${
//                 selectedRole === roleItem.role ? 'scale-105' : ''
//               }`}
//               onClick={() => handleRoleSelect(roleItem.role)}
//               onMouseEnter={() => setIsHovered(index)}
//               onMouseLeave={() => setIsHovered(null)}
//             >
//               {/* Main Card */}
//               <div 
//                 className="bg-white rounded-2xl shadow-xl border-3 overflow-hidden h-full flex flex-col"
//                 style={{ borderColor: roleItem.color }}
//               >
//                 {/* Card Header */}
//                 <div 
//                   className="p-4 text-center relative flex-shrink-0"
//                   style={{ backgroundColor: roleItem.color }}
//                 >
//                   <div className="w-12 h-12 mx-auto mb-3 rounded-xl flex items-center justify-center shadow-lg" style={{ backgroundColor: 'white' }}>
//                     <div style={{ color: roleItem.accent }}>
//                       {roleItem.icon}
//                     </div>
//                   </div>
//                   <h3 className="text-xl font-black mb-2" style={{ color: roleItem.accent }}>
//                     {roleItem.name}
//                   </h3>
//                   <p className="text-xs leading-relaxed" style={{ color: roleItem.accent }}>
//                     {roleItem.description}
//                   </p>
//                 </div>

//                 {/* Card Body */}
//                 <div className="p-4 flex-1 flex flex-col">
//                   {/* Features List */}
//                   <div className="space-y-2 mb-4 flex-1">
//                     <h4 className="text-sm font-bold mb-2" style={{ color: '#2e4b3b' }}>
//                       Key Features:
//                     </h4>
//                     {roleItem.features.map((feature, featureIndex) => (
//                       <div key={featureIndex} className="flex items-center space-x-2">
//                         <div className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#e2f99d' }}>
//                           <CheckCircle className="w-2 h-2" style={{ color: '#2e4b3b' }} />
//                         </div>
//                         <span className="text-xs font-medium" style={{ color: '#866340' }}>
//                           {feature}
//                         </span>
//                       </div>
//                     ))}
//                   </div>

//                   {/* Action Button */}
//                   <div className="relative flex-shrink-0">
//                     <button
//                       className={`w-full py-3 rounded-xl text-sm font-bold transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center space-x-2 ${
//                         selectedRole === roleItem.role ? 'animate-pulse' : ''
//                       }`}
//                       style={{ 
//                         backgroundColor: roleItem.accent,
//                         color: '#f9f9f8'
//                       }}
//                       onMouseEnter={(e) => {
//                         e.target.style.transform = 'scale(1.05)';
//                         e.target.style.backgroundColor = '#866340';
//                       }}
//                       onMouseLeave={(e) => {
//                         e.target.style.transform = 'scale(1)';
//                         e.target.style.backgroundColor = roleItem.accent;
//                       }}
//                     >
//                       <span>Select {roleItem.name}</span>
//                       <ArrowRight className="w-3 h-3" />
//                     </button>
//                   </div>
//                 </div>
//               </div>

//               {/* Hover Effect Overlay */}
//               {isHovered === index && (
//                 <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-black/20 to-transparent pointer-events-none transition-opacity duration-300"></div>
//               )}

//               {/* Selection Indicator */}
//               {selectedRole === roleItem.role && (
//                 <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full flex items-center justify-center shadow-lg animate-bounce" style={{ backgroundColor: '#e2f99d' }}>
//                   <CheckCircle className="w-4 h-4" style={{ color: '#2e4b3b' }} />
//                 </div>
//               )}
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Role;



import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Building, Home, Shield, ArrowRight, CheckCircle } from "lucide-react";

const Role = () => {
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState(null);
  const [isHovered, setIsHovered] = useState(null);

  const handleRoleSelect = (role) => {
    setSelectedRole(role);
    setTimeout(() => {
      navigate(`/signup/${role}`);
    }, 300);
  };

  const roles = [
    {
      name: "Society Admin",
      role: "society_admin",
      icon: <Building className="w-12 h-12 text-indigo-600" />,
      description:
        "Manage society settings, members, and facilities with full administrative control.",
      features: [
        "Create & manage societies",
        "Financial oversight",
        "Member management",
        "Security coordination",
      ],
    },
    {
      name: "Resident",
      role: "resident",
      icon: <Home className="w-12 h-12 text-indigo-600" />,
      description:
        "Access community features and manage your household with ease.",
      features: [
        "View community updates",
        "Submit maintenance requests",
        "Access facilities",
        "Participate in polls",
      ],
    },
    {
      name: "Guard",
      role: "guard",
      icon: <Shield className="w-12 h-12 text-indigo-600" />,
      description:
        "Monitor entries, exits, and ensure security of the premises.",
      features: [
        "Visitor management",
        "Security monitoring",
        "Incident reporting",
        "Access control",
      ],
    },
  ];

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-slate-100 flex flex-col">
      {/* Decorative Orbs */}
      <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-gradient-to-tr from-indigo-300/30 to-purple-300/30 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-gradient-to-bl from-purple-300/30 to-indigo-300/30 blur-3xl" />

      {/* Hero Section */}
      <div className="relative z-10 text-center py-12">
        <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent drop-shadow-sm">
          Choose Your Role
        </h1>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto font-medium">
          Select the role that best describes your position in the community.  
          Each role comes with specific features and permissions tailored to your needs.
        </p>
      </div>

      {/* Role Selection Cards */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {roles.map((roleItem, index) => (
            <div
              key={roleItem.role}
              className={`relative cursor-pointer transition-all duration-500 ${
                selectedRole === roleItem.role
                  ? "scale-105 shadow-2xl"
                  : "hover:-translate-y-1 hover:shadow-xl"
              }`}
              onClick={() => handleRoleSelect(roleItem.role)}
              onMouseEnter={() => setIsHovered(index)}
              onMouseLeave={() => setIsHovered(null)}
            >
              {/* Card */}
              <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-md border border-white/40 h-full flex flex-col">
                {/* Card Header */}
                <div className="p-6 text-center">
                  <div className="w-16 h-16 mx-auto mb-3 rounded-2xl flex items-center justify-center bg-gradient-to-br from-indigo-100 to-purple-100 shadow-inner">
                    {roleItem.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    {roleItem.name}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {roleItem.description}
                  </p>
                </div>

                {/* Features */}
                <div className="px-6 pb-6 flex-1 flex flex-col">
                  <h4 className="text-sm font-semibold text-indigo-700 mb-3">
                    Key Features:
                  </h4>
                  <ul className="space-y-2 flex-1">
                    {roleItem.features.map((feature, featureIndex) => (
                      <li
                        key={featureIndex}
                        className="flex items-center space-x-2 text-gray-600 text-sm"
                      >
                        <CheckCircle className="w-4 h-4 text-indigo-500 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Action Button */}
                  <button
                    className={`mt-6 w-full py-3 rounded-xl text-sm font-bold shadow-md flex items-center justify-center space-x-2 transition-all duration-300 bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-700 hover:to-purple-700 ${
                      selectedRole === roleItem.role ? "animate-pulse" : ""
                    }`}
                  >
                    <span>Select {roleItem.name}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Hover Overlay */}
              {isHovered === index && (
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-indigo-500/10 to-transparent pointer-events-none" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Role;

