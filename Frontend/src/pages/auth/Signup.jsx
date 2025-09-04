// // // import React, { useState, useEffect } from "react";
// // // import { Link, useNavigate, useParams } from "react-router-dom";
// // // import { useDispatch, useSelector } from "react-redux";
// // // import { signupUser } from "../../features/AuthSlice";

// // // const countries = [
// // //   { code: "US", name: "United States", flag: "🇺🇸" },
// // //   // Add more countries as needed
// // // ];

// // // const Signup = () => {
// // //   const { role } = useParams();
// // //   const [form, setForm] = useState({
// // //     email: "",
// // //     name: "",
// // //     password: "",
// // //     country: countries[0].name,
// // //     securityQuestion: "",
// // //     securityAnswer: "",
// // //   });
// // //   const [errors, setErrors] = useState({});
// // //   const [touched, setTouched] = useState({});
// // //   const navigate = useNavigate();
// // //   const dispatch = useDispatch();

// // //   const { isLoading, isError, errorMessage, user } = useSelector(
// // //     (state) => state.auth
// // //   );

// // //   useEffect(() => {
// // //     if (user) {
// // //       // Redirect to login after a successful signup
// // //       setTimeout(() => {
// // //         navigate("/login");
// // //       }, 2000);
// // //     }
// // //   }, [user, navigate]);

// // //   const validate = () => {
// // //     const newErrors = {};
// // //     if (!form.email) {
// // //       newErrors.email = "Email is required.";
// // //     } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
// // //       newErrors.email = "Enter a valid email address.";
// // //     }
// // //     if (!form.name.trim()) newErrors.name = "Full name is required.";
// // //     if (!form.password) {
// // //       newErrors.password = "Password is required.";
// // //     } else if (form.password.length < 6) {
// // //       newErrors.password = "Password must be at least 6 characters.";
// // //     } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(form.password)) {
// // //       newErrors.password =
// // //         "Password must contain at least one uppercase letter, one lowercase letter, and one number.";
// // //     }
// // //     if (!form.securityQuestion) {
// // //       newErrors.securityQuestion = "Security question is required.";
// // //     }
// // //     if (!form.securityAnswer.trim()) {
// // //       newErrors.securityAnswer = "Security answer is required.";
// // //     }
// // //     return newErrors;
// // //   };

// // //   const handleChange = (e) => {
// // //     setForm({ ...form, [e.target.name]: e.target.value });
// // //     // Clear error when user starts typing
// // //     if (errors[e.target.name]) {
// // //       setErrors({ ...errors, [e.target.name]: "" });
// // //     }
// // //   };

// // //   const handleBlur = (e) => {
// // //     setTouched({ ...touched, [e.target.name]: true });
// // //     const validationErrors = validate();
// // //     setErrors({ ...errors, [e.target.name]: validationErrors[e.target.name] });
// // //   };

// // //   const handleSubmit = async (e) => {
// // //     e.preventDefault();
// // //     const validationErrors = validate();
// // //     setErrors(validationErrors);
// // //     setTouched({
// // //       email: true,
// // //       name: true,
// // //       password: true,
// // //       country: true,
// // //       securityQuestion: true,
// // //       securityAnswer: true,
// // //     });

// // //     if (Object.keys(validationErrors).length === 0) {
// // //       const userData = {
// // //         name: form.name,
// // //         email: form.email,
// // //         password: form.password,
// // //         securityQuestion: form.securityQuestion,
// // //         securityAnswer: form.securityAnswer,
// // //         role: role || "resident", // Use role from params if present
// // //       };
// // //       dispatch(signupUser(userData));
// // //     }
// // //   };

// // //   // Existing imports and countries array remain unchanged

// // //   return (
// // //     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-100 px-4 sm:py-8 relative overflow-hidden">
// // //       {/* Decorative background elements */}
// // //       <div className="absolute top-16 left-16 w-80 h-80 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-full blur-3xl animate-blob"></div>
// // //       <div className="absolute bottom-24 right-24 w-96 h-96 bg-gradient-to-l from-purple-400/20 to-pink-400/20 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
// // //       <div className="absolute top-16 left-16 w-72 h-72 bg-gradient-to-tr from-blue-500/10 to-indigo-500/10 rounded-full blur-2xl animate-blob opacity-50"></div>
// // //       <div className="absolute bottom-16 right-16 w-72 h-72 bg-gradient-to-tl from-purple-500/10 to-pink-500/10 rounded-full blur-2xl animate-blob animation-delay-4000 opacity-50"></div>
// // //       <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 w-72 h-72 bg-gradient-to-br from-indigo-400/10 to-transparent rounded-full blur-2xl animate-pulse"></div>

// // //       {/* Form container */}
// // //       <div className="relative z-10 w-full max-w-md mx-auto bg-white/95 backdrop-blur-sm rounded-3xl shadow-xl border border-gray-100 overflow-hidden flex flex-col h-full sm:max-h-[95vh]">
// // //         {/* Gradient header */}
// // //         <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 p-0.5">
// // //           <div className="bg-white p-6">
// // //             <div className="text-center">
// // //               <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-indigo-600">
// // //                 Create Account
// // //               </h2>
// // //             </div>
// // //           </div>
// // //         </div>

// // //         {/* Form content */}
// // //         <div className="flex-grow overflow-y-auto">
// // //           <div className="p-6">
// // //             {/* Status messages */}
// // //             <div className="mb-6 space-y-3">
// // //               {user && (
// // //                 <div className="p-3 bg-green-50 border-l-4 border-green-500 rounded-lg shadow-inner animate-fade-in">
// // //                   <div className="flex items-center text-green-700">
// // //                     <svg
// // //                       className="w-5 h-5 mr-2"
// // //                       fill="currentColor"
// // //                       viewBox="0 0 20 20"
// // //                     >
// // //                       <path
// // //                         fillRule="evenodd"
// // //                         d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
// // //                         clipRule="evenodd"
// // //                       />
// // //                     </svg>
// // //                     Account created successfully! Redirecting to login...
// // //                   </div>
// // //                 </div>
// // //               )}

// // //               {isError && (
// // //                 <div className="p-3 bg-red-50 border-l-4 border-red-500 rounded-lg shadow-inner animate-fade-in">
// // //                   <div className="flex items-center text-red-700">
// // //                     <svg
// // //                       className="w-5 h-5 mr-2"
// // //                       fill="currentColor"
// // //                       viewBox="0 0 20 20"
// // //                     >
// // //                       <path
// // //                         fillRule="evenodd"
// // //                         d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
// // //                         clipRule="evenodd"
// // //                       />
// // //                     </svg>
// // //                     {errorMessage}
// // //                   </div>
// // //                 </div>
// // //               )}
// // //             </div>

// // //             <form
// // //               id="signup-form"
// // //               onSubmit={handleSubmit}
// // //               noValidate
// // //               className="space-y-4"
// // //             >
// // //               {/* Role display */}
// // //               {role && (
// // //                 <div className="bg-blue-50 p-3 rounded-lg border border-blue-100 flex items-center">
// // //                   <div className="w-2 h-2 rounded-full bg-blue-500 mr-2"></div>
// // //                   <span className="text-sm font-medium text-blue-700">
// // //                     Account Type: {role}
// // //                   </span>
// // //                 </div>
// // //               )}

