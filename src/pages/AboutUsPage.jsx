import React from "react";
import Navbar from "../components/Layout/Navbar";
import Footer from "../components/Layout/Footer";

const teamMembers = [
  { id: 1, name: "Haider Ali", role: "Founder & CEO", image: "/images/team1.jpg" },
  { id: 2, name: "Ayesha Khan", role: "Marketing Head", image: "/images/team2.jpg" },
  { id: 3, name: "Ali Raza", role: "Tour Manager", image: "/images/team3.jpg" },
];

const AboutUsPage = () => {
  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center bg-cover bg-center text-white text-center" style={{ backgroundImage: "url('/images/about-hero.jpg')" }}>
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <h1 className="relative text-5xl font-bold z-10">About Us</h1>
      </section>

      {/* Our Story */}
      <section className="py-16 px-6 md:px-12 text-center bg-gray-100">
        <h2 className="text-4xl font-bold text-[#006400]">Our Story</h2>
        <p className="text-lg text-gray-600 mt-4 max-w-3xl mx-auto">
          Pakistan Tourism is dedicated to promoting the beauty of Pakistan to the world. Our mission is to provide travelers with unforgettable experiences by showcasing the country’s diverse landscapes, rich culture, and historical sites.
        </p>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 px-6 md:px-12 text-center">
        <h2 className="text-4xl font-bold text-[#006400]">Why Choose Us?</h2>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="p-6 bg-white shadow-lg rounded-lg">
            <h3 className="text-2xl font-semibold text-[#1E90FF]">Experienced Guides</h3>
            <p className="text-gray-700 mt-2">Our expert guides ensure you have an informative and enjoyable trip.</p>
          </div>
          <div className="p-6 bg-white shadow-lg rounded-lg">
            <h3 className="text-2xl font-semibold text-[#1E90FF]">Affordable Packages</h3>
            <p className="text-gray-700 mt-2">We offer the best prices with high-quality services.</p>
          </div>
          <div className="p-6 bg-white shadow-lg rounded-lg">
            <h3 className="text-2xl font-semibold text-[#1E90FF]">24/7 Customer Support</h3>
            <p className="text-gray-700 mt-2">We’re always available to assist you with your travel plans.</p>
          </div>
        </div>
      </section>

      {/* Meet the Team */}
      <section className="py-16 px-6 md:px-12 text-center bg-gray-100">
        <h2 className="text-4xl font-bold text-[#006400]">Meet Our Team</h2>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {teamMembers.map((member) => (
            <div key={member.id} className="bg-white rounded-lg shadow-lg p-6">
              <img src={member.image} alt={member.name} className="w-32 h-32 mx-auto rounded-full object-cover" />
              <h3 className="text-2xl font-semibold text-[#1E90FF] mt-4">{member.name}</h3>
              <p className="text-gray-700">{member.role}</p>
            </div>
          ))}
        </div>
      </section>

    </>
  );
};

export default AboutUsPage;
