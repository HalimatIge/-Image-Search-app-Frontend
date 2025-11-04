import React from "react";

function SearchHistory({ history, onSearchClick }) {
  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;

    return date.toLocaleDateString();
  };

  if (!history || history.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
        <h3 className="text-lg font-semibold mb-4 text-gray-800">
          📜 Search History
        </h3>
        <p className="text-gray-400 text-center py-8 text-sm">
          No search history yet
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
      <h3 className="text-lg font-semibold mb-4 text-gray-800">
        📜 Search History
      </h3>
      <div className="flex flex-col gap-2">
        {history.map((item, index) => (
          <div
            key={index}
            onClick={() => onSearchClick(item.term)}
            className="flex justify-between items-center p-3 rounded-lg hover:bg-rose-50 cursor-pointer transition-colors border border-transparent hover:border-rose-200"
          >
            <span className="font-medium text-gray-700">{item.term}</span>
            <span className="text-xs text-gray-500">
              {formatDate(item.timestamp)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SearchHistory;