// // //               {/* Email & Name fields */}
// // //               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// // //                 {/* Email */}
// // //                 <div className="space-y-2">
// // //                   <label
// // //                     htmlFor="email"
// // //                     className="block text-sm font-semibold text-gray-700 flex items-center"
// // //                   >
// // //                     <svg
// // //                       className="w-4 h-4 mr-1 text-gray-400"
// // //                       fill="currentColor"
// // //                       viewBox="0 0 20 20"
// // //                     >
// // //                       <path
// // //                         fillRule="evenodd"
// // //                         d="M5 3a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2V5a2 2 0 00-2-2H5zm9.707 8.707a1 1 0 00-1.414-1.414L9 14.586l-1.293-1.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
// // //                         clipRule="evenodd"
// // //                       />
// // //                     </svg>
// // //                     Email Address
// // //                   </label>
// // //                   <input
// // //                     type="email"
// // //                     id="email"
// // //                     name="email"
// // //                     className={`w-full px-4 py-2 rounded-lg ${
// // //                       errors.email && touched.email
// // //                         ? "border-red-300 focus:border-red-500 focus:ring-red-500"
// // //                         : "border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
// // //                     } bg-gray-50 border transition-all duration-200 focus:outline-none focus:ring-1`}
// // //                     value={form.email}
// // //                     onChange={handleChange}
// // //                     onBlur={handleBlur}
// // //                     disabled={isLoading}
// // //                   />
// // //                   {errors.email && touched.email && (
// // //                     <p className="text-red-500 text-xs font-medium flex items-center">
// // //                       <svg
// // //                         className="w-3 h-3 mr-1"
// // //                         fill="currentColor"
// // //                         viewBox="0 0 20 20"
// // //                       >
// // //                         <path
// // //                           fillRule="evenodd"
// // //                           d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
// // //                           clipRule="evenodd"
// // //                         />
// // //                       </svg>
// // //                       {errors.email}
// // //                     </p>
// // //                   )}
// // //                 </div>

// // //                 {/* Name */}
// // //                 <div className="space-y-2">
// // //                   <label
// // //                     htmlFor="name"
// // //                     className="block text-sm font-semibold text-gray-700 flex items-center"
// // //                   >
// // //                     <svg
// // //                       className="w-4 h-4 mr-1 text-gray-400"
// // //                       fill="currentColor"
// // //                       viewBox="0 0 20 20"
// // //                     >
// // //                       <path
// // //                         fillRule="evenodd"
// // //                         d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
// // //                         clipRule="evenodd"
// // //                       />
// // //                     </svg>
// // //                     Full Name
// // //                   </label>
// // //                   <input
// // //                     type="text"
// // //                     id="name"
// // //                     name="name"
// // //                     className={`w-full px-4 py-2 rounded-lg ${
// // //                       errors.name && touched.name
// // //                         ? "border-red-300 focus:border-red-500 focus:ring-red-500"
// // //                         : "border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
// // //                     } bg-gray-50 border transition-all duration-200 focus:outline-none focus:ring-1`}
// // //                     value={form.name}
// // //                     onChange={handleChange}
// // //                     onBlur={handleBlur}
// // //                   />
// // //                   {errors.name && touched.name && (
// // //                     <p className="text-red-500 text-xs font-medium flex items-center">
// // //                       <svg
// // //                         className="w-3 h-3 mr-1"
// // //                         fill="currentColor"
// // //                         viewBox="0 0 20 20"
// // //                       >
// // //                         <path
// // //                           fillRule="evenodd"
// // //                           d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
// // //                           clipRule="evenodd"
// // //                         />
// // //                       </svg>
// // //                       {errors.name}
// // //                     </p>
// // //                   )}
// // //                 </div>
// // //               </div>

// // //               {/* Password & Country fields */}
// // //               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// // //                 {/* Password */}
// // //                 <div className="space-y-2">
// // //                   <label
// // //                     htmlFor="password"
// // //                     className="block text-sm font-semibold text-gray-700 flex items-center"
// // //                   >
// // //                     <svg
// // //                       className="w-4 h-4 mr-1 text-gray-400"
// // //                       fill="currentColor"
// // //                       viewBox="0 0 20 20"
// // //                     >
// // //                       <path
// // //                         fillRule="evenodd"
// // //                         d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
// // //                         clipRule="evenodd"
// // //                       />
// // //                     </svg>
// // //                     Password
// // //                   </label>
// // //                   <input
// // //                     type="password"
// // //                     id="password"
// // //                     name="password"
// // //                     className={`w-full px-4 py-2 rounded-lg ${
// // //                       errors.password && touched.password
// // //                         ? "border-red-300 focus:border-red-500 focus:ring-red-500"
// // //                         : "border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
// // //                     } bg-gray-50 border transition-all duration-200 focus:outline-none focus:ring-1`}
// // //                     value={form.password}
// // //                     onChange={handleChange}
// // //                     onBlur={handleBlur}
// // //                     placeholder="••••••"
// // //                   />
// // //                   {errors.password && touched.password && (
// // //                     <p className="text-red-500 text-xs font-medium flex items-center">
// // //                       <svg
// // //                         className="w-3 h-3 mr-1"
// // //                         fill="currentColor"
// // //                         viewBox="0 0 20 20"
// // //                       >
// // //                         <path
// // //                           fillRule="evenodd"
// // //                           d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
// // //                           clipRule="evenodd"
// // //                         />
// // //                       </svg>
// // //                       {errors.password}
// // //                     </p>
// // //                   )}
// // //                 </div>

// // //                 {/* Country */}
// // //                 <div className="space-y-2">
// // //                   <label
// // //                     htmlFor="country"
// // //                     className="block text-sm font-semibold text-gray-700 flex items-center"
// // //                   >
// // //                     <svg
// // //                       className="w-4 h-4 mr-1 text-gray-400"
// // //                       fill="currentColor"
// // //                       viewBox="0 0 20 20"
// // //                     >
// // //                       <path
// // //                         fillRule="evenodd"
// // //                         d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z"
// // //                         clipRule="evenodd"
// // //                       />
// // //                     </svg>
// // //                     Country
// // //                   </label>
// // //                   <div className="relative">
// // //                     <select
// // //                       id="country"
// // //                       name="country"
// // //                       className="w-full pl-10 pr-4 py-2 rounded-lg border-gray-300 border bg-gray-50 focus:border-indigo-500 focus:ring-indigo-500 focus:outline-none transition-all duration-200"
// // //                       value={form.country}
// // //                       onChange={handleChange}
// // //                       onBlur={handleBlur}
// // //                     >
// // //                       {countries.map((country) => (
// // //                         <option key={country.code} value={country.name}>
// // //                           {country.flag} {country.name}
// // //                         </option>
// // //                       ))}
// // //                     </select>
// // //                     <span className="absolute left-3 top-2.5 text-base pointer-events-none">
// // //                       {countries.find((c) => c.name === form.country)?.flag}
// // //                     </span>
// // //                   </div>
// // //                 </div>
// // //               </div>

