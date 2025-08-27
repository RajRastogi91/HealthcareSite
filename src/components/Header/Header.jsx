import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full bg-white shadow-md px-6 py-4 top-0 left-0 z-50">
      <div className="container mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="text-2xl font-semibold text-gray-800">
          <Link
            to="/"
            className="flex items-center hover:opacity-80 transition"
          >
            <span className="text-black">Healthy</span>
            <span className="text-blue-500">Carely</span>
          </Link>
        </div>

        {/* Desktop Navbar */}
        <nav className="hidden md:flex gap-6 text-gray-700 font-medium">
          <Link to="/" className="hover:text-blue-500 transition">
            Home
          </Link>
          <Link to="/about" className="hover:text-blue-500 transition">
            About
          </Link>
          <Link to="/doctor" className="hover:text-blue-500 transition">
            Doctors
          </Link>
          <Link to="/departments" className="hover:text-blue-500 transition">
            Departments
          </Link>
          <Link to="/contact" className="hover:text-blue-500 transition">
            Contact
          </Link>
        </nav>

        {/* Desktop Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <Link to="/login" className="text-gray-700 hover:text-blue-500">
            Sign In
          </Link>
          <Link
            to="/signup"
            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
          >
            Sign Up
          </Link>
        </div>

        {/* Hamburger Button (Mobile) */}
        <button
          className="md:hidden text-gray-700"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-lg mt-2">
          <nav className="flex flex-col items-center gap-4 py-4 text-gray-700 font-medium">
            <Link
              to="/"
              onClick={() => setIsOpen(false)}
              className="hover:text-blue-500"
            >
              Home
            </Link>
            <Link
              to="/about"
              onClick={() => setIsOpen(false)}
              className="hover:text-blue-500"
            >
              About
            </Link>
            <Link
              to="/doctor"
              onClick={() => setIsOpen(false)}
              className="hover:text-blue-500"
            >
              Doctors
            </Link>
            <Link
              to="/departments"
              onClick={() => setIsOpen(false)}
              className="hover:text-blue-500"
            >
              Departments
            </Link>
            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="hover:text-blue-500"
            >
              Contact
            </Link>

            {/* Mobile Buttons */}
            <div className="flex flex-col items-center gap-3 mt-4">
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="text-gray-700 hover:text-blue-500"
              >
                Sign In
              </Link>
              <Link
                to="/signup"
                onClick={() => setIsOpen(false)}
                className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
              >
                Sign Up
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
