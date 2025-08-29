import React, { useState } from "react";
import LoginIllustration from "../assets/LoginIllustration.png";
import Facebook from "../assets/Facebook.png";
import Google from "../assets/Google.png";
import Apple from "../assets/Apple.png";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    console.log("Login submitted", { email, password });
    alert("Login submitted: " + email);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-200 via-blue-400 to-blue-600 flex items-center justify-center p-6">
      <div className="w-full max-w-6xl relative">
        {/* Main card */}
        <div className="bg-blue-600 rounded-2xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
          {/* --- LEFT HERO --- */}
          <div className="p-8 md:p-16 text-white relative flex flex-col">
            <div className="text-white font-semibold text-lg">HealthCarely</div>

            <div className="flex-1 flex flex-col items-center md:items-start justify-center">
              <div className="w-full max-w-md flex items-center justify-center">
                {/* Use external SVG image here */}
                <img
                  src={LoginIllustration}
                  alt="Health illustration"
                  className="w-full h-auto object-contain"
                />
              </div>

              <p className="mt-8 text-center md:text-left text-indigo-100 max-w-md">
                Discover the power of personalized health insights and seamless
                tracking with HealthCarely.
              </p>
            </div>
          </div>

          {/* --- RIGHT FORM --- */}
          <div className="p-8 md:p-12 bg-white flex items-center justify-center">
            <div className="w-full max-w-md">
              <h2 className="text-3xl font-bold text-blue-600 text-center mb-6">
                Log in
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                <label className="block">
                  <span className="sr-only">Email address</span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email address"
                    className="block w-full rounded-md border border-gray-300 px-4 py-3 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </label>

                <label className="block">
                  <span className="sr-only">Password</span>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Password"
                    className="block w-full rounded-md border border-gray-300 px-4 py-3 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </label>

                <button
                  type="submit"
                  className="w-full bg-blue-400 hover:bg-blue-500 text-white font-medium py-3 rounded-lg shadow"
                >
                  Log in
                </button>

                <div className="text-right">
                  <a href="#" className="text-sm text-blue-500 hover:underline">
                    Forgotten password
                  </a>
                </div>
              </form>

              <div className="mt-6 text-center text-gray-400">
                or log in with
              </div>

              <div className="mt-4 flex gap-3 justify-center">
                {/* Social login buttons (visual only with PNG icons) */}
                <button
                  aria-label="Login with Facebook"
                  className="w-12 h-12 rounded-lg border border-gray-200 flex items-center justify-center shadow-sm"
                >
                  <img
                    src={Facebook}
                    alt="Facebook"
                    className="w-6 h-6 object-contain"
                  />
                </button>

                <button
                  aria-label="Login with Google"
                  className="w-12 h-12 rounded-lg border border-gray-200 flex items-center justify-center shadow-sm"
                >
                  <img
                    src={Google}
                    alt="Google"
                    className="w-6 h-6 object-contain"
                  />
                </button>

                <button
                  aria-label="Login with Apple"
                  className="w-12 h-12 rounded-lg border border-gray-200 flex items-center justify-center shadow-sm"
                >
                  <img
                    src={Apple}
                    alt="Apple"
                    className="w-6 h-6 object-contain"
                  />
                </button>
              </div>

              <div className="mt-6 text-center text-sm text-blue-400">
                Need an account?{" "}
                <a
                  href="#"
                  className="font-medium text-blue-600 hover:underline"
                >
                  Sign up
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
