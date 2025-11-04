import React, { useState, useEffect } from "react";
import { searchAPI } from "../../services/api";

function TopSearches({ onSearchClick }) {
  const [topSearches, setTopSearches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTopSearches();
  }, []);

  const fetchTopSearches = async () => {
    try {
      const response = await searchAPI.getTopSearches();
      setTopSearches(response.data.topSearches);
    } catch (error) {
      console.error("Error fetching top searches:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading || topSearches.length === 0) return null;

  return (
    <div className="bg-gradient-to-r from-rose-100 to-purple-100 border-b border-gray-200 py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 flex-wrap">
          <span className="text-gray-700 font-semibold text-sm">
            🔥 Trending
          </span>
          <div className="flex gap-2 flex-wrap">
            {topSearches.map((search, index) => (
              <button
                key={index}
                onClick={() => onSearchClick(search.term)}
                className="flex items-center gap-2 px-4 py-1.5 bg-white border border-rose-200 rounded-full text-sm font-medium text-gray-700 hover:border-rose-300 hover:bg-rose-50 transition-all"
              >
                {search.term}
                <span className="bg-rose-100 text-rose-600 px-2 py-0.5 rounded-full text-xs">
                  {search.count}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default TopSearches;
