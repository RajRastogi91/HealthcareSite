import React from "react";
import { Link } from "react-router-dom";
import SignupIllustration from "../assets/LoginIllustration.png";
import Facebook from "../assets/Facebook.png";
import Google from "../assets/Google.png";
import Apple from "../assets/Apple.png";

export default function SignUp() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-blue-300 p-4">
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
        {/* Left Section */}
        <div className="hidden md:flex flex-col justify-center items-center bg-blue-600 text-white p-8">
          <img
            src={SignupIllustration}
            alt="Signup illustration"
            className="w-3/4 h-auto mb-6"
          />
          <h2 className="text-2xl font-bold">Join HealthCarely</h2>
          <p className="mt-4 text-sm text-blue-100 text-center">
            Create your account today and discover the power of personalized
            health insights and seamless tracking with HealthCarely.
          </p>
        </div>

        {/* Right Section */}
        <div className="p-8 md:p-12 flex flex-col justify-center">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800">
            Create your account
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-blue-600 font-medium hover:underline"
            >
              Log in
            </Link>
          </p>

          <form className="mt-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Enter your full name"
                className="mt-1 block w-full rounded-lg border border-gray-300 p-3 text-sm focus:border-blue-500 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700">
                Email address
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                className="mt-1 block w-full rounded-lg border border-gray-300 p-3 text-sm focus:border-blue-500 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700">
                Password
              </label>
              <input
                type="password"
                placeholder="Create a password"
                className="mt-1 block w-full rounded-lg border border-gray-300 p-3 text-sm focus:border-blue-500 focus:ring-blue-500"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white rounded-lg py-3 font-medium hover:bg-blue-700 transition"
            >
              Sign up
            </button>
          </form>

          {/* Social Signup */}
          <div className="mt-6">
            <p className="text-sm text-center text-slate-500">
              or sign up with
            </p>
            <div className="mt-4 flex gap-3 justify-center">
              <button
                aria-label="Sign up with Facebook"
                className="w-12 h-12 rounded-lg border border-gray-200 flex items-center justify-center shadow-sm"
              >
                <img
                  src={Facebook}
                  alt="Facebook"
                  className="w-6 h-6"
                />
              </button>
              <button
                aria-label="Sign up with Google"
                className="w-12 h-12 rounded-lg border border-gray-200 flex items-center justify-center shadow-sm"
              >
                <img src={Google} alt="Google" className="w-6 h-6" />
              </button>
              <button
                aria-label="Sign up with Apple"
                className="w-12 h-12 rounded-lg border border-gray-200 flex items-center justify-center shadow-sm"
              >
                <img src={Apple} alt="Apple" className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
