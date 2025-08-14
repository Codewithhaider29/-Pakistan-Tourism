import { useState } from "react";
import { useNavigate } from "react-router-dom";

const CheckoutPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    paymentMethod: "credit_card",
  });

  const cartItems = [
    { id: 1, name: "Hunza Valley Tour", price: 25000, quantity: 1 },
    { id: 2, name: "Skardu Adventure", price: 30000, quantity: 1 },
  ];

  const totalAmount = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCheckout = (e) => {
    e.preventDefault();
    // Simulate successful payment and navigate to Thank You page
    navigate("/thank-you");
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow-lg">
        <h2 className="text-3xl font-bold text-[#006400] text-center mb-6">Checkout</h2>

        {/* Order Summary */}
        <div className="mb-6 border-b pb-4">
          <h3 className="text-xl font-semibold mb-2">Order Summary</h3>
          <ul>
            {cartItems.map((item) => (
              <li key={item.id} className="flex justify-between border-b py-2">
                <span>{item.name} (x{item.quantity})</span>
                <span>Rs. {item.price.toLocaleString()}</span>
              </li>
            ))}
          </ul>
          <div className="flex justify-between font-bold text-lg mt-3">
            <span>Total:</span>
            <span>Rs. {totalAmount.toLocaleString()}</span>
          </div>
        </div>

        {/* Checkout Form */}
        <form onSubmit={handleCheckout} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#006400]"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#006400]"
            required
          />
          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#006400]"
            required
          />
          <input
            type="text"
            name="address"
            placeholder="Address"
            value={formData.address}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#006400]"
            required
          />

          {/* Payment Method */}
          <div>
            <h3 className="text-lg font-semibold mb-2">Payment Method</h3>
            <select
              name="paymentMethod"
              value={formData.paymentMethod}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#006400]"
            >
              <option value="credit_card">Credit/Debit Card</option>
              <option value="bank_transfer">Bank Transfer</option>
              <option value="cash">Cash on Arrival</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-[#FFD700] text-[#006400] py-3 rounded-lg font-bold hover:bg-white transition border border-[#FFD700]"
          >
            Confirm & Pay
          </button>
        </form>
      </div>
    </div>
  );
};

export default CheckoutPage;
