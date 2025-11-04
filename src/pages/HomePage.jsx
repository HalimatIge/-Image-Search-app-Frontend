import React, { useState, useEffect } from "react";
import { searchAPI } from "../services/api";
import Navbar from "../components/Layout/Navbar";
import TopSearches from "../components/Search/TopSearches";
import SearchBar from "../components/Search/SearchBar";
import ImageGrid from "../components/Search/ImageGrid";
import SearchHistory from "../components/History/SearchHistory";

function HomePage({ user, onLogout }) {
  const [searchResults, setSearchResults] = useState(null);
  const [selectedImages, setSelectedImages] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const response = await searchAPI.getHistory();
      setHistory(response.data.history);
    } catch (error) {
      console.error("Error fetching history:", error);
    }
  };

  const handleSearch = async (term) => {
    setLoading(true);
    setError(null);
    setSelectedImages([]);

    try {
      const response = await searchAPI.searchImages(term);
      setSearchResults(response.data);
      fetchHistory();
    } catch (error) {
      console.error("Search error:", error);
      setError(
        error.response?.data?.error || "Search failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const toggleImageSelection = (imageId) => {
    setSelectedImages((prev) =>
      prev.includes(imageId)
        ? prev.filter((id) => id !== imageId)
        : [...prev, imageId]
    );
  };

  const clearSelection = () => {
    setSelectedImages([]);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar user={user} onLogout={onLogout} />
      <TopSearches onSearchClick={handleSearch} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Search Section */}
          <div className="lg:col-span-2">
            <SearchBar onSearch={handleSearch} loading={loading} />

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border-l-4 border-red-400 text-red-700 p-4 rounded-lg mb-6">
                <p className="font-medium">⚠️ {error}</p>
              </div>
            )}

            {/* Loading State */}
            {loading && (
              <div className="text-center py-16">
                <div className="inline-block w-12 h-12 border-3 border-gray-200 border-t-rose-500 rounded-full animate-spin mb-4"></div>
                <p className="text-gray-600 font-medium">Searching images...</p>
              </div>
            )}

            {/* Search Results */}
            {searchResults && !loading && (
              <>
                {/* Search Info Header */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 pb-4 border-b-2 border-gray-200">
                  <h2 className="text-xl font-semibold text-gray-800">
                    You searched for "{searchResults.term}" —{" "}
                    {searchResults.count.toLocaleString()} results
                  </h2>

                  {selectedImages.length > 0 && (
                    <div className="flex items-center gap-3 bg-gradient-to-r from-rose-500 to-purple-500 text-white px-5 py-2 rounded-lg font-medium shadow-sm">
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      Selected: {selectedImages.length}
                      <button
                        onClick={clearSelection}
                        className="ml-2 bg-white/20 hover:bg-white/30 px-3 py-1 rounded text-sm transition-colors"
                      >
                        Clear
                      </button>
                    </div>
                  )}
                </div>

                <ImageGrid
                  images={searchResults.results}
                  selectedImages={selectedImages}
                  onToggleSelection={toggleImageSelection}
                />
              </>
            )}

            {/* Empty State */}
            {!searchResults && !loading && (
              <div className="text-center py-20 bg-white rounded-2xl border border-gray-200">
                <div className="text-6xl mb-4">🔍</div>
                <h2 className="text-2xl font-semibold text-gray-700 mb-2">
                  Start Searching
                </h2>
                <p className="text-gray-500">
                  Enter a search term above to discover amazing images
                </p>
              </div>
            )}
          </div>

          {/* Sidebar - Search History */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <SearchHistory history={history} onSearchClick={handleSearch} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default HomePage;
