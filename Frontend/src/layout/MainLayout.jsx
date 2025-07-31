import { Link } from 'react-router-dom';

const MainLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <nav className="bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-200 px-6 py-4 flex justify-between items-center sticky top-0 z-50">
        {/* Logo or Brand */}
        <h1 className="text-2xl font-bold text-purple-600 tracking-tight">EzyGate</h1>

        {/* Navigation Links + Auth Buttons */}
        <div className="flex items-center gap-6">
          {/* Nav Links */}
          <div className="hidden sm:flex gap-6 text-sm font-medium">
            <Link to="/" className="text-gray-600 hover:text-purple-600 transition cursor-pointer">Home</Link>
            <Link to="/about" className="text-gray-600 hover:text-purple-600 transition cursor-pointer">About</Link>
            <Link to="/contact" className="text-gray-600 hover:text-purple-600 transition cursor-pointer">Contact</Link>
          </div>

          {/* Divider */}
          <div className="h-5 w-px bg-gray-300 hidden sm:block" />

          {/* Login & Signup Buttons */}
          <div className="flex gap-2">
            <Link to="/login">
              <button className="px-4 py-2 text-sm font-medium text-purple-600 border border-purple-500 rounded-full hover:bg-purple-50 transition cursor-pointer">
                Login
              </button>
            </Link>
            <Link to="/signup">
              <button className="px-4 py-2 text-sm font-medium text-white bg-purple-600 rounded-full hover:bg-purple-700 transition shadow-sm cursor-pointer">
                Sign Up
              </button>
            </Link>
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-10">{children}</main>
    </div>
  );
};

export default MainLayout;