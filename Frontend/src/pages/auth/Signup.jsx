import React, { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { signupUser } from "../../features/AuthSlice";

const countries = [
  { code: "US", name: "United States", flag: "🇺🇸" },
  // Add more countries as needed
];

const Signup = () => {
  const { role } = useParams();
  const [form, setForm] = useState({
    email: "",
    name: "",
    password: "",
    country: countries[0].name,
    securityQuestion: "",
    securityAnswer: "",
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { isLoading, isError, errorMessage, user } = useSelector(
    (state) => state.auth
  );

  useEffect(() => {
    if (user) {
      // Redirect to login after a successful signup
      setTimeout(() => {
        navigate("/login");
      }, 2000);
    }
  }, [user, navigate]);

  const validate = () => {
    const newErrors = {};
    if (!form.email) {
      newErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Enter a valid email address.";
    }
    if (!form.name.trim()) newErrors.name = "Full name is required.";
    if (!form.password) {
      newErrors.password = "Password is required.";
    } else if (form.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters.";
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(form.password)) {
      newErrors.password =
        "Password must contain at least one uppercase letter, one lowercase letter, and one number.";
    }
    if (!form.securityQuestion) {
      newErrors.securityQuestion = "Security question is required.";
    }
    if (!form.securityAnswer.trim()) {
      newErrors.securityAnswer = "Security answer is required.";
    }
    return newErrors;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    // Clear error when user starts typing
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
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
    setTouched({
      email: true,
      name: true,
      password: true,
      country: true,
      securityQuestion: true,
      securityAnswer: true,
    });

    if (Object.keys(validationErrors).length === 0) {
      const userData = {
        name: form.name,
        email: form.email,
        password: form.password,
        securityQuestion: form.securityQuestion,
        securityAnswer: form.securityAnswer,
        role: role || "resident", // Use role from params if present
      };
      dispatch(signupUser(userData));
    }
  };

  // Existing imports and countries array remain unchanged

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-100 px-4 sm:py-8 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-16 left-16 w-80 h-80 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-full blur-3xl animate-blob"></div>
      <div className="absolute bottom-24 right-24 w-96 h-96 bg-gradient-to-l from-purple-400/20 to-pink-400/20 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
      <div className="absolute top-16 left-16 w-72 h-72 bg-gradient-to-tr from-blue-500/10 to-indigo-500/10 rounded-full blur-2xl animate-blob opacity-50"></div>
      <div className="absolute bottom-16 right-16 w-72 h-72 bg-gradient-to-tl from-purple-500/10 to-pink-500/10 rounded-full blur-2xl animate-blob animation-delay-4000 opacity-50"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 w-72 h-72 bg-gradient-to-br from-indigo-400/10 to-transparent rounded-full blur-2xl animate-pulse"></div>

      {/* Form container */}
      <div className="relative z-10 w-full max-w-md mx-auto bg-white/95 backdrop-blur-sm rounded-3xl shadow-xl border border-gray-100 overflow-hidden flex flex-col h-full sm:max-h-[95vh]">
        {/* Gradient header */}
        <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 p-0.5">
          <div className="bg-white p-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-indigo-600">
                Create Account
              </h2>
            </div>
          </div>
        </div>

        {/* Form content */}
        <div className="flex-grow overflow-y-auto">
          <div className="p-6">
            {/* Status messages */}
            <div className="mb-6 space-y-3">
              {user && (
                <div className="p-3 bg-green-50 border-l-4 border-green-500 rounded-lg shadow-inner animate-fade-in">
                  <div className="flex items-center text-green-700">
                    <svg
                      className="w-5 h-5 mr-2"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Account created successfully! Redirecting to login...
                  </div>
                </div>
              )}

              {isError && (
                <div className="p-3 bg-red-50 border-l-4 border-red-500 rounded-lg shadow-inner animate-fade-in">
                  <div className="flex items-center text-red-700">
                    <svg
                      className="w-5 h-5 mr-2"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {errorMessage}
                  </div>
                </div>
              )}
            </div>

            <form
              id="signup-form"
              onSubmit={handleSubmit}
              noValidate
              className="space-y-4"
            >
              {/* Role display */}
              {role && (
                <div className="bg-blue-50 p-3 rounded-lg border border-blue-100 flex items-center">
                  <div className="w-2 h-2 rounded-full bg-blue-500 mr-2"></div>
                  <span className="text-sm font-medium text-blue-700">
                    Account Type: {role}
                  </span>
                </div>
              )}

              {/* Email & Name fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Email */}
                <div className="space-y-2">
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-gray-700 flex items-center"
                  >
                    <svg
                      className="w-4 h-4 mr-1 text-gray-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M5 3a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2V5a2 2 0 00-2-2H5zm9.707 8.707a1 1 0 00-1.414-1.414L9 14.586l-1.293-1.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className={`w-full px-4 py-2 rounded-lg ${
                      errors.email && touched.email
                        ? "border-red-300 focus:border-red-500 focus:ring-red-500"
                        : "border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
                    } bg-gray-50 border transition-all duration-200 focus:outline-none focus:ring-1`}
                    value={form.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    disabled={isLoading}
                  />
                  {errors.email && touched.email && (
                    <p className="text-red-500 text-xs font-medium flex items-center">
                      <svg
                        className="w-3 h-3 mr-1"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Name */}
                <div className="space-y-2">
                  <label
                    htmlFor="name"
                    className="block text-sm font-semibold text-gray-700 flex items-center"
                  >
                    <svg
                      className="w-4 h-4 mr-1 text-gray-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className={`w-full px-4 py-2 rounded-lg ${
                      errors.name && touched.name
                        ? "border-red-300 focus:border-red-500 focus:ring-red-500"
                        : "border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
                    } bg-gray-50 border transition-all duration-200 focus:outline-none focus:ring-1`}
                    value={form.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                  {errors.name && touched.name && (
                    <p className="text-red-500 text-xs font-medium flex items-center">
                      <svg
                        className="w-3 h-3 mr-1"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {errors.name}
                    </p>
                  )}
                </div>
              </div>

              {/* Password & Country fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Password */}
                <div className="space-y-2">
                  <label
                    htmlFor="password"
                    className="block text-sm font-semibold text-gray-700 flex items-center"
                  >
                    <svg
                      className="w-4 h-4 mr-1 text-gray-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Password
                  </label>
                  <input
                    type="password"
                    id="password"
                    name="password"
                    className={`w-full px-4 py-2 rounded-lg ${
                      errors.password && touched.password
                        ? "border-red-300 focus:border-red-500 focus:ring-red-500"
                        : "border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
                    } bg-gray-50 border transition-all duration-200 focus:outline-none focus:ring-1`}
                    value={form.password}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="••••••"
                  />
                  {errors.password && touched.password && (
                    <p className="text-red-500 text-xs font-medium flex items-center">
                      <svg
                        className="w-3 h-3 mr-1"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {errors.password}
                    </p>
                  )}
                </div>

                {/* Country */}
                <div className="space-y-2">
                  <label
                    htmlFor="country"
                    className="block text-sm font-semibold text-gray-700 flex items-center"
                  >
                    <svg
                      className="w-4 h-4 mr-1 text-gray-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Country
                  </label>
                  <div className="relative">
                    <select
                      id="country"
                      name="country"
                      className="w-full pl-10 pr-4 py-2 rounded-lg border-gray-300 border bg-gray-50 focus:border-indigo-500 focus:ring-indigo-500 focus:outline-none transition-all duration-200"
                      value={form.country}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    >
                      {countries.map((country) => (
                        <option key={country.code} value={country.name}>
                          {country.flag} {country.name}
                        </option>
                      ))}
                    </select>
                    <span className="absolute left-3 top-2.5 text-base pointer-events-none">
                      {countries.find((c) => c.name === form.country)?.flag}
                    </span>
                  </div>
                </div>
              </div>

              {/* Security fields */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <label
                    htmlFor="securityQuestion"
                    className="block text-sm font-semibold text-gray-700 flex items-center"
                  >
                    <svg
                      className="w-4 h-4 mr-1 text-gray-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Security Question
                  </label>
                  <select
                    id="securityQuestion"
                    name="securityQuestion"
                    className={`w-full px-4 py-2 rounded-lg ${
                      errors.securityQuestion && touched.securityQuestion
                        ? "border-red-300 focus:border-red-500 focus:ring-red-500"
                        : "border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
                    } bg-gray-50 border transition-all duration-200 focus:outline-none focus:ring-1`}
                    value={form.securityQuestion}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  >
                    <option value="">Select a question</option>
                    <option value="What was the name of your first pet?">
                      What was the name of your first pet?
                    </option>
                    {/* Other security questions remain the same */}
                  </select>
                  {errors.securityQuestion && touched.securityQuestion && (
                    <p className="text-red-500 text-xs font-medium flex items-center">
                      <svg
                        className="w-3 h-3 mr-1"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {errors.securityQuestion}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="securityAnswer"
                    className="block text-sm font-semibold text-gray-700 flex items-center"
                  >
                    <svg
                      className="w-4 h-4 mr-1 text-gray-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z"
                        clipRule="evenodd"
                      />
                      <path d="M7.999 3.342a7.503 7.503 0 00-7.376 6.016l-1.124 6.276a.75.75 0 00.622.877 29.955 29.955 0 008.63.755c2.426-.295 4.797-.997 7.13-2.064a15.303 15.303 0 013.526-1.46.75.75 0 00.561-.802l-1.126-6.274A7.5 7.5 0 018 3.342z" />
                    </svg>
                    Security Answer
                  </label>
                  <input
                    type="text"
                    id="securityAnswer"
                    name="securityAnswer"
                    className={`w-full px-4 py-2 rounded-lg ${
                      errors.securityAnswer && touched.securityAnswer
                        ? "border-red-300 focus:border-red-500 focus:ring-red-500"
                        : "border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
                    } bg-gray-50 border transition-all duration-200 focus:outline-none focus:ring-1`}
                    value={form.securityAnswer}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                  {errors.securityAnswer && touched.securityAnswer && (
                    <p className="text-red-500 text-xs font-medium flex items-center">
                      <svg
                        className="w-3 h-3 mr-1"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {errors.securityAnswer}
                    </p>
                  )}
                </div>
              </div>
            </form>
          </div>
        </div>
        <div className="p-6 border-t border-gray-200 bg-white">
          {/* Submit button */}
          <button
            type="submit"
            form="signup-form"
            disabled={isLoading}
            className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 rounded-xl text-white font-medium text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none disabled:hover:shadow"
          >
            {isLoading ? (
              <div className="flex items-center justify-center">
                <svg
                  className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Creating account...
              </div>
            ) : (
              "Create account"
            )}
          </button>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500 font-medium">
                Or continue with
              </span>
            </div>
          </div>

          {/* Social sign in */}
          <button
            type="button"
            className="w-full flex items-center justify-center gap-2 py-3 border border-gray-300 bg-white hover:bg-gray-50 rounded-xl shadow-sm text-gray-700 font-medium transition-all duration-200 hover:shadow focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M21.8055 10.0415H21V10H12V14H17.6515C16.827 16.3285 14.6115 18 12 18C8.6865 18 6 15.3135 6 12C6 8.6865 8.6865 6 12 6C13.599 6 15.068 6.6335 16.134 7.6995L19.1705 4.663C17.2095 2.702 14.6015 1.5 12 1.5C6.4695 1.5 2.001 6.055 2.0925 11.526C2.184 16.9985 6.601 21.5 12 21.5C17.5775 21.5 21.8695 17.4175 21.9945 12.0315C21.999 11.7075 21.9535 11.389 21.8635 11.0855C21.9665 10.7205 22.0115 10.3535 22 10L21.8055 10.0415Z"
                fill="#4285F4"
              />
              <path
                d="M12 21.5C17.5775 21.5 21.8695 17.4175 21.9945 12.0315C21.999 11.7075 21.9535 11.389 21.8635 11.0855H12V14V14L17.6515 14C16.827 16.3285 14.6115 18 12 18C8.6865 18 6 15.3135 6 12C6 8.6865 8.6865 6 12 6C13.599 6 15.068 6.6335 16.134 7.6995L19.1705 4.663C17.2095 2.702 14.6015 1.5 12 1.5C6.4695 1.5 2.001 6.055 2.0925 11.526C2.184 16.9985 6.601 21.5 12 21.5Z"
                fill="#34A853"
              />
              <path
                d="M6 12C6 10.7065 6.371 9.5255 6.986 8.4495L3.4065 5.676C1.8495 7.467 1 9.639 1 12C1 14.361 1.8495 16.5325 3.4065 18.3235L6.986 15.5505C6.371 14.4745 6 13.2935 6 12V12Z"
                fill="#FBBC05"
              />
              <path
                d="M6.986 8.4495C7.4095 6.9975 8.4295 6.001 9.7115 5.4775L6.625 2.821C4.903 4.497 4 6.729 4 9.218C4 10.3915 4.316 11.5095 4.878 12.5L6.986 10.94V8.4495Z"
                fill="#EA4335"
              />
            </svg>
            <span>Continue with Google</span>
          </button>

          {/* Login link */}
          <div className="text-center mt-6">
            <Link
              to="/login"
              className="text-indigo-600 font-medium hover:text-indigo-800 hover:underline transition-colors text-sm"
            >
              Already have an account? Sign in
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
