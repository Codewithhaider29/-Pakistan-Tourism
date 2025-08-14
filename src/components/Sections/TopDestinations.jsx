import React from "react";
import { FaStar, FaRegStar } from "react-icons/fa"; // Icons for Ratings

const destinations = [
  {
    id: 1,
    name: "Hunza Valley",
    image: "/images/hunza.jpg",
    description: "A paradise in the mountains with breathtaking views and rich culture.",
    price: "$200",
    rating: 5,
  },
  {
    id: 2,
    name: "Skardu",
    image: "/images/skardu.jpg",
    description: "Famous for its stunning lakes, mountains, and adventurous treks.",
    price: "$250",
    rating: 4,
  },
  {
    id: 3,
    name: "Fairy Meadows",
    image: "/images/fairy-meadows.jpg",
    description: "An enchanting green plateau near Nanga Parbat.",
    price: "$180",
    rating: 5,
  },
  {
    id: 4,
    name: "Lahore Fort",
    image: "/images/lahore-fort.jpg",
    description: "A historical masterpiece showcasing Mughal architecture.",
    price: "$100",
    rating: 4,
  },
  {
    id: 5,
    name: "Makran Coast",
    image: "/images/makran.jpg",
    description: "A stunning coastal region with unique rock formations and beaches.",
    price: "$220",
    rating: 5,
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

const TopDestinations = () => {
  return (
    <section className="py-16 bg-gray-100 text-center">
      <h2 className="text-4xl font-bold text-[#006400]">Top Destinations</h2>
      <p className="text-lg text-gray-600 mt-2">
        Explore the most beautiful and historic places in Pakistan.
      </p>

      {/* Destination Grid */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-6 md:px-12">
        {destinations.map((destination) => (
          <div
            key={destination.id}
            className="bg-white rounded-lg shadow-lg overflow-hidden transform transition duration-300 hover:scale-105"
          >
            {/* Destination Image */}
            <img
              src={destination.image}
              alt={destination.name}
              className="w-full h-56 object-cover"
            />
            
            {/* Destination Info */}
            <div className="p-4 text-left">
              <h3 className="text-2xl font-semibold text-[#1E90FF]">{destination.name}</h3>
              <p className="text-gray-600 mt-2">{destination.description}</p>

              {/* Price & Rating */}
              <div className="flex justify-between items-center mt-4">
                <span className="text-lg font-bold text-[#FFD700]">{destination.price}</span>
                {renderStars(destination.rating)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TopDestinations;
