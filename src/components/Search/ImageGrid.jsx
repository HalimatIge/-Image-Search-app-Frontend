import React from "react";

function ImageGrid({ images, selectedImages, onToggleSelection }) {
  if (!images || images.length === 0) {
    return (
      <div className="text-center py-16 bg-gray-50 rounded-2xl border border-gray-200">
        <p className="text-gray-500 text-lg">
          No images found. Try a different search term.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
      {images.map((image) => {
        const isSelected = selectedImages.includes(image.id);

        return (
          <div
            key={image.id}
            onClick={() => onToggleSelection(image.id)}
            className={`
              group relative aspect-square rounded-xl overflow-hidden cursor-pointer 
              transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg
              border-2 ${
                isSelected
                  ? "border-rose-400 ring-2 ring-rose-200"
                  : "border-gray-200 hover:border-rose-300"
              }
            `}
          >
            <img
              src={image.urls.small}
              alt={image.alt_description}
              loading="lazy"
              className="w-full h-full object-cover"
            />

            {/* Overlay */}
            <div
              className={`
                absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40
                opacity-0 group-hover:opacity-100 transition-opacity duration-300
                flex flex-col justify-between p-4
                ${isSelected ? "opacity-100 bg-rose-500/10" : ""}
              `}
            >
              {/* Checkbox */}
              <div className="flex justify-end">
                <div
                  className={`
                    w-6 h-6 rounded-md flex items-center justify-center transition-all
                    ${
                      isSelected
                        ? "bg-rose-500 border-2 border-rose-500"
                        : "bg-white/80 backdrop-blur-sm border-2 border-white"
                    }
                  `}
                >
                  {isSelected && (
                    <svg
                      className="w-4 h-4 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={3}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  )}
                </div>
              </div>

              {/* Photographer Info */}
              <div className="bg-white/90 backdrop-blur-sm rounded-lg px-3 py-2">
                <p className="text-sm font-medium text-gray-700">
                  📷 {image.user.name}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default ImageGrid;
