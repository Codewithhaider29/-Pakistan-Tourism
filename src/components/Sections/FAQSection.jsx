import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaPlus, FaMinus } from "react-icons/fa";
const faqs = [
  {
    question: "What is the best time to visit Pakistan?",
    answer: "The best time to visit Pakistan is from April to October when the weather is pleasant for exploring different regions.",
  },
  {
    question: "Do I need a visa to travel to Pakistan?",
    answer: "Yes, most travelers require a visa to enter Pakistan. You can apply online through the official Pakistan eVisa portal.",
  },
  {
    question: "Is Pakistan safe for tourists?",
    answer: "Yes, Pakistan has significantly improved its security. Many travelers find it to be a welcoming and safe country to explore.",
  },
  {
    question: "What are the must-visit places in Pakistan?",
    answer: "Some of the top destinations include Hunza Valley, Skardu, Fairy Meadows, Lahore, Islamabad, and the Makran Coastal Highway.",
  },
  {
    question: "What currency is used in Pakistan?",
    answer: "The official currency of Pakistan is the Pakistani Rupee (PKR). Exchange services are available at airports and major cities.",
  },
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 bg-gray-100 text-center">
      <h2 className="text-4xl font-bold text-[#006400]">Frequently Asked Questions</h2>
      <p className="text-lg text-gray-600 mt-2">
        Find answers to common questions about traveling to Pakistan.
      </p>

      {/* FAQ Accordion */}
      <div className="mt-8 max-w-3xl mx-auto px-6">
        {faqs.map((faq, index) => (
          <div key={index} className="mb-4 border-b border-gray-300">
            <button
              className="w-full flex justify-between items-center text-left p-4 bg-white shadow-md rounded-md transition duration-300 hover:bg-gray-50"
              onClick={() => toggleFAQ(index)}
            >
              <span className="text-lg font-semibold text-[#1E90FF]">{faq.question}</span>
              {openIndex === index ? <FaMinus className="text-[#006400]" /> : <FaPlus className="text-[#FFD700]" />}
            </button>
            {openIndex === index && (
              <p className="text-gray-700 text-left p-4 bg-white shadow-md rounded-b-md">{faq.answer}</p>
            )}
          </div>
        ))}
      </div>

      {/* View More FAQs Button */}
      <div className="mt-6">
        <Link
          to="/faq"
          className="bg-[#FFD700] text-[#006400] px-5 py-3 rounded-lg font-semibold hover:bg-white transition border border-[#FFD700]"
        >
          View More FAQs
        </Link>
      </div>
    </section>
  );
};

export default FAQSection;