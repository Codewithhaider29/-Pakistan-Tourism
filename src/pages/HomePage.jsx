import React from "react";
import Navbar from "../components/Layout/Navbar";
import HeroSection from "../components/Sections/HeroSection";
import TopDestinations from "../components/Sections/TopDestinations";
import FeaturedTours from "../components/Sections/FeaturedTours";
import GallerySlider from "../components/Sections/GallerySlider";
import Testimonials from "../components/Sections/Testimonials";
import FAQSection from "../components/Sections/FAQSection";

const HomePage = () => {
  return (
    <>
      <Navbar />
      <HeroSection />  {/* Background video integrated */}
      <TopDestinations />
      <FeaturedTours />
      <GallerySlider />
      <Testimonials />
      <FAQSection />
    </>
  );
};

export default HomePage;