// // //               {/* Security fields */}
// // //               <div className="space-y-4">
// // //                 <div className="space-y-2">
// // //                   <label
// // //                     htmlFor="securityQuestion"
// // //                     className="block text-sm font-semibold text-gray-700 flex items-center"
// // //                   >
// // //                     <svg
// // //                       className="w-4 h-4 mr-1 text-gray-400"
// // //                       fill="currentColor"
// // //                       viewBox="0 0 20 20"
// // //                     >
// // //                       <path
// // //                         fillRule="evenodd"
// // //                         d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z"
// // //                         clipRule="evenodd"
// // //                       />
// // //                     </svg>
// // //                     Security Question
// // //                   </label>
// // //                   <select
// // //                     id="securityQuestion"
// // //                     name="securityQuestion"
// // //                     className={`w-full px-4 py-2 rounded-lg ${
// // //                       errors.securityQuestion && touched.securityQuestion
// // //                         ? "border-red-300 focus:border-red-500 focus:ring-red-500"
// // //                         : "border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
// // //                     } bg-gray-50 border transition-all duration-200 focus:outline-none focus:ring-1`}
// // //                     value={form.securityQuestion}
// // //                     onChange={handleChange}
// // //                     onBlur={handleBlur}
// // //                   >
// // //                     <option value="">Select a question</option>
// // //                     <option value="What was the name of your first pet?">
// // //                       What was the name of your first pet?
// // //                     </option>
// // //                     {/* Other security questions remain the same */}
// // //                   </select>
// // //                   {errors.securityQuestion && touched.securityQuestion && (
// // //                     <p className="text-red-500 text-xs font-medium flex items-center">
// // //                       <svg
// // //                         className="w-3 h-3 mr-1"
// // //                         fill="currentColor"
// // //                         viewBox="0 0 20 20"
// // //                       >
// // //                         <path
// // //                           fillRule="evenodd"
// // //                           d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
// // //                           clipRule="evenodd"
// // //                         />
// // //                       </svg>
// // //                       {errors.securityQuestion}
// // //                     </p>
// // //                   )}
// // //                 </div>

// // //                 <div className="space-y-2">
// // //                   <label
// // //                     htmlFor="securityAnswer"
// // //                     className="block text-sm font-semibold text-gray-700 flex items-center"
// // //                   >
// // //                     <svg
// // //                       className="w-4 h-4 mr-1 text-gray-400"
// // //                       fill="currentColor"
// // //                       viewBox="0 0 20 20"
// // //                     >
// // //                       <path
// // //                         fillRule="evenodd"
// // //                         d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z"
// // //                         clipRule="evenodd"
// // //                       />
// // //                       <path d="M7.999 3.342a7.503 7.503 0 00-7.376 6.016l-1.124 6.276a.75.75 0 00.622.877 29.955 29.955 0 008.63.755c2.426-.295 4.797-.997 7.13-2.064a15.303 15.303 0 013.526-1.46.75.75 0 00.561-.802l-1.126-6.274A7.5 7.5 0 018 3.342z" />
// // //                     </svg>
// // //                     Security Answer
// // //                   </label>
// // //                   <input
// // //                     type="text"
// // //                     id="securityAnswer"
// // //                     name="securityAnswer"
// // //                     className={`w-full px-4 py-2 rounded-lg ${
// // //                       errors.securityAnswer && touched.securityAnswer
// // //                         ? "border-red-300 focus:border-red-500 focus:ring-red-500"
// // //                         : "border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
// // //                     } bg-gray-50 border transition-all duration-200 focus:outline-none focus:ring-1`}
// // //                     value={form.securityAnswer}
// // //                     onChange={handleChange}
// // //                     onBlur={handleBlur}
// // //                   />
// // //                   {errors.securityAnswer && touched.securityAnswer && (
// // //                     <p className="text-red-500 text-xs font-medium flex items-center">
// // //                       <svg
// // //                         className="w-3 h-3 mr-1"
// // //                         fill="currentColor"
// // //                         viewBox="0 0 20 20"
// // //                       >
// // //                         <path
// // //                           fillRule="evenodd"
// // //                           d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
// // //                           clipRule="evenodd"
// // //                         />
// // //                       </svg>
// // //                       {errors.securityAnswer}
// // //                     </p>
// // //                   )}
// // //                 </div>
// // //               </div>
// // //             </form>
// // //           </div>
// // //         </div>
// // //         <div className="p-6 border-t border-gray-200 bg-white">
// // //           {/* Submit button */}
// // //           <button
// // //             type="submit"
// // //             form="signup-form"
// // //             disabled={isLoading}
// // //             className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 rounded-xl text-white font-medium text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none disabled:hover:shadow"
// // //           >
// // //             {isLoading ? (
// // //               <div className="flex items-center justify-center">
// // //                 <svg
// // //                   className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
// // //                   xmlns="http://www.w3.org/2000/svg"
// // //                   fill="none"
// // //                   viewBox="0 0 24 24"
// // //                 >
// // //                   <circle
// // //                     className="opacity-25"
// // //                     cx="12"
// // //                     cy="12"
// // //                     r="10"
// // //                     stroke="currentColor"
// // //                     strokeWidth="4"
// // //                   ></circle>
// // //                   <path
// // //                     className="opacity-75"
// // //                     fill="currentColor"
// // //                     d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
// // //                   ></path>
// // //                 </svg>
// // //                 Creating account...
// // //               </div>
// // //             ) : (
// // //               "Create account"
// // //             )}
// // //           </button>

// // //           {/* Divider */}
// // //           <div className="relative my-6">
// // //             <div className="absolute inset-0 flex items-center">
// // //               <div className="w-full border-t border-gray-300"></div>
// // //             </div>
// // //             <div className="relative flex justify-center text-sm">
// // //               <span className="px-2 bg-white text-gray-500 font-medium">
// // //                 Or continue with
// // //               </span>
// // //             </div>
// // //           </div>

// // //           {/* Social sign in */}
// // //           <button
// // //             type="button"
// // //             className="w-full flex items-center justify-center gap-2 py-3 border border-gray-300 bg-white hover:bg-gray-50 rounded-xl shadow-sm text-gray-700 font-medium transition-all duration-200 hover:shadow focus:outline-none focus:ring-2 focus:ring-blue-500"
// // //           >
// // //             <svg
// // //               className="w-5 h-5"
// // //               viewBox="0 0 24 24"
// // //               fill="none"
// // //               xmlns="http://www.w3.org/2000/svg"
// // //             >
// // //               <path
// // //                 d="M21.8055 10.0415H21V10H12V14H17.6515C16.827 16.3285 14.6115 18 12 18C8.6865 18 6 15.3135 6 12C6 8.6865 8.6865 6 12 6C13.599 6 15.068 6.6335 16.134 7.6995L19.1705 4.663C17.2095 2.702 14.6015 1.5 12 1.5C6.4695 1.5 2.001 6.055 2.0925 11.526C2.184 16.9985 6.601 21.5 12 21.5C17.5775 21.5 21.8695 17.4175 21.9945 12.0315C21.999 11.7075 21.9535 11.389 21.8635 11.0855C21.9665 10.7205 22.0115 10.3535 22 10L21.8055 10.0415Z"
// // //                 fill="#4285F4"
// // //               />
// // //               <path
// // //                 d="M12 21.5C17.5775 21.5 21.8695 17.4175 21.9945 12.0315C21.999 11.7075 21.9535 11.389 21.8635 11.0855H12V14V14L17.6515 14C16.827 16.3285 14.6115 18 12 18C8.6865 18 6 15.3135 6 12C6 8.6865 8.6865 6 12 6C13.599 6 15.068 6.6335 16.134 7.6995L19.1705 4.663C17.2095 2.702 14.6015 1.5 12 1.5C6.4695 1.5 2.001 6.055 2.0925 11.526C2.184 16.9985 6.601 21.5 12 21.5Z"
// // //                 fill="#34A853"
// // //               />
// // //               <path
// // //                 d="M6 12C6 10.7065 6.371 9.5255 6.986 8.4495L3.4065 5.676C1.8495 7.467 1 9.639 1 12C1 14.361 1.8495 16.5325 3.4065 18.3235L6.986 15.5505C6.371 14.4745 6 13.2935 6 12V12Z"
// // //                 fill="#FBBC05"
// // //               />
// // //               <path
// // //                 d="M6.986 8.4495C7.4095 6.9975 8.4295 6.001 9.7115 5.4775L6.625 2.821C4.903 4.497 4 6.729 4 9.218C4 10.3915 4.316 11.5095 4.878 12.5L6.986 10.94V8.4495Z"
// // //                 fill="#EA4335"
// // //               />
// // //             </svg>
// // //             <span>Continue with Google</span>
// // //           </button>

