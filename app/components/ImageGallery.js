"use client"; // needs useState, so it must run in the browser

import { useState } from "react";

// A big main image with small thumbnails.
// Clicking a thumbnail swaps the main image.
export default function ImageGallery({ images, title }) {
  // Remember which image is selected (start with the first one)
  const [selected, setSelected] = useState(images[0]);

  return (
    // On desktop the thumbnails sit in a column on the left (md:flex-row-reverse puts them first visually)
    <div className="flex flex-col gap-3 md:flex-row-reverse">
      <div className="aspect-[4/5] flex-1 bg-stone">
        <img src={selected} alt={title} className="h-full w-full object-contain p-10" />
      </div>

      {/* Only show thumbnails if there's more than one image */}
      {images.length > 1 && (
        <div className="flex gap-3 md:flex-col">
          {images.map((image, index) => (
            <button
              key={image}
              onClick={() => setSelected(image)}
              aria-label={`Show image ${index + 1}`}
              className={`h-20 w-16 bg-stone transition md:h-24 md:w-20 ${
                selected === image ? "outline outline-1 outline-ink" : "opacity-60 hover:opacity-100"
              }`}
            >
              <img src={image} alt="" className="h-full w-full object-contain p-2" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
