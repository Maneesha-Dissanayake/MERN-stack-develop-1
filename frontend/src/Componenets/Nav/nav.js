import React from 'react';
import { Link } from 'react-router-dom';
import { useNavigate } from "react-router-dom";

function Nav() {
  const navigate = useNavigate();

const logout = () => {
  localStorage.removeItem("loggedUser");
  navigate("/login");
};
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
            Add User
          </Link>
          <Link to="/userdetails" className="hover:text-indigo-400 transition">
            User Details
          </Link>
          <Link to ="/contact" className="hover:text-indigo-400 transition">
            Contact
          </Link>
          <Link to ="/sendpdf" className="hover:text-indigo-400 transition">
            Send PDF
          </Link>
        </div>

        {/* CTA Button */}
        <div className="hidden md:block space-x-4">
          <Link to="/login" className="bg-indigo-600 hover:bg-indigo-500 px-4 py-2 rounded-lg font-semibold transition">
            Get Started
          </Link>
          <Link to="/regi" className="bg-red-600 hover:bg-red-500 px-4 py-2 rounded-lg font-semibold transition">
            Register
          </Link>
          <button onClick={logout} className="bg-gray-600 hover:bg-gray-500 px-4 py-2 rounded-lg font-semibold transition">
            Logout
          </button>
        </div>

      </div>
    </nav>
  );
}

export default Nav;
