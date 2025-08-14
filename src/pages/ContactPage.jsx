import React, { useState } from "react";
import Navbar from "../components/Layout/Navbar";
import Footer from "../components/Layout/Footer";

const ContactPage = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    let newErrors = {};
    if (!formData.name) newErrors.name = "Name is required.";
    if (!formData.email) newErrors.email = "Email is required.";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Invalid email format.";
    if (!formData.message) newErrors.message = "Message cannot be empty.";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true);
      setFormData({ name: "", email: "", message: "" });
      setErrors({});
      // Here you can integrate an API call to send the message
    } else {
      setErrors(newErrors);
    }
  };

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center bg-cover bg-center text-white text-center" style={{ backgroundImage: "url('/images/contact-hero.jpg')" }}>
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <h1 className="relative text-5xl font-bold z-10">Contact Us</h1>
      </section>

      {/* Contact Information */}
      <section className="py-16 px-6 md:px-12 text-center bg-gray-100">
        <h2 className="text-4xl font-bold text-[#006400]">Get in Touch</h2>
        <p className="text-lg text-gray-600 mt-4 max-w-3xl mx-auto">
          Have questions? Feel free to reach out to us. We are always happy to assist you in planning your perfect trip!
        </p>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-white shadow-lg rounded-lg">
            <h3 className="text-2xl font-semibold text-[#1E90FF]">📍 Address</h3>
            <p className="text-gray-700 mt-2">Islamabad, Pakistan</p>
          </div>
          <div className="p-6 bg-white shadow-lg rounded-lg">
            <h3 className="text-2xl font-semibold text-[#1E90FF]">📧 Email</h3>
            <p className="text-gray-700 mt-2">contact@pakistantourism.com</p>
          </div>
          <div className="p-6 bg-white shadow-lg rounded-lg">
            <h3 className="text-2xl font-semibold text-[#1E90FF]">📞 Phone</h3>
            <p className="text-gray-700 mt-2">+92 300 1234567</p>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-16 px-6 md:px-12 text-center">
        <h2 className="text-4xl font-bold text-[#006400]">Send Us a Message</h2>
        <form className="max-w-2xl mx-auto mt-8 bg-white p-8 shadow-lg rounded-lg" onSubmit={handleSubmit}>
          {submitted && <p className="text-green-600 mb-4">Message sent successfully!</p>}
          <div className="mb-4 text-left">
            <label className="block text-gray-700 font-semibold">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full mt-2 p-3 border border-gray-300 rounded-lg"
              placeholder="Your Name"
            />
            {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
          </div>
          <div className="mb-4 text-left">
            <label className="block text-gray-700 font-semibold">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full mt-2 p-3 border border-gray-300 rounded-lg"
              placeholder="Your Email"
            />
            {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
          </div>
          <div className="mb-4 text-left">
            <label className="block text-gray-700 font-semibold">Message</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              className="w-full mt-2 p-3 border border-gray-300 rounded-lg h-32"
              placeholder="Your Message"
            />
            {errors.message && <p className="text-red-500 text-sm">{errors.message}</p>}
          </div>
          <button type="submit" className="bg-[#FFD700] text-white px-6 py-3 rounded-lg text-lg font-semibold">
            Send Message
          </button>
        </form>
      </section>

      {/* Google Maps Embed */}
      <section className="py-16 px-6 md:px-12 text-center bg-gray-100">
        <h2 className="text-4xl font-bold text-[#006400]">Find Us on Map</h2>
        <div className="mt-8">
          <iframe
            title="Google Maps"
            className="w-full h-96 rounded-lg shadow-lg"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d26592567.33264188!2d60.87299430377339!3d30.375163789498707!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfc07e2b1f630b%3A0x57b9bb8f3cf6c923!2sPakistan!5e0!3m2!1sen!2s!4v1614759306537"
            allowFullScreen
            loading="lazy"
          ></iframe>
        </div>
      </section>

    </>
  );
};

export default ContactPage;
