import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import { loginUser } from "../../features/AuthSlice";
import { useDispatch, useSelector } from "react-redux";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Get auth state from Redux
  const societyId = useSelector((state) => state.auth.societyId);
  const role = useSelector((state) => state.auth.role);

  const validate = () => {
    const newErrors = {};
    if (!form.email) {
      newErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Enter a valid email address.";
    }
    if (!form.password) {
      newErrors.password = "Password is required.";
    }
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prevForm) => ({ ...prevForm, [name]: value }));

    // Clear specific field error when user starts typing
    if (errors[name]) {
      setErrors((prevErrors) => ({ ...prevErrors, [name]: "" }));
    }

    // Clear general error when user interacts with form
    if (errors.message) {
      setErrors((prevErrors) => ({ ...prevErrors, message: "" }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prevTouched) => ({ ...prevTouched, [name]: true }));

    const validationErrors = validate();
    if (validationErrors[name]) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        [name]: validationErrors[name],
      }));
    }
  };

  const navigateBasedOnRole = (userRole, userSocietyId) => {
    if (userSocietyId) {
      // User has a society, go to dashboard
      const dashboardRoutes = {
        society_admin: "/sa-dashboard",
        guard: "/g-dashboard",
        resident: "/r-dashboard",
      };
      navigate(dashboardRoutes[userRole] || "/");
    } else {
      // User doesn't have a society, go to setup/join pages
      const setupRoutes = {
        society_admin: "/sa-societycreationform",
        guard: "/g-associatesociety",
        resident: "/r-joinsociety",
      };
      navigate(setupRoutes[userRole] || "/");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);
    setTouched({ email: true, password: true });

    if (Object.keys(validationErrors).length > 0) return;

    setIsLoading(true);
    // Clear any previous errors
    setErrors({});

    try {
      const result = await dispatch(loginUser(form)).unwrap();

      if (result) {
        // Use the returned user data or current Redux state
        const userRole = result.role || role;
        const userSocietyId = result.societyId || societyId;

        navigateBasedOnRole(userRole, userSocietyId);
      } else {
        setErrors({ message: "Login failed. Please check your credentials." });
      }
    } catch (err) {
      console.error("Login error:", err);
      setErrors({
        message:
          err.message ||
          "Login failed. Please check your credentials and try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex">
      {/* Left side - Form */}
      <div className="flex-1 flex items-center justify-center px-8 py-12">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="text-center mb-12">
            <div className="absolute top-4 left-4">
              <img
                src="/EzyGate_Logo.png"
                alt="Ezy Gate Logo"
                className="h-10 w-auto rounded-lg"
              />
            </div>
            <div className="flex flex-col items-center">
              <h1 className="text-4xl font-bold text-gray-900 mb-2">
                Welcome back
              </h1>
            </div>
          </div>

          {/* Error Message */}
          {errors.message && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-center gap-2 text-red-800">
                <svg
                  className="w-4 h-4 flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                  />
                </svg>
                <span className="text-sm font-medium">{errors.message}</span>
              </div>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6 mb-6">
            {/* Email Input */}
            <div>
              <input
                type="email"
                id="email"
                name="email"
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-200 text-gray-900 placeholder-gray-400 ${
                  errors.email && touched.email
                    ? "border-red-500 bg-red-50"
                    : "border-gray-300"
                }`}
                value={form.email}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Enter email or username"
                disabled={isLoading}
                autoComplete="email"
              />
              {errors.email && touched.email && (
                <p className="text-red-500 text-sm mt-2">{errors.email}</p>
              )}
            </div>

            {/* Password Input */}
            <div>
              <input
                type="password"
                id="password"
                name="password"
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-200 text-gray-900 placeholder-gray-400 ${
                  errors.password && touched.password
                    ? "border-red-500 bg-red-50"
                    : "border-gray-300"
                }`}
                value={form.password}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Password"
                disabled={isLoading}
                autoComplete="current-password"
              />
              {errors.password && touched.password && (
                <p className="text-red-500 text-sm mt-2">{errors.password}</p>
              )}
            </div>

            {/* Continue Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gray-900 text-white py-3 rounded-full font-medium hover:bg-gray-800 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Signing In...
                </div>
              ) : (
                "Continue"
              )}
            </button>
          </form>

          {/* Terms and Privacy */}
          <p className="text-center text-sm text-gray-500 mb-8">
            By continuing, you agree to our{" "}
            <a href="#" className="text-gray-700 hover:underline">
              Terms
            </a>{" "}
            and{" "}
            <a href="#" className="text-gray-700 hover:underline">
              Privacy Policy
            </a>
            .
          </p>

          {/* Sign Up Link */}
          <p className="text-center text-sm text-gray-500">
            Don't have an account?{" "}
            <Link to="/role" className="text-black font-medium hover:underline">
              Sign Up
            </Link>
          </p>
        </div>
      </div>

      {/* Right side - Decorative Image */}
      <div className="hidden md:block w-2/5">
        <img
          src="/RightSignup.png"
          alt="Login illustration"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
};

export default Login;
