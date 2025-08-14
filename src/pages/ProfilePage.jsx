import { useState, useEffect } from "react";

const ProfilePage = () => {
  const [user, setUser] = useState({
    name: "Haider Ali",
    email: "haider@example.com",
    phone: "+92 300 1234567",
    address: "Lahore, Pakistan",
    profilePic: "https://via.placeholder.com/150", // Default profile image
  });

  const [editMode, setEditMode] = useState(false);
  const [updatedUser, setUpdatedUser] = useState(user);

  // Load user data from localStorage on mount
  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("user"));
    if (savedUser) setUser(savedUser);
  }, []);

  // Handle input change
  const handleChange = (e) => {
    setUpdatedUser({ ...updatedUser, [e.target.name]: e.target.value });
  };

  // Handle profile picture change
  const handleProfilePicChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setUpdatedUser({ ...updatedUser, profilePic: imageUrl });
    }
  };

  // Save updated user info
  const handleSave = () => {
    setUser(updatedUser);
    localStorage.setItem("user", JSON.stringify(updatedUser));
    setEditMode(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <div className="max-w-3xl mx-auto bg-white p-6 rounded-lg shadow-lg">
        <h2 className="text-3xl font-bold text-center text-[#006400] mb-4">
          Profile
        </h2>

        {/* Profile Picture */}
        <div className="flex flex-col items-center">
          <img
            src={user.profilePic}
            alt="Profile"
            className="w-32 h-32 rounded-full border-4 border-[#FFD700] object-cover"
          />
          {editMode && (
            <input
              type="file"
              accept="image/*"
              onChange={handleProfilePicChange}
              className="mt-2 text-sm"
            />
          )}
        </div>

        {/* Profile Details */}
        <div className="mt-6 space-y-4">
          <div>
            <label className="block text-gray-600">Full Name:</label>
            {editMode ? (
              <input
                type="text"
                name="name"
                value={updatedUser.name}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded-lg"
              />
            ) : (
              <p className="text-lg font-semibold">{user.name}</p>
            )}
          </div>

          <div>
            <label className="block text-gray-600">Email:</label>
            {editMode ? (
              <input
                type="email"
                name="email"
                value={updatedUser.email}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded-lg"
              />
            ) : (
              <p className="text-lg">{user.email}</p>
            )}
          </div>

          <div>
            <label className="block text-gray-600">Phone:</label>
            {editMode ? (
              <input
                type="text"
                name="phone"
                value={updatedUser.phone}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded-lg"
              />
            ) : (
              <p className="text-lg">{user.phone}</p>
            )}
          </div>

          <div>
            <label className="block text-gray-600">Address:</label>
            {editMode ? (
              <input
                type="text"
                name="address"
                value={updatedUser.address}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded-lg"
              />
            ) : (
              <p className="text-lg">{user.address}</p>
            )}
          </div>
        </div>

        {/* Edit & Save Buttons */}
        <div className="mt-6 flex justify-center space-x-4">
          {editMode ? (
            <>
              <button
                onClick={handleSave}
                className="bg-[#FFD700] text-[#006400] px-5 py-2 rounded-lg font-semibold hover:bg-white transition"
              >
                Save
              </button>
              <button
                onClick={() => setEditMode(false)}
                className="bg-red-500 text-white px-5 py-2 rounded-lg font-semibold hover:bg-red-600 transition"
              >
                Cancel
              </button>
            </>
          ) : (
            <button
              onClick={() => setEditMode(true)}
              className="bg-[#006400] text-white px-5 py-2 rounded-lg font-semibold hover:bg-[#228B22] transition"
            >
              Edit Profile
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
