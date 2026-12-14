import Stars from "./Stars";

// List of customer reviews for one product
export default function Reviews({ reviews }) {
  return (
    <section className="mt-12">
      <h2 className="text-2xl font-bold">Customer reviews</h2>

      {reviews.length === 0 ? (
        <p className="mt-4 text-gray-400">No reviews yet.</p>
      ) : (
        <ul className="mt-4 space-y-4">
          {reviews.map((review, index) => (
            <li key={index} className="rounded-lg border border-gray-800 p-4">
              <div className="flex items-center justify-between">
                <p className="font-semibold">{review.reviewerName}</p>
                {/* Turn the date string into something readable, e.g. "30 Apr 2025" */}
                <p className="text-sm text-gray-500">
                  {new Date(review.date).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </p>
              </div>
              <Stars rating={review.rating} />
              <p className="mt-2 text-gray-300">{review.comment}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
