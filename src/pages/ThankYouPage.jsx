import { Link } from "react-router-dom";

const ThankYouPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded-lg shadow-lg text-center">
        <h2 className="text-3xl font-bold text-[#006400] mb-4">Thank You! 🎉</h2>
        <p className="text-lg text-gray-700 mb-4">Your booking has been confirmed. We will contact you soon.</p>
        <Link to="/" className="bg-[#FFD700] text-[#006400] px-4 py-2 rounded-lg font-semibold hover:bg-white transition border border-[#FFD700]">
          Go to Home
        </Link>
      </div>
    </div>
  );
};

export default ThankYouPage;
