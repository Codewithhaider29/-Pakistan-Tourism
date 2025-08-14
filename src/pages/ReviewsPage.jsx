import React, { useState } from "react";
import { FaStar } from "react-icons/fa";

// Sample Reviews Data
const initialReviews = [
  {
    name: "Ali Khan",
    rating: 5,
    comment: "Pakistan is absolutely breathtaking! The hospitality and scenic beauty are unmatched.",
    date: "March 10, 2025",
  },
  {
    name: "Sarah Ahmed",
    rating: 4,
    comment: "Loved my trip to Hunza Valley! The guides were helpful, and the views were unforgettable.",
    date: "February 25, 2025",
  },
  {
    name: "James Walker",
    rating: 5,
    comment: "A perfect blend of history, culture, and nature. Lahore's food scene is a must-experience!",
    date: "January 15, 2025",
  },
];

const ReviewsPage = () => {
  const [reviews, setReviews] = useState(initialReviews);
  const [newReview, setNewReview] = useState({ name: "", rating: 0, comment: "" });

  // Handle form input changes
  const handleChange = (e) => {
    setNewReview({ ...newReview, [e.target.name]: e.target.value });
  };

  // Handle star rating selection
  const handleRating = (rating) => {
    setNewReview({ ...newReview, rating });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (newReview.name && newReview.rating > 0 && newReview.comment) {
      const today = new Date().toISOString().split("T")[0];
      setReviews([...reviews, { ...newReview, date: today }]);
      setNewReview({ name: "", rating: 0, comment: "" });
    }
  };

  return (
    <section className="py-16 bg-gray-100">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-[#006400]">Traveler Reviews</h2>
        <p className="text-lg text-gray-600 mt-2">See what visitors have to say about their experiences in Pakistan.</p>

        {/* Reviews List */}
        <div className="mt-8 space-y-6">
          {reviews.map((review, index) => (
            <div key={index} className="bg-white shadow-md rounded-lg p-6 text-left">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold">{review.name}</h3>
                <span className="text-gray-500 text-sm">{review.date}</span>
              </div>
              <div className="flex space-x-1 my-2">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} className={i < review.rating ? "text-[#FFD700]" : "text-gray-300"} />
                ))}
              </div>
              <p className="text-gray-700">{review.comment}</p>
            </div>
          ))}
        </div>

        {/* Submit Review Form */}
        <div className="mt-12 bg-white shadow-md rounded-lg p-6">
          <h3 className="text-2xl font-semibold text-[#006400]">Leave a Review</h3>
          <form onSubmit={handleSubmit} className="mt-4">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={newReview.name}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg mb-4"
              required
            />

            {/* Star Rating Selection */}
            <div className="flex justify-center space-x-2 mb-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <FaStar
                  key={star}
                  className={star <= newReview.rating ? "text-[#FFD700] cursor-pointer" : "text-gray-300 cursor-pointer"}
                  onClick={() => handleRating(star)}
                />
              ))}
            </div>

            <textarea
              name="comment"
              placeholder="Write your review..."
              value={newReview.comment}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg mb-4"
              rows="4"
              required
            ></textarea>

            <button
              type="submit"
              className="bg-[#006400] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#004d00] transition"
            >
              Submit Review
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ReviewsPage;
