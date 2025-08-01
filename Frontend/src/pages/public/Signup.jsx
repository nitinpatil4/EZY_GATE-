import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const countries = [
  { code: 'US', name: 'United States', flag: '🇺🇸' },
  // Add more countries as needed
];

const Signup = () => {
  const [form, setForm] = useState({
    email: '',
    name: '',
    password: '',
    country: countries[0].name,
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!form.email) {
      newErrors.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Enter a valid email address.';
    }
    if (!form.name.trim()) newErrors.name = 'Full name is required.';
    if (!form.password) {
      newErrors.password = 'Password is required.';
    } else if (form.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters.';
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
    setTouched({ email: true, name: true, password: true, country: true });
    if (Object.keys(validationErrors).length === 0) {
      // Submit form logic here
      alert('Account created!');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 px-4 py-8">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-72 h-72 bg-blue-200/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-200/20 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)]" />
      </div>

      {/* Form Card */}
      <div className="relative z-10 w-full max-w-md bg-white/95 backdrop-blur-sm rounded-3xl shadow-xl border border-gray-200 p-4 md:p-6">
        {/* Header */}
        <div className="text-center mb-4">
          
          <h2 className="text-xl font-bold mb-1 bg-gradient-to-r from-gray-900 to-blue-800 bg-clip-text text-transparent">
            Create your account
          </h2>
          <p className="text-sm text-gray-600">Join thousands of communities using EzyGate</p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-3">
          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-gray-700 mb-1 font-semibold text-xs">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-gray-900 placeholder-gray-500 text-sm ${
                errors.email && touched.email ? 'border-red-500 bg-red-50' : 'border-gray-300 bg-gray-50'
              }`}
              value={form.email}
              onChange={handleChange}
              onBlur={handleBlur}
              autoComplete="off"
              placeholder="Enter your email"
            />
            {errors.email && touched.email && (
              <p className="text-red-500 text-xs mt-1 flex items-center">
                <span className="mr-1">⚠️</span>
                {errors.email}
              </p>
            )}
          </div>

          {/* Full Name */}
          <div>
            <label htmlFor="name" className="block text-gray-700 mb-1 font-semibold text-xs">Full name</label>
            <input
              type="text"
              id="name"
              name="name"
              className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-gray-900 placeholder-gray-500 text-sm ${
                errors.name && touched.name ? 'border-red-500 bg-red-50' : 'border-gray-300 bg-gray-50'
              }`}
              value={form.name}
              onChange={handleChange}
              onBlur={handleBlur}
              autoComplete="off"
              placeholder="Enter your full name"
            />
            {errors.name && touched.name && (
              <p className="text-red-500 text-xs mt-1 flex items-center">
                <span className="mr-1">⚠️</span>
                {errors.name}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label htmlFor="password" className="block text-gray-700 mb-1 font-semibold text-xs">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-gray-900 placeholder-gray-500 text-sm ${
                errors.password && touched.password ? 'border-red-500 bg-red-50' : 'border-gray-300 bg-gray-50'
              }`}
              value={form.password}
              onChange={handleChange}
              onBlur={handleBlur}
              autoComplete="off"
              placeholder="Create a password"
            />
            {errors.password && touched.password && (
              <p className="text-red-500 text-xs mt-1 flex items-center">
                <span className="mr-1">⚠️</span>
                {errors.password}
              </p>
            )}
          </div>

          {/* Country */}
          <div>
            <label htmlFor="country" className="block text-gray-700 mb-1 font-semibold text-xs">Country</label>
            <div className="relative">
              <span className="absolute left-3 top-2.5 text-sm">{countries.find(c => c.name === form.country)?.flag}</span>
              <select
                id="country"
                name="country"
                className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-gray-900 text-sm bg-gray-50"
                value={form.country}
                onChange={handleChange}
                onBlur={handleBlur}
              >
                {countries.map((country) => (
                  <option key={country.code} value={country.name}>{country.name}</option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 rounded-xl font-semibold hover:from-blue-500 hover:to-purple-500 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl mt-4"
          >
            Create account
          </button>

          {/* Divider */}
          <div className="flex items-center my-3">
            <div className="flex-grow h-px bg-gray-200" />
            <span className="mx-3 text-gray-400 text-xs">OR</span>
            <div className="flex-grow h-px bg-gray-200" />
          </div>

          {/* Google Sign Up */}
          <button
            type="button"
            className="w-full flex items-center justify-center border border-gray-300 bg-white py-2 rounded-xl font-semibold hover:bg-gray-50 transition-all duration-300 shadow-sm"
          >
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg"
              alt="Google logo"
              className="h-4 w-4 mr-2"
            />
            Sign up with Google
          </button>
        </form>

        <div className="text-center mt-4 text-xs text-gray-600">
          Already have an account?{' '}
          <Link to="/login">
          <span className="text-blue-600 font-semibold hover:underline">Sign in</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Signup;