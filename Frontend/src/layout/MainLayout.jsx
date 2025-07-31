import { Link } from 'react-router-dom';

const MainLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <nav className="bg-gray-900/90 backdrop-blur-md shadow-md px-6 py-4 flex justify-between items-center sticky top-0 z-50">
        {/* Logo or Brand */}
        <h1 className="text-2xl font-bold text-purple-400 tracking-tight">EzyGate</h1>

        {/* Navigation Links + Auth Buttons */}
        <div className="flex items-center gap-6">
          {/* Nav Links */}
          <div className="hidden sm:flex gap-6 text-sm font-medium">
            <Link to="/" className="text-gray-300 hover:text-purple-400 transition">Home</Link>
            <Link to="/about" className="text-gray-300 hover:text-purple-400 transition">About</Link>
            <Link to="/contact" className="text-gray-300 hover:text-purple-400 transition">Contact</Link>
          </div>

          {/* Divider */}
          <div className="h-5 w-px bg-gray-600 hidden sm:block" />

          {/* Login & Signup Buttons */}
          <div className="flex gap-2">
            <Link to="/login">
              <button className="px-4 py-2 text-sm font-medium text-purple-400 border border-purple-500 rounded-full hover:bg-purple-900 transition">
                Login
              </button>
            </Link>
            <Link to="/signup">
              <button className="px-4 py-2 text-sm font-medium text-white bg-purple-600 rounded-full hover:bg-purple-700 transition">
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