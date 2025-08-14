import { useState } from "react";
import { useNavigate } from "react-router-dom";

const CheckoutPage = () => {
  const navigate = useNavigate();

  // Sample cart data (Replace with actual cart state)
  const cartItems = [
    { id: 1, name: "Hunza Valley Tour", price: 25000, quantity: 1 },
    { id: 2, name: "Skardu Adventure", price: 30000, quantity: 1 },
  ];

  // Calculate total price
  const totalAmount = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    paymentMethod: "Credit Card",
  });

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submission
  const handleCheckout = (e) => {
    e.preventDefault();
    alert("Order placed successfully! 🎉");
    navigate("/thank-you");
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow-lg">
        <h2 className="text-3xl font-bold text-[#006400] text-center mb-6">
          Checkout
        </h2>

        {/* Order Summary */}
        <div className="mb-6">
          <h3 className="text-xl font-semibold border-b pb-2">Order Summary</h3>
          <ul className="mt-3 space-y-2">
            {cartItems.map((item) => (
              <li key={item.id} className="flex justify-between">
                <span>{item.name} (x{item.quantity})</span>
                <span>Rs. {item.price.toLocaleString()}</span>
              </li>
            ))}
          </ul>
          <div className="mt-3 font-bold text-lg flex justify-between">
            <span>Total:</span>
            <span>Rs. {totalAmount.toLocaleString()}</span>
          </div>
        </div>

        {/* Checkout Form */}
        <form onSubmit={handleCheckout} className="space-y-4">
          <div>
            <label className="block text-gray-600">Full Name</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
              className="w-full border px-3 py-2 rounded-lg"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-600">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full border px-3 py-2 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-gray-600">Phone</label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full border px-3 py-2 rounded-lg"
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-600">Shipping Address</label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              required
              className="w-full border px-3 py-2 rounded-lg"
            />
          </div>

          {/* Payment Method */}
          <div>
            <label className="block text-gray-600">Payment Method</label>
            <select
              name="paymentMethod"
              value={formData.paymentMethod}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded-lg"
            >
              <option>Credit Card</option>
              <option>Bank Transfer</option>
              <option>JazzCash/EasyPaisa</option>
              <option>Cash on Delivery</option>
            </select>
          </div>

          {/* Checkout Button */}
          <button
            type="submit"
            className="w-full bg-[#FFD700] text-[#006400] py-3 rounded-lg font-bold text-lg hover:bg-white transition border border-[#FFD700]"
          >
            Confirm & Pay
          </button>
        </form>
      </div>
    </div>
  );
};

export default CheckoutPage;
