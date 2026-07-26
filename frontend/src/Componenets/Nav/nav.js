import React from 'react';
import { Link } from 'react-router-dom';

function nav() {
  return (
    <nav className="bg-slate-900 text-white px-6 py-4 shadow-md w-full">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        
        {/* Logo */}
        <Link to="/mainhome" className="text-xl font-bold tracking-wide hover:text-indigo-400 transition">
          MyBrand
        </Link>

        {/* Links */}
        <div className="hidden md:flex space-x-8 font-medium">
          <Link to="/mainhome" className="hover:text-indigo-400 transition">
            Home
          </Link>
          <Link to="/AddUser" className="hover:text-indigo-400 transition">
            add user
          </Link>
          <Link to="/userdetails" className="hover:text-indigo-400 transition">
            user details
          </Link>
        </div>

        {/* CTA Button */}
        <div className="hidden md:block">
          <Link to="/get-started" className="bg-indigo-600 hover:bg-indigo-500 px-4 py-2 rounded-lg font-semibold transition">
            Get Started
          </Link>
        </div>

      </div>
    </nav>
  );
}

export default nav;