// // //           {/* Login link */}
// // //           <div className="text-center mt-6">
// // //             <Link
// // //               to="/login"
// // //               className="text-indigo-600 font-medium hover:text-indigo-800 hover:underline transition-colors text-sm"
// // //             >
// // //               Already have an account? Sign in
// // //             </Link>
// // //           </div>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default Signup;




// // import React, { useState, useEffect } from "react";
// // import { Link, useNavigate, useParams } from "react-router-dom";
// // import { useDispatch, useSelector } from "react-redux";
// // import { signupUser } from "../../features/AuthSlice";

// // const countries = [
// //   { code: "US", name: "United States", flag: "🇺🇸" },
// //   // Add more countries if needed
// // ];

// // const Signup = () => {
// //   const { role } = useParams();
// //   const [form, setForm] = useState({
// //     email: "",
// //     name: "",
// //     password: "",
// //     country: countries[0].name,
// //     securityQuestion: "",
// //     securityAnswer: "",
// //   });
// //   const [errors, setErrors] = useState({});
// //   const [touched, setTouched] = useState({});
// //   const navigate = useNavigate();
// //   const dispatch = useDispatch();

// //   const { isLoading, isError, errorMessage, user } = useSelector(
// //     (state) => state.auth
// //   );

// //   useEffect(() => {
// //     if (user) {
// //       setTimeout(() => {
// //         navigate("/login");
// //       }, 2000);
// //     }
// //   }, [user, navigate]);

// //   const validate = () => {
// //     const newErrors = {};
// //     if (!form.email) {
// //       newErrors.email = "Email is required.";
// //     } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
// //       newErrors.email = "Enter a valid email address.";
// //     }
// //     if (!form.name.trim()) newErrors.name = "Full name is required.";
// //     if (!form.password) {
// //       newErrors.password = "Password is required.";
// //     } else if (form.password.length < 6) {
// //       newErrors.password = "Password must be at least 6 characters.";
// //     }
// //     if (!form.securityQuestion) {
// //       newErrors.securityQuestion = "Select a security question.";
// //     }
// //     if (!form.securityAnswer.trim()) {
// //       newErrors.securityAnswer = "Security answer is required.";
// //     }
// //     return newErrors;
// //   };

// //   const handleChange = (e) => {
// //     setForm({ ...form, [e.target.name]: e.target.value });
// //     if (errors[e.target.name]) {
// //       setErrors({ ...errors, [e.target.name]: "" });
// //     }
// //   };

// //   const handleBlur = (e) => {
// //     setTouched({ ...touched, [e.target.name]: true });
// //     const validationErrors = validate();
// //     setErrors({ ...errors, [e.target.name]: validationErrors[e.target.name] });
// //   };

// //   const handleSubmit = (e) => {
// //     e.preventDefault();
// //     const validationErrors = validate();
// //     setErrors(validationErrors);
// //     setTouched({
// //       email: true,
// //       name: true,
// //       password: true,
// //       country: true,
// //       securityQuestion: true,
// //       securityAnswer: true,
// //     });

// //     if (Object.keys(validationErrors).length === 0) {
// //       dispatch(
// //         signupUser({
// //           ...form,
// //           role: role || "resident",
// //         })
// //       );
// //     }
// //   };

// //   return (
// //     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-purple-50 relative overflow-hidden px-4">
// //       {/* Decorative gradient orbs */}
// //       <div className="absolute -top-20 -left-20 w-96 h-96 bg-gradient-to-br from-indigo-400/30 to-purple-400/30 rounded-full blur-3xl animate-pulse" />
// //       <div className="absolute top-40 -right-32 w-96 h-96 bg-gradient-to-tr from-pink-400/30 to-indigo-400/30 rounded-full blur-3xl animate-pulse delay-2000" />

// //       {/* Card container */}
// //       <div className="relative z-10 w-full max-w-lg backdrop-blur-xl bg-white/80 rounded-3xl shadow-2xl border border-white/40 p-8">
// //         {/* Header */}
// //         <div className="text-center mb-6">
// //           <h1 className="text-3xl font-extrabold bg-gradient-to-r from-indigo-700 to-purple-700 text-transparent bg-clip-text">
// //             Create Your Account
// //           </h1>
// //           <p className="text-gray-500 mt-2">
// //             Sign up to access your {role || "resident"} dashboard
// //           </p>
// //         </div>

// //         {/* Status alerts */}
// //         {user && (
// //           <div className="p-3 mb-4 text-sm rounded-lg bg-green-50 border border-green-200 text-green-700 animate-fade-in">
// //             ✅ Account created successfully! Redirecting to login...
// //           </div>
// //         )}
// //         {isError && (
// //           <div className="p-3 mb-4 text-sm rounded-lg bg-red-50 border border-red-200 text-red-700 animate-fade-in">
// //             ❌ {errorMessage}
// //           </div>
// //         )}

// //         {/* Form */}
// //         <form onSubmit={handleSubmit} className="space-y-5">
// //           {/* Email */}
// //           <div>
// //             <label className="text-sm font-medium text-gray-700">Email</label>
// //             <input
// //               type="email"
// //               name="email"
// //               value={form.email}
// //               onChange={handleChange}
// //               onBlur={handleBlur}
// //               className={`w-full mt-1 px-4 py-3 rounded-xl border ${
// //                 errors.email && touched.email
// //                   ? "border-red-400 focus:ring-red-400"
// //                   : "border-gray-300 focus:ring-indigo-500"
// //               } focus:ring-2 focus:outline-none bg-gray-50`}
// //               placeholder="your@email.com"
// //             />
// //             {errors.email && touched.email && (
// //               <p className="text-xs text-red-500 mt-1">{errors.email}</p>
// //             )}
// //           </div>

// //           {/* Name */}
// //           <div>
// //             <label className="text-sm font-medium text-gray-700">Full Name</label>
// //             <input
// //               type="text"
// //               name="name"
// //               value={form.name}
// //               onChange={handleChange}
// //               onBlur={handleBlur}
// //               className={`w-full mt-1 px-4 py-3 rounded-xl border ${
// //                 errors.name && touched.name
// //                   ? "border-red-400 focus:ring-red-400"
// //                   : "border-gray-300 focus:ring-indigo-500"
// //               } focus:ring-2 focus:outline-none bg-gray-50`}
// //               placeholder="John Doe"
// //             />
// //             {errors.name && touched.name && (
// //               <p className="text-xs text-red-500 mt-1">{errors.name}</p>
// //             )}
// //           </div>

// //           {/* Password */}
// //           <div>
// //             <label className="text-sm font-medium text-gray-700">Password</label>
// //             <input
// //               type="password"
// //               name="password"
// //               value={form.password}
// //               onChange={handleChange}
// //               onBlur={handleBlur}
// //               className={`w-full mt-1 px-4 py-3 rounded-xl border ${
// //                 errors.password && touched.password
// //                   ? "border-red-400 focus:ring-red-400"
// //                   : "border-gray-300 focus:ring-indigo-500"
// //               } focus:ring-2 focus:outline-none bg-gray-50`}
// //               placeholder="••••••••"
// //             />
// //             {errors.password && touched.password && (
// //               <p className="text-xs text-red-500 mt-1">{errors.password}</p>
// //             )}
// //           </div>

