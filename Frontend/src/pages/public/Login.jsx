import React, { useState } from 'react';

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!form.email) {
      newErrors.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Enter a valid email address.';
    }
    if (!form.password) {
      newErrors.password = 'Password is required.';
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
    setTouched({ email: true, password: true });
    if (Object.keys(validationErrors).length === 0) {
      // Submit login logic here
      alert('Signed in!');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold mb-2 text-center">Sign in to your account</h2>
        <p className="text-gray-500 text-center mb-6 text-sm">Welcome back! Please enter your credentials to continue.</p>
        <form onSubmit={handleSubmit} noValidate>
          {/* Email */}
          <div className="mb-4">
            <label htmlFor="email" className="block text-gray-700 mb-1">Email Address</label>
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
          {/* Password */}
          <div className="mb-1">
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
          <div className="flex justify-end mb-4">
            <a href="#" className="text-xs text-[#635bff] hover:underline">Forgot password?</a>
          </div>
          <button
            type="submit"
            className="w-full bg-[#635bff] text-white py-2 rounded font-semibold hover:bg-[#5546e8] transition-colors mb-4 shadow"
          >
            Sign In
          </button>
          {/* Divider */}
          <div className="flex items-center my-4">
            <div className="flex-grow h-px bg-gray-200" />
            <span className="mx-3 text-gray-400 text-sm">OR</span>
            <div className="flex-grow h-px bg-gray-200" />
          </div>
          {/* Google Sign In */}
          <button
            type="button"
            className="w-full flex items-center justify-center border border-gray-300 bg-white py-2 rounded font-semibold hover:bg-gray-50 transition-colors mb-2 shadow-sm"
          >
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg"
              alt="Google logo"
              className="h-5 w-5 mr-2"
            />
            Sign in with Google
          </button>
        </form>
        <div className="text-center mt-6 text-sm text-gray-600">
          Don't have an account?{' '}
          <a href="#" className="text-[#635bff] font-semibold hover:underline">Sign up</a>
        </div>
      </div>
    </div>
  );
};

export default Login;