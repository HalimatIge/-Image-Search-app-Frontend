import React, { useState } from "react";

function SearchBar({ onSearch, loading }) {
  const [term, setTerm] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (term.trim()) {
      onSearch(term.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-3 my-8">
      <input
        type="text"
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        disabled={loading}
        placeholder="Search for images..."
        className="flex-1 px-6 py-3 text-base border-2 border-gray-200 rounded-xl focus:outline-none focus:border-rose-300 focus:ring-2 focus:ring-rose-100 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      />
      <button
        type="submit"
        disabled={loading || !term.trim()}
        className="px-8 py-3 bg-gradient-to-r from-rose-500 to-purple-500 text-white font-medium rounded-xl hover:from-rose-600 hover:to-purple-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-sm hover:shadow-md"
      >
        {loading ? (
          <span className="flex items-center gap-2">
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            Searching...
          </span>
        ) : (
          "🔍 Search"
        )}
      </button>
    </form>
  );
}

export default SearchBar;