// //           {/* Country */}
// //           <div>
// //             <label className="text-sm font-medium text-gray-700">Country</label>
// //             <select
// //               name="country"
// //               value={form.country}
// //               onChange={handleChange}
// //               onBlur={handleBlur}
// //               className="w-full mt-1 px-4 py-3 rounded-xl border border-gray-300 focus:ring-indigo-500 focus:ring-2 focus:outline-none bg-gray-50"
// //             >
// //               {countries.map((c) => (
// //                 <option key={c.code} value={c.name}>
// //                   {c.flag} {c.name}
// //                 </option>
// //               ))}
// //             </select>
// //           </div>

// //           {/* Security Q & A */}
// //           <div>
// //             <label className="text-sm font-medium text-gray-700">
// //               Security Question
// //             </label>
// //             <select
// //               name="securityQuestion"
// //               value={form.securityQuestion}
// //               onChange={handleChange}
// //               onBlur={handleBlur}
// //               className={`w-full mt-1 px-4 py-3 rounded-xl border ${
// //                 errors.securityQuestion && touched.securityQuestion
// //                   ? "border-red-400 focus:ring-red-400"
// //                   : "border-gray-300 focus:ring-indigo-500"
// //               } focus:ring-2 focus:outline-none bg-gray-50`}
// //             >
// //               <option value="">Select a question</option>
// //               <option value="What was the name of your first pet?">
// //                 What was the name of your first pet?
// //               </option>
// //               <option value="What is your favorite teacher’s name?">
// //                 What is your favorite teacher’s name?
// //               </option>
// //               <option value="What city were you born in?">
// //                 What city were you born in?
// //               </option>
// //             </select>
// //             {errors.securityQuestion && touched.securityQuestion && (
// //               <p className="text-xs text-red-500 mt-1">{errors.securityQuestion}</p>
// //             )}
// //           </div>

// //           <div>
// //             <label className="text-sm font-medium text-gray-700">
// //               Security Answer
// //             </label>
// //             <input
// //               type="text"
// //               name="securityAnswer"
// //               value={form.securityAnswer}
// //               onChange={handleChange}
// //               onBlur={handleBlur}
// //               className={`w-full mt-1 px-4 py-3 rounded-xl border ${
// //                 errors.securityAnswer && touched.securityAnswer
// //                   ? "border-red-400 focus:ring-red-400"
// //                   : "border-gray-300 focus:ring-indigo-500"
// //               } focus:ring-2 focus:outline-none bg-gray-50`}
// //             />
// //             {errors.securityAnswer && touched.securityAnswer && (
// //               <p className="text-xs text-red-500 mt-1">{errors.securityAnswer}</p>
// //             )}
// //           </div>

// //           {/* Submit */}
// //           <button
// //             type="submit"
// //             disabled={isLoading}
// //             className="w-full py-3 rounded-xl text-white font-semibold text-lg bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-70"
// //           >
// //             {isLoading ? "Creating account..." : "Create Account"}
// //           </button>
// //         </form>

// //         {/* Divider */}
// //         <div className="relative my-6">
// //           <div className="absolute inset-0 flex items-center">
// //             <div className="w-full border-t border-gray-300"></div>
// //           </div>
// //           <div className="relative flex justify-center text-sm">
// //             <span className="px-2 bg-white text-gray-500">Or continue with</span>
// //           </div>
// //         </div>

// //         {/* Social Sign in */}
// //         <button className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-gray-300 bg-white hover:bg-gray-50 shadow-sm transition">
// //           <img
// //             src="https://www.svgrepo.com/show/355037/google.svg"
// //             alt="google"
// //             className="w-5 h-5"
// //           />
// //           <span className="text-gray-700 font-medium">Continue with Google</span>
// //         </button>

// //         {/* Footer */}
// //         <p className="text-center text-sm text-gray-600 mt-6">
// //           Already have an account?{" "}
// //           <Link
// //             to="/login"
// //             className="text-indigo-600 font-semibold hover:underline"
// //           >
// //             Sign in
// //           </Link>
// //         </p>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Signup;



// // import React, { useState, useEffect } from "react";
// // import { Link, useNavigate, useParams } from "react-router-dom";
// // import { useDispatch, useSelector } from "react-redux";
// // import { signupUser } from "../../features/AuthSlice";

// // const countries = [
// //   { code: "US", name: "United States", flag: "🇺🇸" },
// //   { code: "IN", name: "India", flag: "🇮🇳" },
// //   { code: "UK", name: "United Kingdom", flag: "🇬🇧" },
// // ];

// // const Signup = () => {
// //   const { role } = useParams();
// //   const [form, setForm] = useState({
// //     email: "",
// //     name: "",
// //     password: "",
// //     country: countries[0].name,
// //     securityQuestion: "",
// //     securityAnswer: "",
// //   });
// //   const [errors, setErrors] = useState({});
// //   const [touched, setTouched] = useState({});
// //   const navigate = useNavigate();
// //   const dispatch = useDispatch();

// //   const { isLoading, isError, errorMessage, user } = useSelector(
// //     (state) => state.auth
// //   );

// //   useEffect(() => {
// //     if (user) {
// //       setTimeout(() => {
// //         navigate("/login");
// //       }, 2000);
// //     }
// //   }, [user, navigate]);

// //   const validate = () => {
// //     const newErrors = {};
// //     if (!form.email) {
// //       newErrors.email = "Email is required.";
// //     } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
// //       newErrors.email = "Enter a valid email address.";
// //     }
// //     if (!form.name.trim()) newErrors.name = "Full name is required.";
// //     if (!form.password) {
// //       newErrors.password = "Password is required.";
// //     } else if (form.password.length < 6) {
// //       newErrors.password = "Password must be at least 6 characters.";
// //     }
// //     if (!form.securityQuestion) {
// //       newErrors.securityQuestion = "Select a security question.";
// //     }
// //     if (!form.securityAnswer.trim()) {
// //       newErrors.securityAnswer = "Security answer is required.";
// //     }
// //     return newErrors;
// //   };

// //   const handleChange = (e) => {
// //     setForm({ ...form, [e.target.name]: e.target.value });
// //     if (errors[e.target.name]) {
// //       setErrors({ ...errors, [e.target.name]: "" });
// //     }
// //   };

// //   const handleBlur = (e) => {
// //     setTouched({ ...touched, [e.target.name]: true });
// //     const validationErrors = validate();
// //     setErrors({ ...errors, [e.target.name]: validationErrors[e.target.name] });
// //   };

// //   const handleSubmit = (e) => {
// //     e.preventDefault();
// //     const validationErrors = validate();
// //     setErrors(validationErrors);
// //     setTouched({
// //       email: true,
// //       name: true,
// //       password: true,
// //       country: true,
// //       securityQuestion: true,
// //       securityAnswer: true,
// //     });

// //     if (Object.keys(validationErrors).length === 0) {
// //       dispatch(
// //         signupUser({
// //           ...form,
// //           role: role || "resident",
// //         })
// //       );
// //     }
// //   };

// //   return (
// //     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-slate-100 relative overflow-hidden px-4">
// //       {/* Decorative gradient orbs */}
// //       <div className="absolute -top-20 -left-20 w-80 h-80 bg-gradient-to-br from-indigo-300/30 to-purple-300/30 rounded-full blur-3xl" />
// //       <div className="absolute top-32 -right-28 w-72 h-72 bg-gradient-to-tr from-pink-300/30 to-indigo-300/30 rounded-full blur-3xl" />

