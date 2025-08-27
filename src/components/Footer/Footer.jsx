import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="w-full bg-white border-t px-6 py-4 mb-10">
      <div className="container mx-auto flex flex-col md:flex-row md:justify-between gap-10">
        {/* Brand & Description */}
        <div className="md:col-span-2 w-[350px] h-[125px]">
          <h2 className="text-2xl font-bold text-gray-800">
            Healthy<span className="text-blue-500">Carely</span>
          </h2>
          <p className="text-gray-600 mt-4 text-sm">
            This free App provides a solution to your health needs by offering
            you a one-stop access to complete information about various medical
            checkups. This App carries simple tips and advice to help you
            maintain a healthy lifestyle.
          </p>
        </div>

        {/* Overview */}
        <div className="flex flex-col sm:flex-row gap-10 md:gap-16">
          {/* Overview */}
          <div>
            <h3 className="font-semibold text-lg text-gray-900 mb-3">
              Overview
            </h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <Link to="#">Checking Health</Link>
              </li>
              <li>
                <Link to="#">Find Doctor</Link>
              </li>
              <li>
                <Link to="#">Make a Schedule</Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-lg text-gray-900 mb-3">
              Company
            </h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/about">About</Link>
              </li>
              <li>
                <Link to="/departments">Departments</Link>
              </li>
            </ul>
          </div>

          {/* Explore */}
          <div>
            <h3 className="font-semibold text-lg text-gray-900 mb-3">
              Explore
            </h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <Link to="#">Terms & Conds</Link>
              </li>
              <li>
                <Link to="#">Privacy Policy</Link>
              </li>
              <li>
                <Link to="#">Cookies</Link>
              </li>
            </ul>
          </div>
          {/* Social Media */}
          <div>
            <h3 className="font-semibold text-lg text-gray-900 mb-3">
              Social Media
            </h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <Link to="#"><FaFacebookF size={18} /></Link>
              </li>
              <li>
                <Link to="#"><FaInstagram size={18} /></Link>
              </li>
              <li>
                <Link to="#"><FaTwitter size={18} /></Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
