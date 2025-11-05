import React from "react";
import { Link } from "react-router-dom";

const HomePageNavbar = () => {
  return (
    <nav className="bg-[#072524] border-b border-green-800 backdrop-blur-sm px-6 lg:px-8 py-4 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center">
          {/* Icon similar to Topanga's */}
          <div className="w-6 h-6 mr-3 flex items-center justify-center">
            <img
              src="/EzyGate_Logo.png"
              alt="EzyGate"
              className="w-5 h-5 text-[#e2f89c]"
            />
          </div>
          <h1 className="text-xl font-bold text-neutral-100 tracking-tight">
            EzyGate
          </h1>
        </div>

        {/* Center Navigation Links with Dropdowns */}
        <div className="hidden md:flex items-center space-x-8">
          <div className="relative group">
            <button className="text-neutral-400 hover:text-neutral-100 text-sm font-medium transition-colors flex items-center">
              Solutions
              <svg
                className="w-4 h-4 ml-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
          </div>

          <div className="relative group">
            <button className="text-neutral-400 hover:text-neutral-100 text-sm font-medium transition-colors flex items-center">
              Who we serve
              <svg
                className="w-4 h-4 ml-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
          </div>

          <div className="relative group">
            <button className="text-neutral-400 hover:text-neutral-100 text-sm font-medium transition-colors flex items-center">
              Resources
              <svg
                className="w-4 h-4 ml-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
          </div>

          <a
            href="/customers"
            className="text-neutral-400 hover:text-neutral-100 text-sm font-medium transition-colors"
          >
            Customers
          </a>

          <div className="relative group">
            <button className="text-neutral-400 hover:text-neutral-100 text-sm font-medium transition-colors flex items-center">
              Company
              <svg
                className="w-4 h-4 ml-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
          </div>

          <div className="relative group">
            <button className="text-neutral-400 hover:text-neutral-100 text-sm font-medium transition-colors flex items-center">
              Pricing
              <svg
                className="w-4 h-4 ml-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Right Side - LOGIN and BOOK A DEMO */}
        <div className="flex items-center space-x-4">
          <Link to="/login">
            <button
              className="hidden md:inline-flex text-neutral-100 hover:text-[#e2f89c] text-sm font-medium transition-colors tracking-wide"
              type="button"
            >
              LOGIN
            </button>
          </Link>

          <Link to="/role">
            <button
              className="inline-flex items-center px-6 py-2 text-sm font-medium  bg-[#e2f99d] hover:bg-[#d4f08a] text-black rounded-full transition-colors tracking-wide shadow-lg hover:shadow-xl"
              type="button"
            >
              SIGN UP
            </button>
          </Link>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2 text-neutral-400 hover:text-neutral-100">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default HomePageNavbar;
