import React from "react";
import { FaStar, FaRegStar } from "react-icons/fa"; // Icons for Ratings

const tours = [
  {
    id: 1,
    name: "Hunza & Skardu Tour",
    image: "/images/hunza-skardu.jpg",
    price: "$350",
    rating: 5,
    duration: "7 Days / 6 Nights",
  },
  {
    id: 2,
    name: "Fairy Meadows Adventure",
    image: "/images/fairy-meadows-tour.jpg",
    price: "$280",
    rating: 4,
    duration: "5 Days / 4 Nights",
  },
  {
    id: 3,
    name: "Lahore Heritage Tour",
    image: "/images/lahore-tour.jpg",
    price: "$150",
    rating: 4,
    duration: "3 Days / 2 Nights",
  },
  {
    id: 4,
    name: "Makran Coastal Tour",
    image: "/images/makran-coast-tour.jpg",
    price: "$320",
    rating: 5,
    duration: "6 Days / 5 Nights",
  },
];

const renderStars = (rating) => {
  return (
    <div className="flex">
      {[...Array(5)].map((_, i) => (
        i < rating ? <FaStar key={i} className="text-yellow-500" /> : <FaRegStar key={i} className="text-gray-400" />
      ))}
    </div>
  );
};

const FeaturedTours = () => {
  return (
    <section className="py-16 bg-white text-center">
      <h2 className="text-4xl font-bold text-[#006400]">Featured Tours</h2>
      <p className="text-lg text-gray-600 mt-2">
        Discover Pakistan’s most exciting and breathtaking tours.
      </p>

      {/* Tour Grid */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-6 md:px-12">
        {tours.map((tour) => (
          <div
            key={tour.id}
            className="bg-gray-100 rounded-lg shadow-lg overflow-hidden transform transition duration-300 hover:scale-105"
          >
            {/* Tour Image */}
            <img
              src={tour.image}
              alt={tour.name}
              className="w-full h-56 object-cover"
            />

            {/* Tour Info */}
            <div className="p-4 text-left">
              <h3 className="text-2xl font-semibold text-[#1E90FF]">{tour.name}</h3>
              <p className="text-gray-500 mt-1">{tour.duration}</p>

              {/* Price & Rating */}
              <div className="flex justify-between items-center mt-3">
                <span className="text-lg font-bold text-[#FFD700]">{tour.price}</span>
                {renderStars(tour.rating)}
              </div>

              {/* View Details Button */}
              <div className="mt-4">
                <button className="w-full bg-[#FFD700] text-[#006400] py-2 rounded-md font-semibold hover:bg-yellow-500 transition">
                  View Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedTours;
