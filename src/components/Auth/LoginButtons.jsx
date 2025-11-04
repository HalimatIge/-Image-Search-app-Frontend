import React from "react";

const API_URL = import.meta.env.VITE_API_URL;

function LoginButtons() {
  const handleLogin = (provider) => {
    window.location.href = `${API_URL}/auth/${provider}`;
  };

  return (
    <div className="flex flex-col gap-3">
      {/* Google Button */}
      <button
        onClick={() => handleLogin("google")}
        className="flex items-center justify-center gap-3 w-full px-6 py-3 bg-white border-2 border-gray-200 rounded-xl font-semibold text-gray-700 hover:border-rose-300 hover:bg-rose-50 transition-all duration-300 shadow-sm hover:shadow-md"
      >
        <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-green-500 rounded-full"></div>
        Continue with Google
      </button>

      {/* Facebook Button */}
      <button
        onClick={() => handleLogin("facebook")}
        className="flex items-center justify-center gap-3 w-full px-6 py-3 bg-white border-2 border-gray-200 rounded-xl font-semibold text-gray-700 hover:border-soft-300 hover:bg-purple-50 transition-all duration-300 shadow-sm hover:shadow-md"
      >
        <div className="w-6 h-6 bg-blue-600 rounded-full"></div>
        Continue with Facebook
      </button>

      {/* GitHub Button */}
      <button
        onClick={() => handleLogin("github")}
        className="flex items-center justify-center gap-3 w-full px-6 py-3 bg-white border-2 border-gray-200 rounded-xl font-semibold text-gray-700 hover:border-gray-400 hover:bg-gray-50 transition-all duration-300 shadow-sm hover:shadow-md"
      >
        <div className="w-6 h-6 bg-gray-800 rounded-full"></div>
        Continue with GitHub
      </button>
    </div>
  );
}

export default LoginButtons;
