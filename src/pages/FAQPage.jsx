import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, ChevronUp } from "lucide-react";

const faqs = [
  { question: "What is the best time to visit Pakistan?", answer: "The best time to visit Pakistan is from March to May (Spring) and September to November (Autumn) when the weather is pleasant and ideal for tourism." },
  { question: "Do I need a visa to visit Pakistan?", answer: "Yes, most travelers need a visa. However, Pakistan offers an e-visa system for many countries, making the process easier." },
  { question: "Is Pakistan safe for tourists?", answer: "Yes, Pakistan has improved its security situation significantly. Northern areas, including Hunza and Skardu, are particularly safe and welcoming to tourists." },
  { question: "What are the top destinations in Pakistan?", answer: "Some top destinations include Hunza Valley, Skardu, Fairy Meadows, Lahore, Islamabad, and Swat Valley." },
  { question: "What currency is used in Pakistan?", answer: "The currency used in Pakistan is the Pakistani Rupee (PKR)." },
  { question: "Can I pay with credit/debit cards in Pakistan?", answer: "Yes, major hotels and restaurants accept credit/debit cards, but it's recommended to carry cash, especially in remote areas." },
];

const FAQPage = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow-lg">
        <h2 className="text-3xl font-bold text-[#006400] text-center mb-6">Frequently Asked Questions</h2>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border-b pb-2">
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-center py-3 text-lg font-semibold text-left focus:outline-none"
              >
                {faq.question}
                {openIndex === index ? <ChevronUp size={22} /> : <ChevronDown size={22} />}
              </button>
              {openIndex === index && <p className="text-gray-700 mt-2">{faq.answer}</p>}
            </div>
          ))}
        </div>

        {/* Back to Home Button */}
        <div className="mt-6 text-center">
          <Link to="/" className="bg-[#FFD700] text-[#006400] px-4 py-2 rounded-lg font-semibold hover:bg-white transition border border-[#FFD700]">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FAQPage;
