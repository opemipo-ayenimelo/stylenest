"use client"; // needs useState, so it must run in the browser

import { useState } from "react";

// A big main image with small thumbnails underneath.
// Clicking a thumbnail swaps the main image.
export default function ImageGallery({ images, title }) {
  // Remember which image is selected (start with the first one)
  const [selected, setSelected] = useState(images[0]);

  return (
    <div>
      <img
        src={selected}
        alt={title}
        className="aspect-square w-full rounded-lg border border-gray-800 object-cover"
      />

      {/* Only show thumbnails if there's more than one image */}
      {images.length > 1 && (
        <div className="mt-4 flex gap-3">
          {images.map((image, index) => (
            <button
              key={image}
              onClick={() => setSelected(image)}
              aria-label={`Show image ${index + 1}`}
              className={`h-20 w-20 overflow-hidden rounded-lg border-2 ${
                selected === image ? "border-white" : "border-gray-800 opacity-60 hover:opacity-100"
              }`}
            >
              <img src={image} alt={title} className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
