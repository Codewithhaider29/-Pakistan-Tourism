import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Layout/Navbar";
import Footer from "../components/Layout/Footer";
import { FaStar } from "react-icons/fa";

const tourPackages = [
  {
    id: 1,
    name: "Hunza Valley Tour",
    image: "/images/hunza.jpg",
    price: "$499",
    rating: 5,
  },
  {
    id: 2,
    name: "Skardu Adventure",
    image: "/images/skardu.jpg",
    price: "$599",
    rating: 5,
  },
  {
    id: 3,
    name: "Fairy Meadows Hiking",
    image: "/images/fairy-meadows.jpg",
    price: "$449",
    rating: 4,
  },
  {
    id: 4,
    name: "Lahore Cultural Tour",
    image: "/images/lahore-fort.jpg",
    price: "$299",
    rating: 4,
  },
  {
    id: 5,
    name: "Makran Coastal Drive",
    image: "/images/makran.jpg",
    price: "$399",
    rating: 4,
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

const TourPackagesPage = () => {
  return (
    <>
      <Navbar />
      <section className="py-16 bg-gray-100 text-center">
        <h2 className="text-4xl font-bold text-[#006400]">Our Best Tour Packages</h2>
        <p className="text-lg text-gray-600 mt-2">Explore Pakistan with our amazing travel packages.</p>

        {/* Tour Package Grid */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-6 md:px-12">
          {tourPackages.map((tour) => (
            <div
              key={tour.id}
              className="bg-white rounded-lg shadow-lg overflow-hidden transform transition duration-300 hover:scale-105"
            >
              <img src={tour.image} alt={tour.name} className="w-full h-64 object-cover" />
              <div className="p-4">
                <h3 className="text-2xl font-semibold text-[#1E90FF]">{tour.name}</h3>
                {renderStars(tour.rating)}
                <p className="text-lg text-gray-700 mt-2 font-bold">{tour.price}</p>
                <Link
                  to={`/tour/${tour.id}`}
                  className="mt-4 inline-block bg-[#FFD700] text-black font-medium px-6 py-2 rounded-full transition duration-300 hover:bg-[#E6B800]"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default TourPackagesPage;