// //       {/* Card */}
// //       <div className="relative z-10 w-full max-w-5xl backdrop-blur-xl bg-white/80 rounded-2xl shadow-xl border border-white/40 p-8">
// //         {/* Header */}
// //         <div className="text-center mb-6">
// //           <h1 className="text-3xl font-extrabold bg-gradient-to-r from-indigo-700 to-purple-700 text-transparent bg-clip-text">
// //             Create Account
// //           </h1>
// //           <p className="text-gray-500 text-sm">
// //             Sign up to access your {role || "resident"} dashboard
// //           </p>
// //         </div>

// //         {/* Alerts */}
// //         {user && (
// //           <div className="p-3 mb-4 text-sm rounded-lg bg-green-50 border border-green-200 text-green-700">
// //             ✅ Account created! Redirecting to login...
// //           </div>
// //         )}
// //         {isError && (
// //           <div className="p-3 mb-4 text-sm rounded-lg bg-red-50 border border-red-200 text-red-700">
// //             ❌ {errorMessage}
// //           </div>
// //         )}

// //         {/* Form (2-column layout) */}
// //         <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-6">
// //           {/* Left column */}
// //           <div>
// //             <label className="text-sm font-medium text-gray-700">Email</label>
// //             <input
// //               type="email"
// //               name="email"
// //               value={form.email}
// //               onChange={handleChange}
// //               onBlur={handleBlur}
// //               className="w-full mt-1 px-3 py-2 rounded-lg border border-gray-300 focus:ring-indigo-500 focus:ring-2 bg-gray-50"
// //               placeholder="your@email.com"
// //             />
// //             {errors.email && touched.email && (
// //               <p className="text-xs text-red-500 mt-1">{errors.email}</p>
// //             )}
// //           </div>

// //           <div>
// //             <label className="text-sm font-medium text-gray-700">Full Name</label>
// //             <input
// //               type="text"
// //               name="name"
// //               value={form.name}
// //               onChange={handleChange}
// //               onBlur={handleBlur}
// //               className="w-full mt-1 px-3 py-2 rounded-lg border border-gray-300 focus:ring-indigo-500 focus:ring-2 bg-gray-50"
// //               placeholder="John Doe"
// //             />
// //             {errors.name && touched.name && (
// //               <p className="text-xs text-red-500 mt-1">{errors.name}</p>
// //             )}
// //           </div>

// //           <div>
// //             <label className="text-sm font-medium text-gray-700">Password</label>
// //             <input
// //               type="password"
// //               name="password"
// //               value={form.password}
// //               onChange={handleChange}
// //               onBlur={handleBlur}
// //               className="w-full mt-1 px-3 py-2 rounded-lg border border-gray-300 focus:ring-indigo-500 focus:ring-2 bg-gray-50"
// //               placeholder="••••••••"
// //             />
// //             {errors.password && touched.password && (
// //               <p className="text-xs text-red-500 mt-1">{errors.password}</p>
// //             )}
// //           </div>

// //           <div>
// //             <label className="text-sm font-medium text-gray-700">Country</label>
// //             <select
// //               name="country"
// //               value={form.country}
// //               onChange={handleChange}
// //               className="w-full mt-1 px-3 py-2 rounded-lg border border-gray-300 focus:ring-indigo-500 focus:ring-2 bg-gray-50"
// //             >
// //               {countries.map((c) => (
// //                 <option key={c.code} value={c.name}>
// //                   {c.flag} {c.name}
// //                 </option>
// //               ))}
// //             </select>
// //           </div>

// //           <div>
// //             <label className="text-sm font-medium text-gray-700">
// //               Security Question
// //             </label>
// //             <select
// //               name="securityQuestion"
// //               value={form.securityQuestion}
// //               onChange={handleChange}
// //               className="w-full mt-1 px-3 py-2 rounded-lg border border-gray-300 focus:ring-indigo-500 focus:ring-2 bg-gray-50"
// //             >
// //               <option value="">Select a question</option>
// //               <option value="What was the name of your first pet?">
// //                 What was the name of your first pet?
// //               </option>
// //               <option value="What is your favorite teacher’s name?">
// //                 What is your favorite teacher’s name?
// //               </option>
// //               <option value="What city were you born in?">
// //                 What city were you born in?
// //               </option>
// //             </select>
// //             {errors.securityQuestion && touched.securityQuestion && (
// //               <p className="text-xs text-red-500 mt-1">{errors.securityQuestion}</p>
// //             )}
// //           </div>

// //           <div>
// //             <label className="text-sm font-medium text-gray-700">
// //               Security Answer
// //             </label>
// //             <input
// //               type="text"
// //               name="securityAnswer"
// //               value={form.securityAnswer}
// //               onChange={handleChange}
// //               className="w-full mt-1 px-3 py-2 rounded-lg border border-gray-300 focus:ring-indigo-500 focus:ring-2 bg-gray-50"
// //             />
// //             {errors.securityAnswer && touched.securityAnswer && (
// //               <p className="text-xs text-red-500 mt-1">
// //                 {errors.securityAnswer}
// //               </p>
// //             )}
// //           </div>

// //           {/* Submit spans full width */}
// //           <div className="col-span-2">
// //             <button
// //               type="submit"
// //               disabled={isLoading}
// //               className="w-full py-3 rounded-lg text-white font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 shadow-md transition disabled:opacity-70"
// //             >
// //               {isLoading ? "Creating account..." : "Create Account"}
// //             </button>
// //           </div>
// //         </form>

// //         {/* Footer */}
// //         <p className="text-center text-sm text-gray-600 mt-4">
// //           Already have an account?{" "}
// //           <Link to="/login" className="text-indigo-600 font-medium hover:underline">
// //             Sign in
// //           </Link>
// //         </p>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Signup;

// import React, { useState, useEffect } from "react";

// const countries = [
//   { code: "US", name: "United States", flag: "🇺🇸" },
//   { code: "IN", name: "India", flag: "🇮🇳" },
//   { code: "UK", name: "United Kingdom", flag: "🇬🇧" },
//   { code: "CA", name: "Canada", flag: "🇨🇦" },
//   { code: "AU", name: "Australia", flag: "🇦🇺" },
// ];

// const ModernSignup = () => {
//   const [form, setForm] = useState({
//     email: "",
//     name: "",
//     password: "",
//     country: countries[0].name,
//     securityQuestion: "",
//     securityAnswer: "",
//   });
//   const [errors, setErrors] = useState({});
//   const [touched, setTouched] = useState({});
//   const [isLoading, setIsLoading] = useState(false);
//   const [showSuccess, setShowSuccess] = useState(false);

//   const validate = () => {
//     const newErrors = {};
//     if (!form.email) {
//       newErrors.email = "Email is required.";
//     } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
//       newErrors.email = "Enter a valid email address.";
//     }
//     if (!form.name.trim()) newErrors.name = "Full name is required.";
//     if (!form.password) {
//       newErrors.password = "Password is required.";
//     } else if (form.password.length < 6) {
//       newErrors.password = "Password must be at least 6 characters.";
//     }
//     if (!form.securityQuestion) {
//       newErrors.securityQuestion = "Select a security question.";
//     }
//     if (!form.securityAnswer.trim()) {
//       newErrors.securityAnswer = "Security answer is required.";
//     }
//     return newErrors;
//   };

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//     if (errors[e.target.name]) {
//       setErrors({ ...errors, [e.target.name]: "" });
//     }
//   };

