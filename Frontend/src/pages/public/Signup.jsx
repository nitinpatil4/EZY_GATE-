import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../../services/authService';

const countries = [
  { code: 'US', name: 'United States', flag: '🇺🇸' },
  // Add more countries as needed
];

const Signup = () => {
  const [form, setForm] = useState({
    emailOrPhone: '',
    name: '',
    password: '',
    country: countries[0].name,
    securityQuestion: '',
    securityAnswer: '',
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const validate = () => {
    const newErrors = {};
    if (!form.emailOrPhone) {
      newErrors.emailOrPhone = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.emailOrPhone)) {
      newErrors.emailOrPhone = 'Enter a valid email address.';
    }
    if (!form.name.trim()) newErrors.name = 'Full name is required.';
    if (!form.password) {
      newErrors.password = 'Password is required.';
    } else if (form.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters.';
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(form.password)) {
      newErrors.password = 'Password must contain at least one uppercase letter, one lowercase letter, and one number.';
    }
    if (!form.securityQuestion) {
      newErrors.securityQuestion = 'Security question is required.';
    }
    if (!form.securityAnswer.trim()) {
      newErrors.securityAnswer = 'Security answer is required.';
    }
    return newErrors;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    // Clear error when user starts typing
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const handleBlur = (e) => {
    setTouched({ ...touched, [e.target.name]: true });
    const validationErrors = validate();
    setErrors({ ...errors, [e.target.name]: validationErrors[e.target.name] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    setTouched({ emailOrPhone: true, name: true, password: true, country: true, securityQuestion: true, securityAnswer: true });
    
    if (Object.keys(validationErrors).length === 0) {
      setIsLoading(true);
      setSuccess('');
      
      try {
        const userData = {
          name: form.name,
          emailOrPhone: form.emailOrPhone,
          password: form.password,
          securityQuestion: form.securityQuestion,
          securityAnswer: form.securityAnswer,
          role: 'resident' // Default role
        };

        // Use the configured authService for signup
        const response = await authService.register(userData);
        
        setSuccess('Account created successfully! Redirecting to login...');
        
        // Redirect to login after a short delay
        setTimeout(() => {
          navigate('/login');
        }, 2000);
      } catch (error) {
        setErrors({ submit: error.message || 'Failed to create account. Please try again.' });
      } finally {
        setIsLoading(false);
      }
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

        {/* Success Message */}
        {success && (
          <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg">
            <p className="text-green-700 text-sm flex items-center">
              <span className="mr-2">✅</span>
              {success}
            </p>
          </div>
        )}

        {/* Submit Error Message */}
        {errors.submit && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-700 text-sm flex items-center">
              <span className="mr-2">⚠️</span>
              {errors.submit}
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-3">
          {/* Email */}
          <div>
            <label htmlFor="emailOrPhone" className="block text-gray-700 mb-1 font-semibold text-xs">Email</label>
            <input
              type="email"
              id="emailOrPhone"
              name="emailOrPhone"
              className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-gray-900 placeholder-gray-500 text-sm ${
                errors.emailOrPhone && touched.emailOrPhone ? 'border-red-500 bg-red-50' : 'border-gray-300 bg-gray-50'
              }`}
              value={form.emailOrPhone}
              onChange={handleChange}
              onBlur={handleBlur}
              autoComplete="off"
              placeholder="Enter your email"
              disabled={isLoading}
            />
            {errors.emailOrPhone && touched.emailOrPhone && (
              <p className="text-red-500 text-xs mt-1 flex items-center">
                <span className="mr-1">⚠️</span>
                {errors.emailOrPhone}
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

          {/* Security Question */}
          <div>
            <label htmlFor="securityQuestion" className="block text-gray-700 mb-1 font-semibold text-xs">Security Question</label>
            <select
              id="securityQuestion"
              name="securityQuestion"
              className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-gray-900 text-sm ${
                errors.securityQuestion && touched.securityQuestion ? 'border-red-500 bg-red-50' : 'border-gray-300 bg-gray-50'
              }`}
              value={form.securityQuestion}
              onChange={handleChange}
              onBlur={handleBlur}
            >
              <option value="">Select a security question</option>
              <option value="What was the name of your first pet?">What was the name of your first pet?</option>
              <option value="In which city were you born?">In which city were you born?</option>
              <option value="What was your mother's maiden name?">What was your mother's maiden name?</option>
              <option value="What was the name of your first school?">What was the name of your first school?</option>
              <option value="What is your favorite color?">What is your favorite color?</option>
              <option value="What was your childhood nickname?">What was your childhood nickname?</option>
              <option value="What is the name of the street you grew up on?">What is the name of the street you grew up on?</option>
              <option value="What is your favorite movie?">What is your favorite movie?</option>
            </select>
            {errors.securityQuestion && touched.securityQuestion && (
              <p className="text-red-500 text-xs mt-1 flex items-center">
                <span className="mr-1">⚠️</span>
                {errors.securityQuestion}
              </p>
            )}
          </div>

          {/* Security Answer */}
          <div>
            <label htmlFor="securityAnswer" className="block text-gray-700 mb-1 font-semibold text-xs">Security Answer</label>
            <input
              type="text"
              id="securityAnswer"
              name="securityAnswer"
              className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-gray-900 placeholder-gray-500 text-sm ${
                errors.securityAnswer && touched.securityAnswer ? 'border-red-500 bg-red-50' : 'border-gray-300 bg-gray-50'
              }`}
              value={form.securityAnswer}
              onChange={handleChange}
              onBlur={handleBlur}
              autoComplete="off"
              placeholder="Enter your answer"
            />
            {errors.securityAnswer && touched.securityAnswer && (
              <p className="text-red-500 text-xs mt-1 flex items-center">
                <span className="mr-1">⚠️</span>
                {errors.securityAnswer}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 rounded-xl font-semibold hover:from-blue-500 hover:to-purple-500 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl mt-4 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            {isLoading ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Creating Account...
              </div>
            ) : (
              'Create account'
            )}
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