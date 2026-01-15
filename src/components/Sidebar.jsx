import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { IoMdArrowDropdown } from "react-icons/io";
import {
  FaDumbbell,
  FaRunning,
  FaFireAlt,
  FaAppleAlt,
  FaChartLine,
  FaHeartbeat,
  FaTrophy,
  FaCog,
  FaQuestionCircle,
  FaHome,
} from "react-icons/fa";
import { BsLightningCharge } from "react-icons/bs";
import { BiDumbbell } from "react-icons/bi";

const Sidebar = ({ isOpen, onClose }) => {
  const location = useLocation();
  const [isWorkoutPlansOpen, setIsWorkoutPlansOpen] = useState(false);
  const [isNutritionGuidesOpen, setIsNutritionGuidesOpen] = useState(false);
  const [isProgressOpen, setIsProgressOpen] = useState(false);

  const isActive = (path) => {
    return location.pathname === path || location.pathname.startsWith(path);
  };

  const handleLinkClick = () => {
    if (window.innerWidth < 1024) {
      onClose();
    }
  };

  const menuItems = [
    {
      id: "Dashboard",
      label: "Dashboard",
      path: "/dashboard",
      icon: <FaHome className="text-lg" />,
    },
    {
      id: "Workout Plans",
      label: "Workout Plans",
      icon: <FaDumbbell className="text-lg" />,
      badge: "3",
      badgeColor: "bg-orange-500",
      subItems: [
        {
          label: "Beginner Full Body",
          path: "/beginner-full-body",
          icon: <BiDumbbell className="text-sm" />,
          description: "Perfect for starters",
        },
        {
          label: "Push Pull Legs (PPL)",
          path: "/ppl",
          icon: <FaRunning className="text-sm" />,
          description: "Advanced split",
        },
        {
          label: "Fat Loss HIIT",
          path: "/fat-loss-hiit",
          icon: <FaFireAlt className="text-sm" />,
          description: "Burn calories fast",
        },
      ],
    },
    {
      id: "Nutrition Guides",
      label: "Nutrition Guides",
      icon: <FaAppleAlt className="text-lg" />,
      badge: "2",
      badgeColor: "bg-green-500",
      subItems: [
        {
          label: "High Protein Diet",
          path: "/high-protein-diet",
          icon: <FaHeartbeat className="text-sm" />,
          description: "Build muscle",
        },
        {
          label: "Fat Loss Diet",
          path: "/fat-loss-diet",
          icon: <BsLightningCharge className="text-sm" />,
          description: "Lose weight",
        },
      ],
    },
    {
      id: "Progress Tracking",
      label: "Progress Tracking",
      icon: <FaChartLine className="text-lg" />,
      badge: "New",
      badgeColor: "bg-blue-500",
      subItems: [
        {
          label: "Body Metrics",
          path: "/body-metrics",
          icon: <FaChartLine className="text-sm" />,
          description: "Track measurements",
        },
        {
          label: "Performance Stats",
          path: "/performance",
          icon: <FaTrophy className="text-sm" />,
          description: "Monitor strength",
        },
      ],
    },
  ];

  const bottomMenuItems = [
    {
      id: "Settings",
      label: "Settings",
      path: "/settings",
      icon: <FaCog className="text-lg" />,
    },
    {
      id: "Help",
      label: "Help & Support",
      path: "/help",
      icon: <FaQuestionCircle className="text-lg" />,
    },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 dark:bg-opacity-70 z-30 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-16 h-[calc(100vh-64px)] w-72 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 overflow-hidden z-30 transition-all duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        } flex flex-col`}
      >
        {/* Main Navigation */}
        <nav className="flex-1 overflow-y-auto p-4 space-y-1">
          {menuItems.map((item) => {
            const hasSubItems = item.subItems && item.subItems.length > 0;
            const isDropdownOpen =
              item.id === "Workout Plans"
                ? isWorkoutPlansOpen
                : item.id === "Nutrition Guides"
                ? isNutritionGuidesOpen
                : item.id === "Progress Tracking"
                ? isProgressOpen
                : false;

            const isItemActive =
              isActive(item.path) ||
              (hasSubItems && item.subItems.some((sub) => isActive(sub.path)));

            const toggleDropdown = () => {
              if (item.id === "Workout Plans") {
                setIsWorkoutPlansOpen(!isWorkoutPlansOpen);
              } else if (item.id === "Nutrition Guides") {
                setIsNutritionGuidesOpen(!isNutritionGuidesOpen);
              } else if (item.id === "Progress Tracking") {
                setIsProgressOpen(!isProgressOpen);
              }
            };

            return (
              <div key={item.id}>
                {hasSubItems ? (
                  <>
                    {/* Dropdown Header */}
                    <button
                      onClick={toggleDropdown}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-all duration-200 group ${
                        isItemActive
                          ? "bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/30 dark:to-red-900/30 text-orange-600 dark:text-orange-400 border border-orange-200 dark:border-orange-800"
                          : "hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`${
                            isItemActive
                              ? "text-orange-500 dark:text-orange-400"
                              : "text-gray-400 dark:text-gray-500 group-hover:text-orange-500 dark:group-hover:text-orange-400"
                          } transition-colors`}
                        >
                          {item.icon}
                        </span>
                        <span className="font-medium text-sm">
                          {item.label}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        {item.badge && (
                          <span
                            className={`${item.badgeColor} text-white text-xs px-2 py-0.5 rounded-full font-semibold`}
                          >
                            {item.badge}
                          </span>
                        )}
                        <IoMdArrowDropdown
                          className={`text-lg transition-transform duration-300 ${
                            isDropdownOpen ? "rotate-180" : ""
                          } ${
                            isItemActive ? "text-orange-500 dark:text-orange-400" : "text-gray-400 dark:text-gray-500"
                          }`}
                        />
                      </div>
                    </button>

                    {/* Dropdown Items */}
                    {isDropdownOpen && (
                      <div className="mt-1 ml-4 space-y-0.5 animate-slideDown">
                        {item.subItems.map((subItem) => (
                          <Link
                            key={subItem.path}
                            to={subItem.path}
                            onClick={handleLinkClick}
                            className={`flex items-start gap-3 px-3 py-2 rounded-lg transition-all duration-200 group ${
                              isActive(subItem.path)
                                ? "bg-orange-50 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 border-l-2 border-orange-500 dark:border-orange-400 ml-2"
                                : "hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 hover:text-orange-600 dark:hover:text-orange-400 border-l-2 border-transparent hover:border-gray-300 dark:hover:border-gray-600 ml-2"
                            }`}
                          >
                            <span
                              className={`mt-0.5 ${
                                isActive(subItem.path)
                                  ? "text-orange-500 dark:text-orange-400"
                                  : "text-gray-400 dark:text-gray-500"
                              }`}
                            >
                              {subItem.icon}
                            </span>
                            <div className="flex-1">
                              <p className="text-sm font-medium">
                                {subItem.label}
                              </p>
                              <p className="text-xs text-gray-500 dark:text-gray-400">
                                {subItem.description}
                              </p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    to={item.path}
                    onClick={handleLinkClick}
                    className={`flex items-center justify-between px-3 py-2.5 rounded-lg transition-all duration-200 group ${
                      isActive(item.path)
                        ? "bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/30 dark:to-red-900/30 text-orange-600 dark:text-orange-400 border border-orange-200 dark:border-orange-800"
                        : "hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`${
                          isActive(item.path)
                            ? "text-orange-500 dark:text-orange-400"
                            : "text-gray-400 dark:text-gray-500 group-hover:text-orange-500 dark:group-hover:text-orange-400"
                        } transition-colors`}
                      >
                        {item.icon}
                      </span>
                      <span className="font-medium text-sm">{item.label}</span>
                    </div>
                    {item.badge && (
                      <span
                        className={`${item.badgeColor} text-white text-xs px-2 py-0.5 rounded-full font-semibold`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </Link>
                )}
              </div>
            );
          })}
        </nav>

        {/* Bottom Section */}
        <div className="border-t border-gray-200 dark:border-gray-700 p-4 space-y-1">
          {bottomMenuItems.map((item) => (
            <Link
              key={item.id}
              to={item.path}
              onClick={handleLinkClick}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group ${
                isActive(item.path)
                  ? "bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/30 dark:to-red-900/30 text-orange-600 dark:text-orange-400"
                  : "hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
              }`}
            >
              <span
                className={`${
                  isActive(item.path)
                    ? "text-orange-500 dark:text-orange-400"
                    : "text-gray-400 dark:text-gray-500 group-hover:text-orange-500 dark:group-hover:text-orange-400"
                } transition-colors`}
              >
                {item.icon}
              </span>
              <span className="font-medium text-sm">{item.label}</span>
            </Link>
          ))}
        </div>

        {/* Add animation styles */}
        <style jsx>{`
          @keyframes slideDown {
            from {
              opacity: 0;
              transform: translateY(-10px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .animate-slideDown {
            animation: slideDown 0.2s ease-out;
          }
        `}</style>
      </aside>
    </>
  );
};

export default Sidebar;
