import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LuLogOut } from "react-icons/lu";
import { HiMenu, HiX } from "react-icons/hi";
import { FaUserCircle } from "react-icons/fa";
import { IoMdArrowDropdown } from "react-icons/io";
import { CiDumbbell } from "react-icons/ci";
import { useDarkMode } from "../context/DarkModeContext";

const Navbar = ({ isSidebarOpen, toggleSidebar }) => {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [isScrollingDown, setIsScrollingDown] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const dropdownRef = useRef(null);
  const lastScrollY = useRef(0);
  const { darkMode, toggleDarkMode } = useDarkMode();

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentScrollY = window.scrollY;

          // Check if scrolled past 10px
          setScrolled(currentScrollY > 10);

          // Check scroll direction - only if we've scrolled past 10px
          if (currentScrollY > 10) {
            if (currentScrollY > lastScrollY.current) {
              // Scrolling down
              setIsScrollingDown(true);
            } else if (currentScrollY < lastScrollY.current) {
              // Scrolling up
              setIsScrollingDown(false);
            }
          } else {
            // At top (scrollY <= 10), no shadow, just border
            setIsScrollingDown(false);
          }

          lastScrollY.current = currentScrollY;
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle outside click to close dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowProfileMenu(false);
      }
    };

    if (showProfileMenu) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showProfileMenu]);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userEmail");
    navigate("/");
  };

  const userEmail = localStorage.getItem("userEmail") || "user@fitlife.com";
  const userName = userEmail.split("@")[0];

  return (
    <header
      className={`fixed top-0 left-0 right-0 h-16 bg-white dark:bg-gray-800 z-40 transition-all duration-300 ${
        isScrollingDown
          ? "shadow-lg dark:shadow-gray-900/50 border-b-0"
          : "border-b border-gray-200 dark:border-gray-700 shadow-none"
      }`}
    >
      <div className="h-full px-4 lg:px-6 flex items-center justify-between">
        {/* Left Section - Logo & Menu */}
        <div className="flex items-center gap-4">
          {/* Mobile Menu Toggle */}
          <button
            onClick={toggleSidebar}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200 group"
            aria-label="Toggle sidebar"
          >
            {isSidebarOpen ? (
              <HiX className="w-5 h-5 text-gray-700 dark:text-gray-300 group-hover:text-orange-500 transition-colors" />
            ) : (
              <HiMenu className="w-5 h-5 text-gray-700 dark:text-gray-300 group-hover:text-orange-500 transition-colors" />
            )}
          </button>

          {/* Logo */}
          <Link
            to="/dashboard"
            className="flex items-center space-x-3 group px-0 sm:px-10"
          >
            <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-full p-2 shadow-lg group-hover:scale-110 transition-transform duration-200">
              <CiDumbbell className="text-xl text-white" />
            </div>
            <span className="font-bold text-2xl bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
              FitLife
            </span>
          </Link>
        </div>

        {/* Right Section - User Menu */}
        <div className="flex items-center gap-3">
          {/* User Profile Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200 group"
            >
              <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">
                  {userName.charAt(0).toUpperCase()}
                </span>
              </div>
              <div className="hidden md:block text-left">
                <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
                  {userName}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Premium Member
                </p>
              </div>
              <IoMdArrowDropdown
                className={`w-4 h-4 text-gray-400 dark:text-gray-500 transition-transform duration-200 ${
                  showProfileMenu ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Dropdown Menu */}
            {showProfileMenu && (
              <div className="absolute right-0 mt-2 w-44 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden animate-fadeIn">
                {/* User Info */}
                <div className="px-4 py-3 bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/30 dark:to-red-900/30 border-b border-gray-100 dark:border-gray-700">
                  <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                    {userName}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {userEmail}
                  </p>
                </div>

                {/* Menu Items */}
                <div className="py-2">
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 transition-colors"
                  >
                    <LuLogOut className="w-4 h-4" />
                    <span>Logout</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Add animation styles */}
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
      `}</style>
    </header>
  );
};

export default Navbar;
