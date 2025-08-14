import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import DestinationsPage from "./pages/DestinationsPage";
import TourPackagesPage from "./pages/TourPackagesPage";
import TourDetailPage from "./pages/TourDetailPage";
import ReviewsPage from "./pages/ReviewsPage";
import GalleryPage from "./pages/GalleryPage";
import AboutUsPage from "./pages/AboutUsPage";
import ContactPage from "./pages/ContactPage";
import Dashboard from "./pages/Dashboard";
import FAQPage from "./pages/FAQPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ProfilePage from "./pages/ProfilePage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import Navbar from "./components/Layout/Navbar";
import Footer from "./components/Layout/Footer";
import ThankYouPage from "./pages/ThankYouPage";
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import { ThemeProvider } from "./context/ThemeContext";
import "./styles/global.css";

const App = () => {
  return (
    <ThemeProvider>
    <AuthProvider>
      <CartProvider>
        <Router>
          <Navbar />
          <main className="min-h-screen">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/destinations" element={<DestinationsPage />} />
              <Route path="/tours" element={<TourPackagesPage />} />
              <Route path="/tours/:id" element={<TourDetailPage />} />
              <Route path="/reviews" element={<ReviewsPage />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/about" element={<AboutUsPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/faq" element={<FAQPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/thank-you" element={<ThankYouPage />} />
              <Route path="/tour/:id" element={<TourDetailPage />} />
              <Route path="*" element={<h1>404 Not Found</h1>} />
              
            </Routes>
          </main>
          <Footer />
        </Router>
      </CartProvider>
    </AuthProvider>
    </ThemeProvider>
  );
};

export default App;
