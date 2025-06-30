import React, { useContext, useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { navItems } from "./navItems";
import { MdOutlinePermContactCalendar } from "react-icons/md";
import AuthContext from "../context/AuthContext";

const Navbar = () => {
  const { isLoggedIn, logout, user } = useContext(AuthContext);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="py-4 px-10 bg-gradient-to-r from-fuchsia-900 to-fuchsia-700 text-white text-xl flex justify-between items-center shadow-lg">
      {/* Logo */}
      <Link to="/" className="cursor-pointer">
        <img
          src="/images/dikshya.png"
          alt="Logo"
          className="w-[10vw] h-[10vh] object-contain hover:opacity-70 duration-300 transition"
        />
      </Link>

      {/* Nav Items */}
      <ul className="flex justify-center items-center gap-8">
        {navItems.map((item) => (
          <li
            key={item.id}
            className="hover:text-orange-300 transition-all duration-300 cursor-pointer"
          >
            <Link
              className="flex items-center gap-2 hover:scale-105 transition-transform"
              to={item.to}
            >
              <item.icon className="text-lg" />
              {item.title}
            </Link>
          </li>
        ))}

        {isLoggedIn && (
          <>
            <li className="hover:text-orange-300 transition-all duration-300 cursor-pointer">
              <Link
                className="flex items-center gap-2 hover:scale-105 transition-transform"
                to="/admin/user"
              >
                <MdOutlinePermContactCalendar className="text-lg" />
                Admin Panel
              </Link>
            </li>

            {/* Profile Dropdown */}
            <li className="relative" ref={dropdownRef}>
  <button
    onClick={() => setShowDropdown(!showDropdown)}
    className="flex items-center gap-2 focus:outline-none hover:scale-105 transition-all cursor-pointer"
  >
    {user?.image ? (
      <img
        src={`https://api.durlavparajuli.com.np/public/${user.image}`}
        alt={user.username}
        className="w-9 h-9 rounded-full object-cover border-2 border-white"
      />
    ) : (
      <div className="w-9 h-9 rounded-full bg-gray-600 flex items-center justify-center text-sm font-bold">
        {user?.username?.charAt(0).toUpperCase() || "U"}
      </div>
    )}
    <span className="text-base cursor-pointer">{user?.username}</span> {/* Apply cursor-pointer here */}
  </button>


              {/* Dropdown Menu */}
              <div
                className={`absolute right-0 mt-2 bg-white text-fuchsia-800 rounded-xl shadow-2xl w-44 overflow-hidden transition-all duration-300 transform origin-top z-50 ${
                  showDropdown
                    ? "scale-100 opacity-100"
                    : "scale-95 opacity-0 pointer-events-none"
                }`}
              >
                <Link
                  to="/profiledetail"
                  className="block px-4 py-3 hover:bg-fuchsia-100 font-medium transition cursor-pointer"
                  onClick={() => setShowDropdown(false)}
                >
                  🌸 Profile
                </Link>
                <button
                  onClick={() => {
                    logout();
                    setShowDropdown(false);
                  }}
                  className="w-full text-left px-4 py-3 hover:bg-fuchsia-100 font-medium transition cursor-pointer"
                >
                  🚪 Logout
                </button>
              </div>
            </li>
          </>
        )}

        {!isLoggedIn && (
          <li className="hover:text-orange-300 transition duration-300 cursor-pointer">
            <Link
              className="flex items-center gap-2 hover:scale-105 transition-transform"
              to="/login"
            >
              <MdOutlinePermContactCalendar className="text-lg" />
              Login
            </Link>
          </li>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;
