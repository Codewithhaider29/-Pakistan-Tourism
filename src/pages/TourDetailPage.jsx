import React from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/Layout/Navbar";
import Footer from "../components/Layout/Footer";
import { FaClock, FaStar, FaMapMarkerAlt } from "react-icons/fa";

// Tour Data
const tourData = [
  {
    id: 1,
    name: "Hunza Valley Tour",
    image: "/images/hunza.jpg",
    price: "$499",
    rating: 5,
    duration: "7 Days / 6 Nights",
    location: "Gilgit-Baltistan, Pakistan",
    description:
      "Experience the breathtaking beauty of Hunza Valley, surrounded by majestic mountains and serene landscapes. Explore Baltit Fort, Attabad Lake, and enjoy local culture and cuisine.",
    itinerary: [
      "Day 1: Arrival in Islamabad & Departure to Hunza",
      "Day 2: Visit Baltit Fort & Karimabad",
      "Day 3: Explore Attabad Lake & Passu Cones",
      "Day 4: Excursion to Khunjerab Pass",
      "Day 5: Visit Hoper Glacier & Local Markets",
      "Day 6: Departure to Islamabad",
      "Day 7: End of Tour",
    ],
  },
  {
    id: 2,
    name: "Skardu Adventure",
    image: "/images/skardu.jpg",
    price: "$599",
    rating: 5,
    duration: "6 Days / 5 Nights",
    location: "Skardu, Pakistan",
    description:
      "Explore the rugged beauty of Skardu with visits to Shangrila Resort, Deosai National Park, and Shigar Fort. A perfect tour for adventure seekers.",
    itinerary: [
      "Day 1: Arrival in Skardu & Sightseeing",
      "Day 2: Visit Shangrila Resort & Upper Kachura Lake",
      "Day 3: Explore Deosai National Park",
      "Day 4: Visit Shigar Fort & Cold Desert",
      "Day 5: Local Market & Cultural Experience",
      "Day 6: Departure from Skardu",
    ],
  },
  {
    id: 3,
    name: "Fairy Meadows Hiking",
    image: "/images/fairy-meadows.jpg",
    price: "$449",
    rating: 4,
    duration: "5 Days / 4 Nights",
    location: "Fairy Meadows, Pakistan",
    description:
      "A thrilling hiking adventure to Fairy Meadows, offering breathtaking views of Nanga Parbat and lush green landscapes.",
    itinerary: [
      "Day 1: Travel to Raikot Bridge & Jeep Ride to Fairy Meadows",
      "Day 2: Trek to Base Camp of Nanga Parbat",
      "Day 3: Explore Fairy Meadows & Surrounding Nature",
      "Day 4: Hike Back to Raikot Bridge",
      "Day 5: Departure to Islamabad",
    ],
  },
  {
    id: 4,
    name: "Lahore Cultural Tour",
    image: "/images/lahore-fort.jpg",
    price: "$299",
    rating: 4,
    duration: "3 Days / 2 Nights",
    location: "Lahore, Pakistan",
    description:
      "Discover the rich cultural heritage of Lahore, including visits to the Lahore Fort, Badshahi Mosque, and the bustling streets of the old city.",
    itinerary: [
      "Day 1: Visit Lahore Fort & Badshahi Mosque",
      "Day 2: Explore Anarkali Bazaar & Walled City",
      "Day 3: Departure after Breakfast",
    ],
  },
  {
    id: 5,
    name: "Makran Coastal Drive",
    image: "/images/makran.jpg",
    price: "$399",
    rating: 4,
    duration: "4 Days / 3 Nights",
    location: "Makran Coast, Pakistan",
    description:
      "Enjoy a scenic coastal road trip along the Makran Coastal Highway, with stops at Hingol National Park, Kund Malir Beach, and Ormara.",
    itinerary: [
      "Day 1: Departure from Karachi & Visit Hingol National Park",
      "Day 2: Explore Kund Malir Beach & Princess of Hope",
      "Day 3: Visit Ormara & Gwadar City",
      "Day 4: Return to Karachi",
    ],
  },
];

const TourDetailPage = () => {
  const { id } = useParams();
  const tour = tourData.find((t) => t.id === parseInt(id));

  if (!tour) {
    return (
      <div className="text-center py-16 text-red-500 text-2xl">
        Tour Not Found!
      </div>
    );
  }

  return (
    <>
      <section className="py-16 bg-gray-100 px-6 md:px-12">
        <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg overflow-hidden">
          <img src={tour.image} alt={tour.name} className="w-full h-96 object-cover" />
          <div className="p-6">
            <h2 className="text-4xl font-bold text-[#006400]">{tour.name}</h2>
            <p className="text-lg text-gray-600 mt-2">{tour.description}</p>

            {/* Tour Info */}
            <div className="flex items-center space-x-4 mt-4">
              <p className="flex items-center text-gray-700">
                <FaMapMarkerAlt className="text-[#1E90FF] mr-2" /> {tour.location}
              </p>
              <p className="flex items-center text-gray-700">
                <FaClock className="text-[#FFD700] mr-2" /> {tour.duration}
              </p>
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} className={i < tour.rating ? "text-yellow-500" : "text-gray-300"} />
                ))}
              </div>
            </div>

            {/* Itinerary */}
            <h3 className="text-2xl font-semibold mt-6 text-[#1E90FF]">Tour Itinerary</h3>
            <ul className="list-disc list-inside mt-2 text-gray-700">
              {tour.itinerary.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>

            {/* Booking Button */}
            <button className="mt-6 bg-[#FFD700] text-black font-medium px-6 py-3 rounded-full transition duration-300 hover:bg-[#E6B800]">
              Book Now - {tour.price}
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default TourDetailPage;
