// Shows a rating as 5 stars, e.g. 3.6 → ★★★★☆ (rounded to the nearest star)
export default function Stars({ rating }) {
  const filled = Math.round(rating);

  return (
    // aria-label lets screen readers say "Rated 4 out of 5" instead of reading symbols
    <span role="img" className="text-yellow-400" aria-label={`Rated ${filled} out of 5`}>
      {"★".repeat(filled)}
      <span className="text-gray-600">{"★".repeat(5 - filled)}</span>
    </span>
  );
}
