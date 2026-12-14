import Stars from "./Stars";

// Customer reviews for one product, with the average rating on the left
export default function Reviews({ reviews, rating }) {
  return (
    // id="reviews" lets the rating link on the product page jump here
    <section id="reviews" className="mt-24 grid scroll-mt-32 gap-10 border-t border-line pt-12 md:grid-cols-12">
      <div className="md:col-span-4">
        <h2 className="font-serif text-4xl">Reviews</h2>
        <p className="mt-4 font-serif text-6xl">{rating.toFixed(1)}</p>
        <Stars rating={rating} />
        <p className="mt-1 text-sm text-muted">Based on {reviews.length} reviews</p>
      </div>

      <div className="md:col-span-8">
        {reviews.length === 0 ? (
          <p className="text-muted">No reviews yet.</p>
        ) : (
          <ul className="divide-y divide-line border-y border-line">
            {reviews.map((review, index) => (
              <li key={index} className="py-6">
                <div className="flex items-center justify-between">
                  <Stars rating={review.rating} />
                  {/* Turn the date string into something readable, e.g. "30 Apr 2025" */}
                  <p className="eyebrow text-muted">
                    {new Date(review.date).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </p>
                </div>
                <p className="mt-3 font-serif text-2xl">“{review.comment}”</p>
                <p className="mt-2 text-sm text-muted">{review.reviewerName}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
