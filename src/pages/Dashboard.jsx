import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, ShoppingCart, LogOut, Settings, BarChart3 } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const { theme } = useTheme(); // Get theme context

  useEffect(() => {
    // Simulating fetching user data from localStorage or API
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (!storedUser) {
      navigate("/login");
    } else {
      setUser(storedUser);
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  return (
    <div className={`min-h-screen p-6 ${theme === "dark" ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-800"}`}>
      <div className="container mx-auto">
        <h1 className="text-3xl font-bold text-center mb-6">Dashboard</h1>

        {user ? (
          <div className="max-w-3xl mx-auto bg-white dark:bg-gray-800 shadow-lg rounded-lg p-6">
            <div className="flex items-center space-x-4">
              <User size={48} className="text-[#006400]" />
              <div>
                <h2 className="text-xl font-semibold">{user.name}</h2>
                <p className="text-gray-500 dark:text-gray-300">{user.email}</p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">
              <Link
                to="/profile"
                className="flex items-center justify-center p-4 bg-blue-500 text-white rounded-lg shadow-md hover:bg-blue-600 transition"
              >
                <Settings size={20} className="mr-2" />
                Profile
              </Link>
              <Link
                to="/orders"
                className="flex items-center justify-center p-4 bg-green-500 text-white rounded-lg shadow-md hover:bg-green-600 transition"
              >
                <ShoppingCart size={20} className="mr-2" />
                My Orders
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center justify-center p-4 bg-red-500 text-white rounded-lg shadow-md hover:bg-red-600 transition"
              >
                <LogOut size={20} className="mr-2" />
                Logout
              </button>
            </div>

            {/* Admin Panel (Visible for Admins Only) */}
            {user.role === "admin" && (
              <div className="mt-8 p-4 bg-gray-200 dark:bg-gray-700 rounded-lg shadow-md">
                <h3 className="text-lg font-semibold mb-3">Admin Panel</h3>
                <Link
                  to="/admin-dashboard"
                  className="flex items-center justify-center p-4 bg-purple-500 text-white rounded-lg shadow-md hover:bg-purple-600 transition"
                >
                  <BarChart3 size={20} className="mr-2" />
                  Admin Dashboard
                </Link>
              </div>
            )}
          </div>
        ) : (
          <p className="text-center">Loading...</p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
