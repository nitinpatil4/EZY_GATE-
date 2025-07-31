import React, { useState } from 'react';

const countries = [
  { code: 'IN', name: 'India' },
  { code: 'US', name: 'United States' },
  { code: 'CA', name: 'Canada' },
  { code: 'GB', name: 'United Kingdom' },
  { code: 'AU', name: 'Australia' },
  // Add more countries as needed
];

const Contact = () => {
  const [form, setForm] = useState({
    email: '',
    country: 'India',
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!form.email) {
      newErrors.email = 'Work email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Enter a valid email address.';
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
      alert('Form submitted!');
    }
  };

    return (
    <div className="min-h-screen bg-[#f6f9fc] flex flex-col">
      {/* Header */}
      <div className="px-4 pt-8 pb-4">
        <div className="flex justify-between items-center">
          <div className="text-xl font-bold text-gray-800">
            EzyGate
          </div>
          <button className="bg-sky-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-sky-600 transition-colors text-sm">
            Sign up
          </button>
        </div>
      </div>

      {/* Main Card */}
      <div className="flex-1 flex items-center justify-center px-4 pb-8">
        <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">
        <h1 className="text-2xl font-bold mb-2">Let's get you to the right place</h1>
        <p className="text-gray-600 mb-6">We just need a few quick details.</p>

        <form onSubmit={handleSubmit} noValidate>
          {/* Work Email */}
          <div className="mb-6">
            <label htmlFor="email" className="block text-gray-700 mb-2 font-medium">
              Work email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#635bff] focus:border-[#635bff] transition-colors ${
                errors.email && touched.email ? 'border-red-500' : 'border-gray-300'
              }`}
              value={form.email}
              onChange={handleChange}
              onBlur={handleBlur}
              autoComplete="off"
            />
            {errors.email && touched.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
            )}
          </div>

          {/* Country/Region */}
          <div className="mb-6">
            <label htmlFor="country" className="block text-gray-700 mb-2 font-medium">
              Country/Region
            </label>
            <select
              id="country"
              name="country"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#635bff] focus:border-[#635bff] transition-colors bg-white"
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
          <div className="mb-6 p-4 bg-gray-50 rounded-lg max-h-32 overflow-y-auto">
            <p className="text-sm text-gray-600 leading-relaxed">
              We're now available by invite only in India, and currently only supporting businesses with a focus on international expansion.
            </p>
            <p className="text-sm text-gray-600 leading-relaxed mt-2">
              Please fill out this form, and we'll reach out to you if we're able to support you. If not, we'll be in touch when we're ready to open up access more broadly soon.
            </p>
          </div>

          {/* Continue Button */}
          <button
            type="submit"
            className="w-full bg-[#635bff] text-white rounded-full px-6 py-3 font-semibold hover:bg-indigo-600 transition-colors flex items-center justify-center"
          >
            Continue
            <span className="ml-2">→</span>
          </button>
        </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;