import React from "react";
import Navbar from "../components/Layout/Navbar";
import Footer from "../components/Layout/Footer";
import { FaStar } from "react-icons/fa";

const destinations = [
  {
    id: 1,
    name: "Hunza Valley",
    image: "/images/hunza.jpg",
    price: "$499",
    rating: 5,
  },
  {
    id: 2,
    name: "Skardu",
    image: "/images/skardu.jpg",
    price: "$599",
    rating: 5,
  },
  {
    id: 3,
    name: "Fairy Meadows",
    image: "/images/fairy-meadows.jpg",
    price: "$449",
    rating: 4,
  },
  {
    id: 4,
    name: "Lahore",
    image: "/images/lahore-fort.jpg",
    price: "$299",
    rating: 4,
  },
  {
    id: 5,
    name: "Makran Coastal Highway",
    image: "/images/makran.jpg",
    price: "$399",
    rating: 4,
  },
  {
    id: 6,
    name: "Swat Valley",
    image: "/images/swat.jpg",
    price: "$499",
    rating: 5,
  },
  {
    id: 7,
    name: "Neelum Valley",
    image: "/images/neelum.jpg",
    price: "$479",
    rating: 4,
  },
  {
    id: 8,
    name: "Murree Hills",
    image: "/images/murree.jpg",
    price: "$299",
    rating: 4,
  },
  {
    id: 9,
    name: "Naran Kaghan",
    image: "/images/naran-kaghan.jpg",
    price: "$529",
    rating: 5,
  },
  {
    id: 10,
    name: "Shogran & Siri Paye",
    image: "/images/shogran.jpg",
    price: "$459",
    rating: 4,
  },
  {
    id: 11,
    name: "Ratti Gali Lake",
    image: "/images/ratti-gali.jpg",
    price: "$489",
    rating: 5,
  },
];

const renderStars = (rating) => {
  return (
    <div className="flex justify-center">
      {[...Array(5)].map((_, i) => (
        <FaStar key={i} className={i < rating ? "text-yellow-500" : "text-gray-300"} />
      ))}
    </div>
  );
};

const DestinationsPage = () => {
  return (
    <>
      <section className="py-16 bg-gray-100 text-center">
        <h2 className="text-4xl font-bold text-[#006400]">Explore Top Destinations</h2>
        <p className="text-lg text-gray-600 mt-2">
          Discover the most breathtaking places in Pakistan.
        </p>

        {/* Destination Grid */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-6 md:px-12">
          {destinations.map((destination) => (
            <div
              key={destination.id}
              className="bg-white rounded-lg shadow-lg overflow-hidden transform transition duration-300 hover:scale-105"
            >
              <img src={destination.image} alt={destination.name} className="w-full h-64 object-cover" />
              <div className="p-4">
                <h3 className="text-2xl font-semibold text-[#1E90FF]">{destination.name}</h3>
                {renderStars(destination.rating)}
                <p className="text-lg text-gray-700 mt-2 font-bold">{destination.price}</p>
                <button className="mt-4 bg-[#FFD700] text-black font-medium px-6 py-2 rounded-full transition duration-300 hover:bg-[#E6B800]">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default DestinationsPage;
