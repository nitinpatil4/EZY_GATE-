import React from 'react';

const Navbar = () => {
  return (
         <nav className="bg-[#072524] border-b border-green-800 backdrop-blur-sm px-6 lg:px-8 py-4 sticky top-0 z-50">
       <div className="max-w-7xl mx-auto flex justify-between items-center">
         {/* Logo */}
         <div className="flex items-center">
           <h1 className="text-xl font-bold text-neutral-100 tracking-tight">EzyGate</h1>
         </div>

         {/* Center Navigation Links */}
         <div className="hidden md:flex items-center space-x-8">
           <a href="/features" className="text-neutral-400 hover:text-neutral-100 text-sm font-medium transition-colors">
             Features
           </a>
           <a href="/pricing" className="text-neutral-400 hover:text-neutral-100 text-sm font-medium transition-colors">
             Pricing
           </a>
           <a href="/about" className="text-neutral-400 hover:text-neutral-100 text-sm font-medium transition-colors">
             About
           </a>
           <a href="/contact" className="text-neutral-400 hover:text-neutral-100 text-sm font-medium transition-colors">
             Contact
           </a>
         </div>

         {/* Right Side - CTA Button */}
         <div className="flex items-center space-x-4">
           <a href="/login" className="hidden md:inline-flex text-neutral-400 hover:text-neutral-100 text-sm font-medium transition-colors">
             Sign In
           </a>
           <a 
             href="/signup" 
             className="inline-flex items-center px-4 py-2 text-sm font-medium text-black bg-[#e2f89c] hover:bg-[#d4f08a] rounded-lg transition-colors"
           >
             Get Started
           </a>
           
           {/* Mobile Menu Button */}
           <button className="md:hidden p-2 text-neutral-400 hover:text-neutral-100">
             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
             </svg>
           </button>
         </div>
       </div>
     </nav>
  );
};

export default Navbar;