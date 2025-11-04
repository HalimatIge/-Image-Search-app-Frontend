// src/pages/LoginPage.jsx
import React from "react";
import LoginButtons from "../components/Auth/LoginButtons";

function LoginPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-purple-50 to-indigo-50 flex items-center justify-center p-8">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">🖼️</div>
          <h2 className="text-4xl font-bold mb-2 text-gray-800">
            Image Search
          </h2>
          <p className="text-gray-600 text-lg">
            Search and discover beautiful images
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          <h3 className="text-2xl font-semibold mb-2 text-gray-800">
            Welcome Back
          </h3>
          <p className="text-gray-600 mb-6">Sign in to start searching</p>

          <LoginButtons />

          <p className="text-center text-sm text-gray-500 mt-6">
            By continuing, you agree to our Terms of Service
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
