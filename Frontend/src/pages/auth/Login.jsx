import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../../features/AuthSlice";

const Login = () => {
  const [form, setForm] = useState({ emailOrPhone: "", password: "" });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isLoading, isError, errorMessage, user } = useSelector(
    (state) => state.auth
  );

  useEffect(() => {
    if (user?.societyId) {
      console.log("Society ID:", user.societyId);
    }
  }, [user]);

  const validate = () => {
    const newErrors = {};
    if (!form.emailOrPhone) {
      newErrors.emailOrPhone = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.emailOrPhone)) {
      newErrors.emailOrPhone = "Enter a valid email address.";
    }
    if (!form.password) {
      newErrors.password = "Password is required.";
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

  useEffect(() => {
    if (user) {
      if (user.role == "resident") {
        navigate("/r-dashboard");
      }
      if (user.role == "guard") {
        navigate("/g-dashboard");
      }
      if (user.role == "society_admin") {
        console.log(user.societyId);

        if (user.societyId) {
          navigate("/sa-dashboard");
        } else {
          navigate("/sa-societycreationform");
        }
      }
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    setTouched({ emailOrPhone: true, password: true });

    if (Object.keys(validationErrors).length === 0) {
      dispatch(
        loginUser({ emailOrPhone: form.emailOrPhone, password: form.password })
      );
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
            Sign in to your account
          </h2>
          <p className="text-sm text-gray-600">
            Welcome back! Please enter your credentials to continue.
          </p>
        </div>

        {/* Success Message */}
        {user && !isError && (
          <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg">
            <p className="text-green-700 text-sm flex items-center">
              <span className="mr-2">✅</span>
              Login successful! Redirecting...
            </p>
          </div>
        )}

        {/* Submit Error Message */}
        {isError && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-700 text-sm flex items-center">
              <span className="mr-2">⚠️</span>
              {errorMessage}
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-3">
          {/* Email */}
          <div>
            <label
              htmlFor="emailOrPhone"
              className="block text-gray-700 mb-1 font-semibold text-xs"
            >
              Email Address
            </label>
            <input
              type="email"
              id="emailOrPhone"
              name="emailOrPhone"
              className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-gray-900 placeholder-gray-500 text-sm ${
                errors.emailOrPhone && touched.emailOrPhone
                  ? "border-red-500 bg-red-50"
                  : "border-gray-300 bg-gray-50"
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

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="block text-gray-700 mb-1 font-semibold text-xs"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-gray-900 placeholder-gray-500 text-sm ${
                errors.password && touched.password
                  ? "border-red-500 bg-red-50"
                  : "border-gray-300 bg-gray-50"
              }`}
              value={form.password}
              onChange={handleChange}
              onBlur={handleBlur}
              autoComplete="off"
              placeholder="Enter your password"
              disabled={isLoading}
            />
            {errors.password && touched.password && (
              <p className="text-red-500 text-xs mt-1 flex items-center">
                <span className="mr-1">⚠️</span>
                {errors.password}
              </p>
            )}
          </div>

          <div className="flex justify-end">
            <Link
              to="/forgot-password"
              className="text-xs text-blue-600 hover:underline"
            >
              Forgot password?
            </Link>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 rounded-xl font-semibold hover:from-blue-500 hover:to-purple-500 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl mt-4 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            {isLoading ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Signing In...
              </div>
            ) : (
              "Sign In"
            )}
          </button>

          {/* Divider */}
          <div className="flex items-center my-3">
            <div className="flex-grow h-px bg-gray-200" />
            <span className="mx-3 text-gray-400 text-xs">OR</span>
            <div className="flex-grow h-px bg-gray-200" />
          </div>

          {/* Google Sign In */}
          <button
            type="button"
            className="w-full flex items-center justify-center border border-gray-300 bg-white py-2 rounded-xl font-semibold hover:bg-gray-50 transition-all duration-300 shadow-sm"
          >
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg"
              alt="Google logo"
              className="h-4 w-4 mr-2"
            />
            Sign in with Google
          </button>
        </form>

        <div className="text-center mt-4 text-xs text-gray-600">
          Don't have an account?{" "}
          <Link to="/signup">
            <span className="text-blue-600 font-semibold hover:underline">
              Sign up
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
