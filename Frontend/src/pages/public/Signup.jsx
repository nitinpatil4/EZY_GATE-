import React, { useState } from 'react';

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
    <div className="min-h-screen flex flex-col md:flex-row bg-gray-50">
      {/* Left Section */}
      <div className="md:w-1/2 flex flex-col justify-center px-8 py-10 bg-white border-b md:border-b-0 md:border-r border-gray-200">
        {/* Stripe Logo */}
        <div className="mb-10">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/6/6f/Stripe_Logo%2C_revised_2016.svg"
            alt="Stripe Logo"
            className="h-10 w-auto"
          />
        </div>
        <ul className="space-y-8">
          <li>
            <span className="font-bold text-lg">Get started quickly</span>
            <div className="text-gray-600 text-base mt-1">
              Integrate with developer-friendly APIs or choose low-code or pre-built solutions.
            </div>
          </li>
          <li>
            <span className="font-bold text-lg">Support any business model</span>
            <div className="text-gray-600 text-base mt-1">
              Ecommerce, subscriptions, SaaS platforms, marketplaces, and more—all within a unified platform.
            </div>
          </li>
          <li>
            <span className="font-bold text-lg">Join millions of businesses</span>
            <div className="text-gray-600 text-base mt-1">
              Stripe is trusted by ambitious startups and enterprises of every size.
            </div>
          </li>
        </ul>
      </div>
      {/* Right Section (Form Card) */}
      <div className="md:w-1/2 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold mb-6 text-center">Create your Stripe account</h2>
          <form onSubmit={handleSubmit} noValidate>
            {/* Email */}
            <div className="mb-4">
              <label htmlFor="email" className="block text-gray-700 mb-1">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                className={`w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-[#635bff] ${errors.email && touched.email ? 'border-red-500' : 'border-gray-300'}`}
                value={form.email}
                onChange={handleChange}
                onBlur={handleBlur}
                autoComplete="off"
              />
              {errors.email && touched.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email}</p>
              )}
            </div>
            {/* Full Name */}
            <div className="mb-4">
              <label htmlFor="name" className="block text-gray-700 mb-1">Full name</label>
              <input
                type="text"
                id="name"
                name="name"
                className={`w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-[#635bff] ${errors.name && touched.name ? 'border-red-500' : 'border-gray-300'}`}
                value={form.name}
                onChange={handleChange}
                onBlur={handleBlur}
                autoComplete="off"
              />
              {errors.name && touched.name && (
                <p className="text-red-500 text-sm mt-1">{errors.name}</p>
              )}
            </div>
            {/* Password */}
            <div className="mb-4">
              <label htmlFor="password" className="block text-gray-700 mb-1">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                className={`w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-[#635bff] ${errors.password && touched.password ? 'border-red-500' : 'border-gray-300'}`}
                value={form.password}
                onChange={handleChange}
                onBlur={handleBlur}
                autoComplete="off"
              />
              {errors.password && touched.password && (
                <p className="text-red-500 text-sm mt-1">{errors.password}</p>
              )}
            </div>
            {/* Country */}
            <div className="mb-6">
              <label htmlFor="country" className="block text-gray-700 mb-1">Country</label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-xl">{countries.find(c => c.name === form.country)?.flag}</span>
                <select
                  id="country"
                  name="country"
                  className="w-full pl-10 pr-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-[#635bff] border-gray-300 bg-white"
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
              className="w-full bg-[#635bff] text-white py-2 rounded font-semibold hover:bg-[#5546e8] transition-colors mb-4 shadow"
            >
              Create account
            </button>
            {/* Divider */}
            <div className="flex items-center my-4">
              <div className="flex-grow h-px bg-gray-200" />
              <span className="mx-3 text-gray-400 text-sm">OR</span>
              <div className="flex-grow h-px bg-gray-200" />
            </div>
            {/* Google Sign Up */}
            <button
              type="button"
              className="w-full flex items-center justify-center border border-gray-300 bg-white py-2 rounded font-semibold hover:bg-gray-50 transition-colors mb-2 shadow-sm"
            >
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg"
                alt="Google logo"
                className="h-5 w-5 mr-2"
              />
              Sign up with Google
            </button>
          </form>
          <div className="text-center mt-6 text-sm text-gray-600">
            Already have an account?{' '}
            <a href="#" className="text-[#635bff] font-semibold hover:underline">Sign in</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;