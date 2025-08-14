import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ShoppingCart, User, Sun, Moon } from "lucide-react";
import { useTheme } from "../../context/ThemeContext"; // Import Theme Context

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const { theme, toggleTheme } = useTheme(); // Theme toggle function
  const cartItemCount = 3; // Replace with actual cart state

  // Check login status from localStorage on page load
  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn") === "true";
    setIsLoggedIn(loggedIn);
  }, []);

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    setIsLoggedIn(false);
    setIsProfileOpen(false); // Close profile dropdown on logout
  };

  return (
    <nav className="bg-green-600 text-white p-4 fixed w-full z-50 shadow-lg">
    {/* <nav className="bg-[#006400] dark:bg-gray-900 text-white p-4 fixed w-full z-50 shadow-lg"> */}
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">
          🇵🇰 Pakistan Tourism
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-6 text-lg">
          <li><Link to="/" className="hover:text-[#FFD700]">Home</Link></li>
          <li><Link to="/destinations" className="hover:text-[#FFD700]">Destinations</Link></li>
          <li><Link to="/tours" className="hover:text-[#FFD700]">Tours</Link></li>
          <li><Link to="/about" className="hover:text-[#FFD700]">About</Link></li>
          <li><Link to="/contact" className="hover:text-[#FFD700]">Contact</Link></li>
        </ul>

        {/* Right Section */}
        <div className="flex items-center space-x-4">
          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="p-2 text-white dark:text-yellow-400 bg-gray-200 bg-transparent  rounded-full hover:bg-green-300 dark:hover:bg-green-600 transition"
          >
            {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
          </button>

          {isLoggedIn ? (
            <>
              {/* Cart Icon */}
              <Link to="/cart" className="relative">
                <ShoppingCart size={28} className="hover:text-[#FFD700] transition" />
                {cartItemCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                    {cartItemCount}
                  </span>
                )}
              </Link>

              {/* Profile Dropdown Button */}
              <button onClick={() => setIsProfileOpen(!isProfileOpen)} className="relative">
                <User size={28} className="hover:text-[#FFD700] transition" />
              </button>

              {/* Profile Dropdown Menu */}
              {/* Profile Dropdown Menu */}
{isProfileOpen && (
  <div className="absolute right-0 top-12 bg-white dark:bg-gray-800 text-black dark:text-white rounded-md shadow-md w-40 mt-2">
    <Link to="/dashboard" className="block px-4 py-2 hover:bg-gray-200 dark:hover:bg-gray-700" onClick={() => setIsProfileOpen(false)}>
      Dashboard
    </Link>
    <Link to="/profile" className="block px-4 py-2 hover:bg-gray-200 dark:hover:bg-gray-700" onClick={() => setIsProfileOpen(false)}>
      Profile
    </Link>
    <button onClick={handleLogout} className="block w-full text-left px-4 py-2 hover:bg-gray-200 dark:hover:bg-gray-700">
      Logout
    </button>
  </div>
)}


              {/* Book Now Button */}
              <Link to="/book" className="hidden md:block bg-[#FFD700] text-[#006400] px-4 py-2 rounded-lg font-semibold hover:bg-white transition">
                Book Now
              </Link>
            </>
          ) : (
            <>
              {/* Login & Register Buttons */}
              <Link
                to="/login"
                className="bg-white text-[#006400] px-4 py-2 rounded-lg font-semibold hover:bg-[#FFD700] transition"
                onClick={() => localStorage.setItem("isLoggedIn", "true")}
              >
                Login
              </Link>
              <Link to="/register" className="bg-[#FFD700] text-[#006400] px-4 py-2 rounded-lg font-semibold hover:bg-white transition">
                Register
              </Link>
            </>
          )}

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <ul className="md:hidden bg-[#006400] dark:bg-gray-900 text-white text-lg flex flex-col items-center space-y-4 p-4">
          <li><Link to="/" onClick={() => setIsOpen(false)}>Home</Link></li>
          <li><Link to="/destinations" onClick={() => setIsOpen(false)}>Destinations</Link></li>
          <li><Link to="/tours" onClick={() => setIsOpen(false)}>Tours</Link></li>
          <li><Link to="/about" onClick={() => setIsOpen(false)}>About</Link></li>
          <li><Link to="/contact" onClick={() => setIsOpen(false)}>Contact</Link></li>

          {isLoggedIn ? (
            <>
              <li><Link to="/dashboard" onClick={() => setIsOpen(false)}>Dashboard</Link></li>
              <li><Link to="/cart" onClick={() => setIsOpen(false)}>Cart ({cartItemCount})</Link></li>
              <li><Link to="/profile" onClick={() => setIsOpen(false)}>Profile</Link></li>
              <li>
                <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-red-600 transition">
                  Logout
                </button>
              </li>
            </>
          ) : (
            <>
              <li>
                <Link
                  to="/login"
                  className="bg-white text-[#006400] px-4 py-2 rounded-lg font-semibold hover:bg-[#FFD700] transition"
                  onClick={() => {
                    localStorage.setItem("isLoggedIn", "true");
                    setIsLoggedIn(true);
                  }}
                >
                  Login
                </Link>
              </li>
              <li>
                <Link to="/register" className="bg-[#FFD700] text-[#006400] px-4 py-2 rounded-lg font-semibold hover:bg-white transition">
                  Register
                </Link>
              </li>
            </>
          )}
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
