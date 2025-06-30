import React, { useContext, useEffect, useState } from "react";
import { FaUserEdit, FaKey, FaSignOutAlt, FaEnvelope, FaPhoneAlt } from "react-icons/fa";
import AuthContext from "../../context/AuthContext";
import { Link } from "react-router-dom";

const ProfilePage = () => {
  const { logout, token } = useContext(AuthContext);
  const [userData, setUserData] = useState();

  const fetchUser = async () => {
    try {
      const response = await fetch(
        "https://api.durlavparajuli.com.np/api/auth/user",
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();
      setUserData(data?.userData);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-10 gap-10">
      {/* Side Panel */}
      <div className="border border-white p-10 rounded-md w-80 space-y-8 bg-[#120015] shadow-lg">
        <div className="flex items-center gap-3 text-green-400 cursor-pointer hover:text-green-300 transition">
          <FaUserEdit />
          <Link to={"/editprofile"}>Edit Profile</Link>
        </div>
        <div className="flex items-center gap-3 text-green-400 cursor-pointer hover:text-green-300 transition">
          <FaKey />
          <Link to={"/profilechangepassword"}>Change Password</Link>
        </div>
        <div
          className="flex items-center gap-3 text-green-400 cursor-pointer hover:text-green-300 transition"
          onClick={logout}
        >
          <FaSignOutAlt />
          <span>Logout</span>
        </div>
      </div>

      {/* Profile Card */}
      <div className="bg-[#1f0027] p-10 rounded-2xl w-[400px] shadow-lg border border-fuchsia-800">
        {!userData ? (
          <p className="text-center text-gray-400">Loading...</p>
        ) : (
          <>
            <div className="flex flex-col items-center">
              <img
                src={`https://api.durlavparajuli.com.np/public/${userData?.image}`}
                alt="Profile"
                className="w-32 h-32 rounded-full object-cover border-4 border-fuchsia-500 shadow-md mb-4"
              />
              <h2 className="text-2xl font-semibold text-fuchsia-300 mb-1">
                {userData?.username}
              </h2>
              <span className="text-sm text-gray-400 italic mb-4">
                Premium User
              </span>
            </div>

            <div className="space-y-4 mt-4 text-sm text-gray-300">
              <div className="flex items-center gap-2">
                <FaEnvelope className="text-fuchsia-400" />
                <span>
                  <strong className="text-white">Email:</strong> {userData?.email}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <FaPhoneAlt className="text-fuchsia-400" />
                <span>
                  <strong className="text-white">Phone:</strong> {userData?.phone || "N/A"}
                </span>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ProfilePage;
