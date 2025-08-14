import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { FaStar } from "react-icons/fa";

const testimonials = [
  {
    id: 1,
    name: "Ali Khan",
    image: "/images/user1.jpg",
    review: "An unforgettable experience! The landscapes of Pakistan are truly breathtaking.",
    rating: 5,
  },
  {
    id: 2,
    name: "Sarah Ahmed",
    image: "/images/user2.jpg",
    review: "Loved every moment of the tour! Highly recommended for adventure lovers.",
    rating: 5,
  },
  {
    id: 3,
    name: "John Smith",
    image: "/images/user3.jpg",
    review: "The hospitality and beauty of Pakistan exceeded my expectations.",
    rating: 4,
  },
  {
    id: 4,
    name: "Fatima Noor",
    image: "/images/user4.jpg",
    review: "A well-organized trip with stunning views. Can't wait to go again!",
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

const Testimonials = () => {
  return (
    <section className="py-16 bg-white text-center">
      <h2 className="text-4xl font-bold text-[#006400]">What Our Travelers Say</h2>
      <p className="text-lg text-gray-600 mt-2">Real experiences from our happy travelers.</p>

      {/* Swiper Testimonials */}
      <div className="mt-8 px-6 md:px-12">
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
          {testimonials.map((testimonial) => (
            <SwiperSlide key={testimonial.id} className="flex justify-center">
              <div className="bg-gray-100 rounded-lg shadow-lg p-6 w-full max-w-md transform transition duration-300 hover:scale-105">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full mx-auto"
                />
                <h3 className="text-xl font-semibold text-[#1E90FF] mt-4">{testimonial.name}</h3>
                {renderStars(testimonial.rating)}
                <p className="text-gray-600 mt-2">"{testimonial.review}"</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Testimonials;