//   const handleBlur = (e) => {
//     setTouched({ ...touched, [e.target.name]: true });
//     const validationErrors = validate();
//     setErrors({ ...errors, [e.target.name]: validationErrors[e.target.name] });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const validationErrors = validate();
//     setErrors(validationErrors);
//     setTouched({
//       email: true,
//       name: true,
//       password: true,
//       country: true,
//       securityQuestion: true,
//       securityAnswer: true,
//     });

//     if (Object.keys(validationErrors).length === 0) {
//       setIsLoading(true);
//       // Simulate API call
//       setTimeout(() => {
//         setIsLoading(false);
//         setShowSuccess(true);
//         setTimeout(() => setShowSuccess(false), 3000);
//       }, 1500);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-indigo-50 flex">
//       {/* Left Side - Form */}
//       <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
//         <div className="w-full max-w-md">
//           {/* Logo/Brand */}
//           <div className="mb-8">
//             <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-xl flex items-center justify-center mb-4">
//               <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
//                 <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
//               </svg>
//             </div>
//             <h1 className="text-3xl font-bold text-gray-900 mb-2">
//               Create your account
//             </h1>
//             <p className="text-gray-600">
//               Sign up to start your 30 days free trial
//             </p>
//           </div>

//           {/* Google Signup Button */}
//           <button className="w-full mb-6 px-4 py-3 border border-gray-300 rounded-xl flex items-center justify-center gap-3 hover:bg-gray-50 transition-colors">
//             <svg className="w-5 h-5" viewBox="0 0 24 24">
//               <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
//               <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
//               <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
//               <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
//             </svg>
//             <span className="text-gray-700 font-medium">Sign in with Google</span>
//           </button>

//           <div className="text-center mb-6">
//             <span className="text-gray-500 text-sm">or</span>
//           </div>

//           {/* Success Alert */}
//           {showSuccess && (
//             <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl">
//               <div className="flex items-center gap-2 text-green-800">
//                 <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
//                   <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"/>
//                 </svg>
//                 <span className="font-medium">Account created successfully!</span>
//               </div>
//             </div>
//           )}

//           {/* Form */}
//           <div className="space-y-4">
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Name*
//               </label>
//               <input
//                 type="text"
//                 name="name"
//                 value={form.name}
//                 onChange={handleChange}
//                 onBlur={handleBlur}
//                 placeholder="Enter your name"
//                 className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
//               />
//               {errors.name && touched.name && (
//                 <p className="text-sm text-red-500 mt-1">{errors.name}</p>
//               )}
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Email*
//               </label>
//               <input
//                 type="email"
//                 name="email"
//                 value={form.email}
//                 onChange={handleChange}
//                 onBlur={handleBlur}
//                 placeholder="Enter your email"
//                 className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
//               />
//               {errors.email && touched.email && (
//                 <p className="text-sm text-red-500 mt-1">{errors.email}</p>
//               )}
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Password*
//               </label>
//               <input
//                 type="password"
//                 name="password"
//                 value={form.password}
//                 onChange={handleChange}
//                 onBlur={handleBlur}
//                 placeholder="Enter your password"
//                 className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
//               />
//               {errors.password && touched.password && (
//                 <p className="text-sm text-red-500 mt-1">{errors.password}</p>
//               )}
//             </div>

//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Country
//                 </label>
//                 <select
//                   name="country"
//                   value={form.country}
//                   onChange={handleChange}
//                   className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all bg-white"
//                 >
//                   {countries.map((c) => (
//                     <option key={c.code} value={c.name}>
//                       {c.flag} {c.name}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Security Question*
//                 </label>
//                 <select
//                   name="securityQuestion"
//                   value={form.securityQuestion}
//                   onChange={handleChange}
//                   onBlur={handleBlur}
//                   className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all bg-white"
//                 >
//                   <option value="">Select question</option>
//                   <option value="What was the name of your first pet?">
//                     First pet's name?
//                   </option>
//                   <option value="What is your favorite teacher's name?">
//                     Favorite teacher?
//                   </option>
//                   <option value="What city were you born in?">
//                     Birth city?
//                   </option>
//                 </select>
//                 {errors.securityQuestion && touched.securityQuestion && (
//                   <p className="text-sm text-red-500 mt-1">{errors.securityQuestion}</p>
//                 )}
//               </div>
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Security Answer*
//               </label>
//               <input
//                 type="text"
//                 name="securityAnswer"
//                 value={form.securityAnswer}
//                 onChange={handleChange}
//                 onBlur={handleBlur}
//                 placeholder="Enter your answer"
//                 className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
//               />
//               {errors.securityAnswer && touched.securityAnswer && (
//                 <p className="text-sm text-red-500 mt-1">{errors.securityAnswer}</p>
//               )}
//             </div>

//             <button
//               onClick={handleSubmit}
//               disabled={isLoading}
//               className="w-full mt-6 py-3 px-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-indigo-700 focus:ring-4 focus:ring-purple-300 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
//             >
//               {isLoading ? (
//                 <div className="flex items-center justify-center gap-2">
//                   <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
//                   Creating account...
//                 </div>
//               ) : (
//                 "Create Account"
//               )}
//             </button>
//           </div>

//           <p className="text-center text-sm text-gray-600 mt-6">
//             Already have an account?{" "}
//             <button className="text-purple-600 font-medium hover:underline bg-none border-none cursor-pointer">
//               Login Here
//             </button>
//           </p>
//         </div>
//       </div>

//       {/* Right Side - Visual Dashboard */}
//       <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-purple-600 via-purple-500 to-indigo-600 items-center justify-center p-8 relative overflow-hidden">
//         {/* Background decoration */}
//         <div className="absolute inset-0 bg-white/5 backdrop-blur-3xl"></div>
//         <div className="absolute top-20 left-20 w-32 h-32 bg-white/10 rounded-full blur-xl"></div>
//         <div className="absolute bottom-20 right-20 w-40 h-40 bg-white/10 rounded-full blur-xl"></div>

//         {/* Dashboard mockup */}
//         <div className="relative z-10 w-full max-w-md">
//           {/* Analytics Card */}
//           <div className="bg-white/20 backdrop-blur-xl rounded-2xl p-6 mb-6 border border-white/30">
//             {/* Bar Chart */}
//             <div className="flex items-end justify-between mb-4 h-20">
//               {[40, 60, 45, 80, 65, 90, 70, 95].map((height, i) => (
//                 <div
//                   key={i}
//                   className="bg-gradient-to-t from-white/60 to-white/80 rounded-t-sm"
//                   style={{ 
//                     width: '10px', 
//                     height: `${height}%`,
//                     animationDelay: `${i * 100}ms`
//                   }}
//                 ></div>
//               ))}
//             </div>
            
//             <div className="text-white/90">
//               <div className="text-xs uppercase tracking-wide text-white/60 mb-1">Total Sales</div>
//               <div className="text-2xl font-bold">$527.8K</div>
//               <div className="text-xs text-white/70 flex items-center gap-1 mt-1">
//                 <span className="text-green-300">+32%</span>
//                 <span>last month</span>
//               </div>
//             </div>
//           </div>

//           {/* Revenue Sources */}
//           <div className="bg-white/20 backdrop-blur-xl rounded-2xl p-6 border border-white/30">
//             <div className="flex items-center justify-between mb-4">
//               <div className="w-16 h-16 bg-white/20 rounded-lg"></div>
//               <div className="w-12 h-12 bg-yellow-300 rounded-lg"></div>
//               <div className="w-12 h-12 bg-blue-300 rounded-lg"></div>
//               <div className="w-12 h-12 bg-pink-300 rounded-lg"></div>
//             </div>
//             <div className="text-white/90">
//               <div className="text-xs text-white/70 mb-1">Revenue Sources</div>
//               <div className="flex gap-4 text-xs">
//                 <span>Social Media</span>
//                 <span>TV & Radio</span>
//                 <span>Billboards</span>
//               </div>
//             </div>
//           </div>

