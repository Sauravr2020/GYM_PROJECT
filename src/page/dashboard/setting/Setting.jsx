import React, { useState, useEffect, useRef } from "react";
import {
  FaUser,
  FaBell,
  FaMoon,
  FaSun,
  FaSave,
  FaLock,
  FaEnvelope,
  FaTrash,
  FaDumbbell,
  FaTrophy,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";
import {
  MdNotifications,
  MdSecurity,
  MdPalette,
  MdArrowDropDown,
} from "react-icons/md";
import { useDarkMode } from "../../../context/DarkModeContext";

function Setting() {
  const { darkMode, toggleDarkMode } = useDarkMode();
  const [activeTab, setActiveTab] = useState("profile");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isGoalDropdownOpen, setIsGoalDropdownOpen] = useState(false);
  const goalDropdownRef = useRef(null);
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  });
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    workout: true,
    achievements: true,
  });

  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    age: "",
    height: "",
    weight: "",
    goal: "",
  });

  // Load saved settings from localStorage
  useEffect(() => {
    const savedProfile = localStorage.getItem("userProfile");
    const savedNotifications = localStorage.getItem("notificationSettings");

    if (savedProfile) {
      setProfile(JSON.parse(savedProfile));
    } else {
      // Load from userEmail if available
      const userEmail = localStorage.getItem("userEmail");
      if (userEmail) {
        setProfile({
          ...profile,
          email: userEmail,
          name: userEmail.split("@")[0],
        });
      }
    }

    if (savedNotifications) {
      setNotifications(JSON.parse(savedNotifications));
    }
  }, []);

  // Handle click outside for goal dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        goalDropdownRef.current &&
        !goalDropdownRef.current.contains(event.target)
      ) {
        setIsGoalDropdownOpen(false);
      }
    };

    if (isGoalDropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isGoalDropdownOpen]);

  const goalOptions = [
    { label: "Muscle Gain", value: "muscle-gain" },
    { label: "Fat Loss", value: "fat-loss" },
    { label: "Strength", value: "strength" },
    { label: "Endurance", value: "endurance" },
    { label: "General Fitness", value: "general-fitness" },
  ];

  const selectedGoal = goalOptions.find((opt) => opt.value === profile.goal);

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfile({
      ...profile,
      [name]: value,
    });
  };

  const handleNotificationChange = (key) => {
    setNotifications({
      ...notifications,
      [key]: !notifications[key],
    });
  };

  const handleSaveProfile = () => {
    localStorage.setItem("userProfile", JSON.stringify(profile));
    alert("Profile updated successfully!");
  };

  const handleSaveNotifications = () => {
    localStorage.setItem("notificationSettings", JSON.stringify(notifications));
    alert("Notification settings saved!");
  };

  const handleDeleteAccount = () => {
    if (
      window.confirm(
        "Are you sure you want to delete your account? This action cannot be undone."
      )
    ) {
      localStorage.removeItem("isLoggedIn");
      localStorage.removeItem("userEmail");
      localStorage.removeItem("userProfile");
      localStorage.removeItem("bodyMetrics");
      localStorage.removeItem("performanceStats");
      localStorage.removeItem("notificationSettings");
      window.location.href = "/";
    }
  };

  const tabs = [
    { id: "profile", label: "Profile", icon: <FaUser /> },
    { id: "notifications", label: "Notifications", icon: <FaBell /> },
    { id: "preferences", label: "Preferences", icon: <MdPalette /> },
    { id: "security", label: "Security", icon: <MdSecurity /> },
  ];

  return (
    <div className="min-h-screen">
      <div className="mx-auto">
        {/* Header Section */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 sm:p-6 mb-4 sm:mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Settings
          </h1>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300">
            Manage your account settings and preferences
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-4 sm:gap-6">
          {/* Sidebar Tabs */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
              {/* Mobile Dropdown Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden w-full flex items-center justify-between px-4 py-3 rounded-lg bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/30 dark:to-red-900/30 text-orange-600 dark:text-orange-400 border border-orange-200 dark:border-orange-800 mb-2"
              >
                <div className="flex items-center gap-3">
                  <span className="text-lg">
                    {tabs.find((tab) => tab.id === activeTab)?.icon}
                  </span>
                  <span className="font-medium">
                    {tabs.find((tab) => tab.id === activeTab)?.label}
                  </span>
                </div>
                <MdArrowDropDown
                  className={`text-xl transition-transform duration-200 ${
                    isMobileMenuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Tabs List */}
              <div
                className={`space-y-2 ${
                  isMobileMenuOpen ? "block" : "hidden lg:block"
                }`}
              >
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(tab.id);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                      activeTab === tab.id
                        ? "bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/30 dark:to-red-900/30 text-orange-600 dark:text-orange-400 border border-orange-200 dark:border-orange-800"
                        : "text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
                    }`}
                  >
                    <span className="text-lg">{tab.icon}</span>
                    <span className="font-medium">{tab.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Content Area */}
          <div className="lg:col-span-3">
            {/* Profile Tab */}
            {activeTab === "profile" && (
              <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
                  Profile Settings
                </h2>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-medium text-sm text-gray-700 dark:text-gray-300 mb-1.5">
                        <FaUser className="inline mr-2 text-orange-500" />
                        Full Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={profile.name}
                        onChange={handleProfileChange}
                        placeholder="Enter your name"
                        className="w-full px-4 py-2 border border-gray-200 dark:border-gray-700 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-1 focus:ring-orange-500"
                      />
                    </div>
                    <div>
                      <label className="block font-medium text-sm text-gray-700 dark:text-gray-300 mb-1.5">
                        <FaEnvelope className="inline mr-2 text-blue-500" />
                        Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={profile.email}
                        onChange={handleProfileChange}
                        placeholder="your@email.com"
                        className="w-full px-4 py-2 border border-gray-200 dark:border-gray-700 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-1 focus:ring-orange-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-medium text-sm text-gray-700 dark:text-gray-300 mb-1.5">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={profile.phone}
                        onChange={handleProfileChange}
                        placeholder="+91 1234567890"
                        className="w-full px-4 py-2 border border-gray-200 dark:border-gray-700 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-1 focus:ring-orange-500"
                      />
                    </div>
                    <div>
                      <label className="block font-medium text-sm text-gray-700 dark:text-gray-300 mb-1.5">
                        Age
                      </label>
                      <input
                        type="number"
                        name="age"
                        value={profile.age}
                        onChange={handleProfileChange}
                        placeholder="e.g., 25"
                        className="w-full px-4 py-2 border border-gray-200 dark:border-gray-700 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-1 focus:ring-orange-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-medium text-sm text-gray-700 dark:text-gray-300 mb-1.5">
                        Height (cm)
                      </label>
                      <input
                        type="number"
                        name="height"
                        value={profile.height}
                        onChange={handleProfileChange}
                        placeholder="e.g., 175"
                        className="w-full px-4 py-2 border border-gray-200 dark:border-gray-700 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-1 focus:ring-orange-500"
                      />
                    </div>
                    <div>
                      <label className="block font-medium text-sm text-gray-700 dark:text-gray-300 mb-1.5">
                        Weight (kg)
                      </label>
                      <input
                        type="number"
                        name="weight"
                        value={profile.weight}
                        onChange={handleProfileChange}
                        placeholder="e.g., 75"
                        step="0.1"
                        className="w-full px-4 py-2 border border-gray-200 dark:border-gray-700 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-1 focus:ring-orange-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-medium text-sm text-gray-700 dark:text-gray-300 mb-1.5">
                      Fitness Goal
                    </label>
                    <div className="relative" ref={goalDropdownRef}>
                      <button
                        type="button"
                        onClick={() =>
                          setIsGoalDropdownOpen(!isGoalDropdownOpen)
                        }
                        className="w-full px-4 py-2 border border-gray-200 dark:border-gray-700 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-1 focus:ring-orange-500 text-left flex justify-between items-center hover:border-orange-300 dark:hover:border-orange-600 transition-all"
                      >
                        <span
                          className={
                            profile.goal
                              ? "text-gray-900 dark:text-white"
                              : "text-gray-400 dark:text-gray-500"
                          }
                        >
                          {selectedGoal?.label || "Select your goal"}
                        </span>
                        <MdArrowDropDown
                          className={`text-gray-400 dark:text-gray-500 text-2xl transition-transform duration-200 ${
                            isGoalDropdownOpen ? "rotate-180" : "rotate-0"
                          }`}
                        />
                      </button>
                      {isGoalDropdownOpen && (
                        <div className="absolute top-full left-0 right-0 mt-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-[9999] max-h-60 overflow-y-auto">
                          {goalOptions.map((option) => (
                            <button
                              key={option.value}
                              type="button"
                              onClick={() => {
                                handleProfileChange({
                                  target: { name: "goal", value: option.value },
                                });
                                setIsGoalDropdownOpen(false);
                              }}
                              className={`w-full text-left px-4 py-2 text-sm text-gray-900 dark:text-white hover:bg-orange-50 dark:hover:bg-orange-900/30 first:rounded-t-lg last:rounded-b-lg transition-colors duration-150 ${
                                profile.goal === option.value
                                  ? "bg-orange-50 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 font-semibold"
                                  : ""
                              }`}
                            >
                              {option.label}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <button
                    onClick={handleSaveProfile}
                    className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-red-600 transition-all flex items-center justify-center gap-2"
                  >
                    <FaSave /> Save Profile
                  </button>
                </div>
              </div>
            )}

            {/* Notifications Tab */}
            {activeTab === "notifications" && (
              <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
                  Notification Settings
                </h2>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                    <div className="flex items-center gap-3">
                      <FaEnvelope className="text-blue-500" />
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">
                          Email Notifications
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-300">
                          Receive updates via email
                        </p>
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={notifications.email}
                        onChange={() => handleNotificationChange("email")}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 dark:bg-gray-700 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-orange-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-500"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                    <div className="flex items-center gap-3">
                      <MdNotifications className="text-green-500" />
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">
                          Push Notifications
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-300">
                          Receive browser notifications
                        </p>
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={notifications.push}
                        onChange={() => handleNotificationChange("push")}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 dark:bg-gray-700 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-orange-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-500"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                    <div className="flex items-center gap-3">
                      <FaDumbbell className="text-orange-500" />
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">
                          Workout Reminders
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-300">
                          Get reminded about your workouts
                        </p>
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={notifications.workout}
                        onChange={() => handleNotificationChange("workout")}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 dark:bg-gray-700 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-orange-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-500"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                    <div className="flex items-center gap-3">
                      <FaTrophy className="text-yellow-500" />
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">
                          Achievement Alerts
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-300">
                          Notify when you hit milestones
                        </p>
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={notifications.achievements}
                        onChange={() =>
                          handleNotificationChange("achievements")
                        }
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 dark:bg-gray-700 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-orange-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-500"></div>
                    </label>
                  </div>

                  <button
                    onClick={handleSaveNotifications}
                    className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-red-600 transition-all flex items-center justify-center gap-2"
                  >
                    <FaSave /> Save Notification Settings
                  </button>
                </div>
              </div>
            )}

            {/* Preferences Tab */}
            {activeTab === "preferences" && (
              <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
                  Preferences
                </h2>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                    <div className="flex items-center gap-3">
                      {darkMode ? (
                        <FaMoon className="text-indigo-500" />
                      ) : (
                        <FaSun className="text-yellow-500" />
                      )}
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">
                          Dark Mode
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-300">
                          Switch between light and dark theme
                        </p>
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={darkMode}
                        onChange={toggleDarkMode}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 dark:bg-gray-700 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-orange-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-500"></div>
                    </label>
                  </div>
                </div>
              </div>
            )}

            {/* Security Tab */}
            {activeTab === "security" && (
              <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
                  Security Settings
                </h2>
                <div className="space-y-6">
                  <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                      <FaLock className="inline mr-2 text-orange-500" />
                      Change Password
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                      Update your password to keep your account secure
                    </p>
                    <div className="space-y-3">
                      <div className="relative">
                        <input
                          type={showPasswords.current ? "text" : "password"}
                          placeholder="Current Password"
                          className="w-full px-4 py-2 pr-12 border border-gray-200 dark:border-gray-700 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-1 focus:ring-orange-500 placeholder-gray-400 dark:placeholder-gray-500"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setShowPasswords({
                              ...showPasswords,
                              current: !showPasswords.current,
                            })
                          }
                          className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300"
                        >
                          {showPasswords.current ? (
                            <FaEye className="text-lg" />
                          ) : (
                            <FaEyeSlash className="text-lg" />
                          )}
                        </button>
                      </div>
                      <div className="relative">
                        <input
                          type={showPasswords.new ? "text" : "password"}
                          placeholder="New Password"
                          className="w-full px-4 py-2 pr-12 border border-gray-200 dark:border-gray-700 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-1 focus:ring-orange-500 placeholder-gray-400 dark:placeholder-gray-500"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setShowPasswords({
                              ...showPasswords,
                              new: !showPasswords.new,
                            })
                          }
                          className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300"
                        >
                          {showPasswords.new ? (
                            <FaEye className="text-lg" />
                          ) : (
                            <FaEyeSlash className="text-lg" />
                          )}
                        </button>
                      </div>
                      <div className="relative">
                        <input
                          type={showPasswords.confirm ? "text" : "password"}
                          placeholder="Confirm New Password"
                          className="w-full px-4 py-2 pr-12 border border-gray-200 dark:border-gray-700 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-1 focus:ring-orange-500 placeholder-gray-400 dark:placeholder-gray-500"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setShowPasswords({
                              ...showPasswords,
                              confirm: !showPasswords.confirm,
                            })
                          }
                          className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300"
                        >
                          {showPasswords.confirm ? (
                            <FaEye className="text-lg" />
                          ) : (
                            <FaEyeSlash className="text-lg" />
                          )}
                        </button>
                      </div>
                      <button className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-2 rounded-lg font-semibold hover:from-orange-600 hover:to-red-600 transition-all">
                        Update Password
                      </button>
                    </div>
                  </div>

                  <div className="p-4 border border-red-200 dark:border-red-800 rounded-lg bg-red-50 dark:bg-red-900/20">
                    <h3 className="font-semibold text-red-900 dark:text-red-400 mb-2">
                      <FaTrash className="inline mr-2" />
                      Danger Zone
                    </h3>
                    <p className="text-sm text-red-700 dark:text-red-300 mb-4">
                      Once you delete your account, there is no going back.
                      Please be certain.
                    </p>
                    <button
                      onClick={handleDeleteAccount}
                      className="bg-red-600 dark:bg-red-700 text-white px-6 py-2 rounded-lg font-semibold hover:bg-red-700 dark:hover:bg-red-800 transition-all"
                    >
                      Delete Account
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Setting;
