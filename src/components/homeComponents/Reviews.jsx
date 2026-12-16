import { Star } from "lucide-react";

const reviews = [
  {
    name: "Rejina Agrawal",
    rating: 5,
    date: "September 18, 2026",
    review:
      "WanderLust made planning our trip effortless. We found memorable places to stay and every part of the itinerary came together perfectly.",
  },
  {
    name: "Priya Jha",
    rating: 5,
    date: "September 10, 2026",
    review:
      "The recommendations helped us discover little spots we would never have found on our own. We are already planning our next adventure.",
  },
  {
    name: "Sabita Mehta",
    rating: 4,
    date: "August 29, 2026",
    review:
      "A really helpful service for organizing a group trip. Sharing the plans with everyone made it easy to agree on what to do.",
  },
  {
    name: "Bebika Thapa",
    rating: 5,
    date: "August 16, 2026",
    review:
      "I loved how simple it was to turn a few ideas into a complete getaway. The support team was friendly and quick to help.",
  },
  {
    name: "Nishu Shah",
    rating: 5,
    date: "August 5, 2026",
    review:
      "Our family vacation was so much less stressful to plan. We had great options for every stop and made wonderful memories.",
  },
  {
    name: "Bhabesh Agrawal",
    rating: 4,
    date: "July 22, 2026",
    review:
      "A convenient way to keep travel details and ideas together. The suggestions gave our weekend trip a few unexpected highlights.",
  },
];

const Reviews = () => {
  return (
    <section className="bg-orange-50 px-6 py-24 md:px-12 lg:px-20">
      <div className="mb-14 text-center">
        <h2 className="mb-4 text-5xl font-bold">What Our Travelers Say</h2>
        <p className="text-lg text-gray-700">
          Real experiences from people who explored with WanderLust.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {reviews.map((review) => (
          <article
            key={review.name}
            className="flex h-full flex-col rounded-lg border border-gray-200 bg-white p-6 shadow-sm"
          >
            <div className="mb-5 flex items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {review.name}
                </h3>
                <p className="text-sm text-gray-500">{review.date}</p>
              </div>
              <div
                className="flex shrink-0 items-center gap-1"
                aria-label={`${review.rating} out of 5 stars`}
              >
                {Array.from({ length: review.rating }, (_, index) => (
                  <Star
                    key={index}
                    size={18}
                    className="fill-amber-400 text-amber-400"
                    aria-hidden="true"
                  />
                ))}
                <span className="ml-1 text-sm font-medium text-gray-700">
                  {review.rating}.0
                </span>
              </div>
            </div>
            <p className="leading-relaxed text-gray-700">“{review.review}”</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Reviews;
