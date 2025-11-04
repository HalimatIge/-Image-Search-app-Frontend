import React from "react";

function Navbar({ user, onLogout }) {
  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <h1 className="text-2xl font-semibold text-gray-800">
            🖼️ Image Search
          </h1>

          {/* User Info & Logout */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              {user.avatar && (
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-10 h-10 rounded-full border-2 border-rose-200"
                />
              )}
              <span className="font-medium text-gray-700 hidden sm:block">
                {user.name}
              </span>
            </div>
            <button
              onClick={onLogout}
              className="px-5 py-2 bg-gradient-to-r from-rose-500 to-purple-500 text-white font-medium rounded-lg hover:from-rose-600 hover:to-purple-600 transition-all shadow-sm"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
