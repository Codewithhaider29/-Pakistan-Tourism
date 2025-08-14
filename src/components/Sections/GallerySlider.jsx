import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Image Data
const galleryImages = [
  "/images/hunza.jpg",
  "/images/skardu.jpg",
  "/images/fairy-meadows.jpg",
  "/images/lahore-fort.jpg",
  "/images/makran.jpg",
];

const slickSettings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 3000,
  arrows: false,
};

const GallerySlider = () => {
  return (
    <section className="py-16 bg-gray-100 text-center">
      <h2 className="text-4xl font-bold text-[#006400]">Tour Gallery</h2>
      <p className="text-lg text-gray-600 mt-2">
        Explore stunning visuals from our featured tours.
      </p>

      {/* Swiper Gallery */}
      <div className="mt-8 px-6 md:px-12 hidden md:block">
        <Swiper
          modules={[Navigation, Autoplay]}
          spaceBetween={20}
          slidesPerView={1}
          loop={true}
          autoplay={{ delay: 3000 }}
          navigation
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="w-full"
        >
          {galleryImages.map((image, index) => (
            <SwiperSlide key={index} className="flex justify-center">
              <div className="overflow-hidden rounded-lg shadow-lg transform transition duration-300 hover:scale-105">
                <img src={image} alt={`Gallery ${index + 1}`} className="w-full h-64 object-cover" />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Slick Carousel for Mobile View */}
      <div className="mt-8 px-6 md:px-12 block md:hidden">
        <Slider {...slickSettings}>
          {galleryImages.map((image, index) => (
            <div key={index} className="rounded-lg overflow-hidden shadow-lg">
              <img src={image} alt={`Gallery ${index + 1}`} className="w-full h-64 object-cover" />
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default GallerySlider;