//           {/* Testimonial */}
//           <div className="mt-6 bg-white/15 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
//             <div className="text-white/90">
//               <div className="text-sm mb-3 italic">
//                 "Our platform is surprisingly handy for keeping all my business data organized and accessible."
//               </div>
//               <div className="text-xs text-white/70">
//                 — Sarah Johnson, Business Owner
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ModernSignup;





import React, { useState } from "react";

const countries = [
  { code: "US", name: "United States", flag: "🇺🇸" },
  { code: "IN", name: "India", flag: "🇮🇳" },
  { code: "UK", name: "United Kingdom", flag: "🇬🇧" },
  { code: "CA", name: "Canada", flag: "🇨🇦" },
  { code: "AU", name: "Australia", flag: "🇦🇺" },
];

const CompactSignup = () => {
  const [form, setForm] = useState({
    email: "",
    name: "",
    password: "",
    country: countries[0].name,
    securityQuestion: "",
    securityAnswer: "",
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!form.email) {
      newErrors.email = "Email required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Invalid email";
    }
    if (!form.name.trim()) newErrors.name = "Name required";
    if (!form.password) {
      newErrors.password = "Password required";
    } else if (form.password.length < 6) {
      newErrors.password = "Min 6 characters";
    }
    if (!form.securityQuestion) {
      newErrors.securityQuestion = "Select question";
    }
    if (!form.securityAnswer.trim()) {
      newErrors.securityAnswer = "Answer required";
    }
    return newErrors;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 2000);
      }, 1200);
    }
  };

  return (
    <div className="h-screen bg-gradient-to-br from-purple-50 via-white to-indigo-50 flex overflow-hidden">
      {/* Left Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6">
        <div className="w-full max-w-sm">
          {/* Header */}
          <div className="text-center mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-xl flex items-center justify-center mx-auto mb-3">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">
              Create Account
            </h1>
            <p className="text-sm text-gray-600">
              Start your 30 days free trial
            </p>
          </div>

          {/* Google Button */}
          <button className="w-full mb-4 px-3 py-2.5 border border-gray-300 rounded-lg flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors text-sm">
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            <span className="text-gray-700 font-medium">Sign in with Google</span>
          </button>

          <div className="text-center mb-4">
            <span className="text-gray-400 text-xs">or</span>
          </div>

          {/* Success Alert */}
          {showSuccess && (
            <div className="mb-3 p-3 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center gap-2 text-green-800">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"/>
                </svg>
                <span className="text-sm font-medium">Account created!</span>
              </div>
            </div>
          )}

          {/* Compact Form Grid */}
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Name*</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Full name"
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
                />
                {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
              </div>
              
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Email*</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
                />
                {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Password*</label>
                <input
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Password"
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
                />
                {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password}</p>}
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Country</label>
                <select
                  name="country"
                  value={form.country}
                  onChange={handleChange}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all bg-white"
                >
                  {countries.map((c) => (
                    <option key={c.code} value={c.name}>
                      {c.flag} {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Security Question*</label>
              <select
                name="securityQuestion"
                value={form.securityQuestion}
                onChange={handleChange}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all bg-white"
              >
                <option value="">Choose a security question</option>
                <option value="What was the name of your first pet?">First pet's name?</option>
                <option value="What is your favorite teacher's name?">Favorite teacher?</option>
                <option value="What city were you born in?">Birth city?</option>
              </select>
              {errors.securityQuestion && <p className="text-xs text-red-500 mt-1">{errors.securityQuestion}</p>}
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Security Answer*</label>
              <input
                type="text"
                name="securityAnswer"
                value={form.securityAnswer}
                onChange={handleChange}
                placeholder="Your answer"
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
              />
              {errors.securityAnswer && <p className="text-xs text-red-500 mt-1">{errors.securityAnswer}</p>}
            </div>

            <button
              onClick={handleSubmit}
              disabled={isLoading}
              className="w-full mt-4 py-2.5 px-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-sm font-semibold rounded-lg hover:from-purple-700 hover:to-indigo-700 focus:ring-4 focus:ring-purple-300 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Creating...
                </div>
              ) : (
                "Create Account"
              )}
            </button>
          </div>

          <p className="text-center text-xs text-gray-600 mt-4">
            Already have an account?{" "}
            <button className="text-purple-600 font-medium hover:underline">
              Login Here
            </button>
          </p>
        </div>
      </div>

      {/* Right Side - Compact Dashboard */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-purple-600 via-purple-500 to-indigo-600 items-center justify-center p-6 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-white/5 backdrop-blur-3xl"></div>
        <div className="absolute top-10 left-10 w-24 h-24 bg-white/10 rounded-full blur-xl"></div>
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-white/10 rounded-full blur-xl"></div>

        {/* Compact Dashboard */}
        <div className="relative z-10 w-full max-w-xs space-y-4">
          {/* Sales Analytics */}
          <div className="bg-white/20 backdrop-blur-xl rounded-xl p-4 border border-white/30">
            <div className="flex items-end justify-between mb-3 h-12">
              {[30, 45, 35, 60, 50, 70, 55, 75].map((height, i) => (
                <div
                  key={i}
                  className="bg-gradient-to-t from-white/60 to-white/90 rounded-t-sm w-2"
                  style={{ height: `${height}%` }}
                ></div>
              ))}
            </div>
            <div className="text-white/90">
              <div className="text-xs uppercase tracking-wide text-white/60 mb-1">Total Sales</div>
              <div className="text-lg font-bold">$527.8K</div>
              <div className="text-xs text-white/70 flex items-center gap-1">
                <span className="text-green-300">+32%</span>
                <span>vs last month</span>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-2">
            <div className="bg-white/20 backdrop-blur-xl rounded-lg p-3 border border-white/30">
              <div className="w-8 h-8 bg-yellow-400 rounded-lg mb-2"></div>
              <div className="text-white/90 text-xs">Social</div>
            </div>
            <div className="bg-white/20 backdrop-blur-xl rounded-lg p-3 border border-white/30">
              <div className="w-8 h-8 bg-blue-400 rounded-lg mb-2"></div>
              <div className="text-white/90 text-xs">Media</div>
            </div>
            <div className="bg-white/20 backdrop-blur-xl rounded-lg p-3 border border-white/30">
              <div className="w-8 h-8 bg-pink-400 rounded-lg mb-2"></div>
              <div className="text-white/90 text-xs">Ads</div>
            </div>
          </div>

          {/* Testimonial */}
          <div className="bg-white/15 backdrop-blur-xl rounded-xl p-4 border border-white/20">
            <div className="text-white/90">
              <div className="text-sm mb-2 italic">
                "Perfect for organizing business data efficiently."
              </div>
              <div className="text-xs text-white/70">— Sarah Johnson</div>
            </div>
          </div>

          {/* Platform Features */}
          <div className="bg-white/20 backdrop-blur-xl rounded-xl p-4 border border-white/30">
            <div className="text-white/90 text-xs font-medium mb-2">Platform Benefits</div>
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs text-white/80">
                <div className="w-1.5 h-1.5 bg-green-400 rounded-full"></div>
                <span>Real-time Analytics</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-white/80">
                <div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div>
                <span>Data Security</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-white/80">
                <div className="w-1.5 h-1.5 bg-purple-400 rounded-full"></div>
                <span>Easy Integration</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompactSignup;