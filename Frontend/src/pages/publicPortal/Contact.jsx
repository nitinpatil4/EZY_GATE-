import React, { useState } from "react";

const countries = [
  { code: "IN", name: "India" },
  { code: "US", name: "United States" },
  { code: "CA", name: "Canada" },
  { code: "GB", name: "United Kingdom" },
  { code: "AU", name: "Australia" },
  // Add more countries as needed
];

const Contact = () => {
  const [form, setForm] = useState({
    email: "",
    country: "India",
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!form.email) {
      newErrors.email = "Work email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Enter a valid email address.";
    }
    return newErrors;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleBlur = (e) => {
    setTouched({ ...touched, [e.target.name]: true });
    setErrors(validate());
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    setTouched({ email: true, country: true });
    if (Object.keys(validationErrors).length === 0) {
      // Submit form logic here
      alert("Form submitted!");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex flex-col">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-72 h-72 bg-blue-200/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-200/20 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)]" />
      </div>

      {/* Header */}
      <div className="relative z-10 px-4 pt-6 pb-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg mr-3 shadow-sm"></div>
            <span className="text-xl font-bold text-gray-900">EzyGate</span>
          </div>
          <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-xl font-semibold hover:from-blue-500 hover:to-purple-500 transition-all duration-300 transform hover:scale-105 text-sm shadow-lg">
            Sign up
          </button>
        </div>
      </div>

      {/* Main Card */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-4 pb-4">
        <div className="w-full max-w-2xl bg-white/95 backdrop-blur-sm rounded-3xl shadow-xl border border-gray-200 p-4 md:p-6">
          <div className="text-center mb-4">
            <div className="inline-flex items-center px-3 py-1 bg-blue-100 border border-blue-200 rounded-full text-xs font-medium text-blue-700 mb-2">
              Contact Us
            </div>
            <h1 className="text-xl md:text-2xl font-bold mb-2 bg-gradient-to-r from-gray-900 to-blue-800 bg-clip-text text-transparent">
              Let's get you to the right place
            </h1>
            <p className="text-base text-gray-600">
              We just need a few quick details.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-3">
            {/* Work Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-gray-700 mb-1 font-semibold text-sm"
              >
                Work email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                className={`w-full px-3 py-2 bg-gray-50 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-gray-900 placeholder-gray-500 text-sm ${
                  errors.email && touched.email
                    ? "border-red-500 bg-red-50"
                    : "border-gray-300"
                }`}
                value={form.email}
                onChange={handleChange}
                onBlur={handleBlur}
                autoComplete="off"
                placeholder="Enter your work email"
              />
              {errors.email && touched.email && (
                <p className="text-red-500 text-xs mt-1 flex items-center">
                  <span className="mr-1">⚠️</span>
                  {errors.email}
                </p>
              )}
            </div>

            {/* Country/Region */}
            <div>
              <label
                htmlFor="country"
                className="block text-gray-700 mb-1 font-semibold text-sm"
              >
                Country/Region
              </label>
              <select
                id="country"
                name="country"
                className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-gray-900 text-sm"
                value={form.country}
                onChange={handleChange}
                onBlur={handleBlur}
              >
                {countries.map((country) => (
                  <option key={country.code} value={country.name}>
                    {country.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Info Text Block */}
            <div className="p-3 bg-blue-50 border border-blue-100 rounded-xl">
              <div className="flex items-start mb-1">
                <div className="w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center mr-2 mt-0.5">
                  <span className="text-white text-xs">ℹ️</span>
                </div>
                <h3 className="font-semibold text-gray-900 text-sm">
                  Important Information
                </h3>
              </div>
              <div className="ml-6 space-y-1 max-h-16 overflow-y-auto">
                <p className="text-gray-700 leading-relaxed text-xs">
                  We're now available by invite only in India, and currently
                  only supporting businesses with a focus on international
                  expansion.
                </p>
                <p className="text-gray-700 leading-relaxed text-xs">
                  Please fill out this form, and we'll reach out to you if we're
                  able to support you. If not, we'll be in touch when we're
                  ready to open up access more broadly soon.
                </p>
              </div>
            </div>

            {/* Continue Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl px-6 py-2 font-semibold hover:from-blue-500 hover:to-purple-500 transition-all duration-300 transform hover:scale-105 flex items-center justify-center text-sm shadow-lg hover:shadow-xl group mt-4"
            >
              Continue
              <span className="ml-2 group-hover:translate-x-1 transition-transform duration-300 text-sm">
                →
              </span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
