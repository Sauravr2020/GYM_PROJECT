import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FaDumbbell,
  FaRunning,
  FaFireAlt,
  FaAppleAlt,
  FaChartLine,
  FaTrophy,
  FaCalendarAlt,
  FaArrowRight,
  FaHeartbeat,
  FaWeight,
  FaRulerVertical,
  FaCog,
  FaClock,
  FaRobot,
  FaComments,
  FaStar,
} from "react-icons/fa";
import { BsLightningCharge } from "react-icons/bs";
import { BiDumbbell } from "react-icons/bi";
import { MdFitnessCenter } from "react-icons/md";
import { useChatBot } from "../../context/ChatBotContext";
import { useDarkMode } from "../../context/DarkModeContext";
import chatbotImage from "../../assets/chatbot.jpg";

function Dashboard() {
  const { openChat } = useChatBot();
  const { darkMode } = useDarkMode();
  const [stats, setStats] = useState({
    workoutsCompleted: 0,
    currentStreak: 0,
    totalWorkouts: 0,
    caloriesBurned: 0,
  });

  const [latestMetrics, setLatestMetrics] = useState({
    weight: null,
    bodyFat: null,
    chest: null,
    waist: null,
  });

  // Real-time clock state
  const [currentTime, setCurrentTime] = useState(new Date());

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Load stats from localStorage
  useEffect(() => {
    // Get workout stats
    const workoutStats = localStorage.getItem("workoutStats");
    if (workoutStats) {
      const parsed = JSON.parse(workoutStats);
      setStats({
        workoutsCompleted: parsed.workoutsCompleted || 0,
        currentStreak: parsed.currentStreak || 0,
        totalWorkouts: parsed.totalWorkouts || 0,
        caloriesBurned: parsed.caloriesBurned || 0,
      });
    }

    // Get latest body metrics
    const bodyMetrics = localStorage.getItem("bodyMetrics");
    if (bodyMetrics) {
      const parsed = JSON.parse(bodyMetrics);
      if (parsed.length > 0) {
        const latest = parsed[parsed.length - 1];
        setLatestMetrics({
          weight: latest.weight || null,
          bodyFat: latest.bodyFat || null,
          chest: latest.chest || null,
          waist: latest.waist || null,
        });
      }
    }
  }, []);

  const userEmail = localStorage.getItem("userEmail") || "user@fitlife.com";
  const userName = userEmail.split("@")[0];

  const quickLinks = [
    {
      title: "Beginner Full Body",
      path: "/beginner-full-body",
      icon: <BiDumbbell className="text-2xl" />,
      description: "Perfect for starters",
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Push Pull Legs",
      path: "/ppl",
      icon: <FaRunning className="text-2xl" />,
      description: "Advanced split",
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "Fat Loss HIIT",
      path: "/fat-loss-hiit",
      icon: <FaFireAlt className="text-2xl" />,
      description: "Burn calories fast",
      color: "from-red-500 to-orange-500",
    },
    {
      title: "High Protein Diet",
      path: "/high-protein-diet",
      icon: <FaAppleAlt className="text-2xl" />,
      description: "Build muscle",
      color: "from-green-500 to-emerald-500",
    },
    {
      title: "Body Metrics",
      path: "/body-metrics",
      icon: <FaChartLine className="text-2xl" />,
      description: "Track measurements",
      color: "from-indigo-500 to-blue-500",
    },
    {
      title: "Performance Stats",
      path: "/performance",
      icon: <FaTrophy className="text-2xl" />,
      description: "Monitor strength",
      color: "from-yellow-500 to-orange-500",
    },
  ];

  const statCards = [
    {
      title: "Workouts Completed",
      value: stats.workoutsCompleted,
      icon: <FaDumbbell className="text-3xl" />,
      color: "from-orange-500 to-red-500",
      bgColor: "bg-orange-50",
      borderColor: "border-orange-200",
    },
    {
      title: "Current Streak",
      value: `${stats.currentStreak} days`,
      icon: <FaFireAlt className="text-3xl" />,
      color: "from-red-500 to-pink-500",
      bgColor: "bg-red-50",
      borderColor: "border-red-200",
    },
    {
      title: "Total Workouts",
      value: stats.totalWorkouts,
      icon: <MdFitnessCenter className="text-3xl" />,
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
    },
    {
      title: "Calories Burned",
      value: `${stats.caloriesBurned} kcal`,
      icon: <BsLightningCharge className="text-3xl" />,
      color: "from-yellow-500 to-orange-500",
      bgColor: "bg-yellow-50",
      borderColor: "border-yellow-200",
    },
  ];

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 18) return "Good Afternoon";
    return "Good Evening";
  };

  const formatTime = (date) => {
    const hours = date.getHours().toString().padStart(2, "0");
    const minutes = date.getMinutes().toString().padStart(2, "0");
    const seconds = date.getSeconds().toString().padStart(2, "0");
    return { hours, minutes, seconds };
  };

  const { hours, minutes, seconds } = formatTime(currentTime);

  return (
    <div className="min-h-screen">
      <div className="mx-auto">
        {/* Welcome Header */}
        <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-xl border border-orange-300 dark:border-orange-600 p-4 sm:p-6 lg:p-8 mb-4 sm:mb-6 text-white">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2">
                {getGreeting()}, {userName}! 👋
              </h1>
              <p className="text-base sm:text-lg text-orange-100">
                Ready to crush your fitness goals today?
              </p>
            </div>
            <div className="flex flex-col lg:flex-row items-start lg:items-center gap-3 w-full lg:w-auto">
              {/* Real-time Clock */}
              <div className="bg-white/20 backdrop-blur-md rounded-xl p-3 sm:p-4 border border-white/30 w-full lg:w-auto">
                <div className="flex items-center gap-2 mb-1">
                  <FaClock className="text-xs sm:text-sm" />
                  <span className="text-xs text-orange-100 font-medium">
                    Live Time
                  </span>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl sm:text-3xl lg:text-4xl font-bold font-mono tracking-wider">
                    {hours}:{minutes}
                  </span>
                  <span className="text-base sm:text-lg lg:text-xl font-mono text-orange-200 animate-pulse">
                    :{seconds}
                  </span>
                </div>
                <div className="text-xs text-orange-100 mt-1">
                  {currentTime.toLocaleDateString("en-IN", {
                    weekday: "long",
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-4 sm:mb-6">
          {statCards.map((stat, index) => (
            <div
              key={index}
              className={`${stat.bgColor} dark:bg-gray-800 ${stat.borderColor} dark:border-gray-700 border rounded-xl p-4 sm:p-5 transition-all duration-300`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="text-orange-500 dark:text-orange-400">
                  {stat.icon}
                </div>
                <div
                  className={`bg-gradient-to-r ${stat.color} text-white text-xs px-2 py-1 rounded-full font-semibold`}
                >
                  New
                </div>
              </div>
              <h3 className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 mb-1">
                {stat.title}
              </h3>
              <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Quick Links */}
          <div className="lg:col-span-2">
            {/* AI ChatBot Card */}
            <div
              onClick={openChat}
              role="button"
              tabIndex={0}
              aria-label="Open AI Fitness Assistant chat"
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openChat();
                }
              }}
              className="bg-gradient-to-br from-orange-500 via-orange-600 to-red-500 rounded-xl border border-orange-300 dark:border-orange-600 p-6 mb-4 sm:mb-6 text-white cursor-pointer hover:scale-[1.02] transition-all duration-300 shadow-xl hover:shadow-2xl group relative overflow-hidden"
            >
              {/* Background decoration */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"></div>

              <div className="relative z-10 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-2 overflow-hidden relative">
                    <img
                      src={chatbotImage}
                      alt="AI Chatbot"
                      className="w-16 h-16 sm:w-20 sm:h-20 object-contain group-hover:scale-110 transition-transform duration-300"
                      style={{
                        filter: darkMode
                          ? "drop-shadow(0 6px 16px rgba(255, 255, 255, 0.7))"
                          : "drop-shadow(0 6px 16px rgba(0, 0, 0, 0.7))",
                      }}
                    />
                    {/* Hello Tooltip */}
                    <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-20">
                      <div className="bg-white text-gray-900 text-sm font-bold px-4 py-2 rounded-lg shadow-xl whitespace-nowrap border-2 border-orange-300">
                        Hello! 👋
                        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 rotate-45 w-3 h-3 bg-white border-r-2 border-b-2 border-orange-300"></div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold mb-1 flex items-center gap-2">
                      AI Fitness Assistant
                      <FaStar className="text-yellow-300 animate-pulse" />
                    </h3>
                    <p className="text-sm sm:text-base text-orange-100">
                      Ask me anything about workouts, nutrition & fitness! 💪
                    </p>
                  </div>
                </div>
                <div className="hidden sm:flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 group-hover:bg-white/30 transition-colors">
                  <FaComments className="text-lg" />
                  <span className="text-sm font-semibold">Chat Now</span>
                </div>
              </div>

              {/* Pulse animation indicator */}
              <div className="absolute top-4 right-4 sm:top-6 sm:right-6">
                <span className="w-3 h-3 bg-green-400 rounded-full animate-ping block"></span>
                <span className="w-3 h-3 bg-green-400 rounded-full absolute top-0 right-0"></span>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 sm:p-6 mb-4 sm:mb-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0 mb-4">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                  Quick Access
                </h2>
                <span className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                  Popular sections
                </span>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                {quickLinks.map((link, index) => (
                  <Link
                    key={index}
                    to={link.path}
                    className={`group relative overflow-hidden bg-gradient-to-r ${link.color} rounded-xl p-4 sm:p-5 text-white hover:scale-105 transition-all duration-300`}
                  >
                    <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -mr-10 -mt-10"></div>
                    <div className="relative z-10">
                      <div className="mb-3">{link.icon}</div>
                      <h3 className="text-base sm:text-lg font-bold mb-1">
                        {link.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-white/80 mb-3">
                        {link.description}
                      </p>
                      <div className="flex items-center text-xs sm:text-sm font-semibold">
                        <span>Explore</span>
                        <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 sm:p-6">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Recent Activity
              </h2>
              <div className="space-y-4">
                {stats.workoutsCompleted > 0 ? (
                  <div className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="bg-gradient-to-r from-orange-500 to-red-500 p-2 sm:p-3 rounded-lg">
                      <FaDumbbell className="text-white text-sm sm:text-base" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900 dark:text-white text-sm sm:text-base">
                        Workout Completed
                      </p>
                      <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                        You've completed {stats.workoutsCompleted} workout
                        {stats.workoutsCompleted > 1 ? "s" : ""}!
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-6 sm:py-8 text-gray-500 dark:text-gray-400">
                    <FaDumbbell className="text-3xl sm:text-4xl mx-auto mb-2 text-gray-300 dark:text-gray-600" />
                    <p className="text-sm sm:text-base">No recent activity</p>
                    <p className="text-xs sm:text-sm">
                      Start your first workout to see activity here
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-4 sm:space-y-6">
            {/* Current Metrics */}
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 sm:p-6">
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-4">
                Current Metrics
              </h3>
              {latestMetrics.weight ? (
                <div className="space-y-3">
                  <div className="p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg border border-orange-200 dark:border-orange-800">
                    <div className="flex items-center justify-between">
                      <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                        Weight
                      </span>
                      <FaWeight className="text-orange-500 dark:text-orange-400 text-sm sm:text-base" />
                    </div>
                    <p className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mt-1">
                      {latestMetrics.weight} kg
                    </p>
                  </div>
                  {latestMetrics.bodyFat && (
                    <div className="p-3 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
                      <div className="flex items-center justify-between">
                        <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                          Body Fat
                        </span>
                        <FaChartLine className="text-red-500 dark:text-red-400 text-sm sm:text-base" />
                      </div>
                      <p className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mt-1">
                        {latestMetrics.bodyFat}%
                      </p>
                    </div>
                  )}
                  {latestMetrics.chest && (
                    <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                      <div className="flex items-center justify-between">
                        <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                          Chest
                        </span>
                        <FaRulerVertical className="text-blue-500 dark:text-blue-400 text-sm sm:text-base" />
                      </div>
                      <p className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mt-1">
                        {latestMetrics.chest} cm
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center py-4 sm:py-6 text-gray-500 dark:text-gray-400">
                  <FaChartLine className="text-2xl sm:text-3xl mx-auto mb-2 text-gray-300 dark:text-gray-600" />
                  <p className="text-xs sm:text-sm">No metrics recorded</p>
                  <Link
                    to="/body-metrics"
                    className="text-orange-500 dark:text-orange-400 hover:text-orange-600 dark:hover:text-orange-500 text-xs sm:text-sm font-semibold mt-2 inline-block"
                  >
                    Track your metrics →
                  </Link>
                </div>
              )}
            </div>

            {/* Motivational Quote */}
            <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-xl border border-orange-300 dark:border-orange-600 p-4 sm:p-6 text-white">
              <FaHeartbeat className="text-2xl sm:text-3xl mb-3" />
              <h3 className="text-base sm:text-lg font-bold mb-2">
                Daily Motivation
              </h3>
              <p className="text-xs sm:text-sm text-orange-100">
                "The only bad workout is the one that didn't happen. Keep
                pushing forward!"
              </p>
            </div>

            {/* Quick Actions */}
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 sm:p-6">
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-4">
                Quick Actions
              </h3>
              <div className="space-y-2">
                <Link
                  to="/body-metrics"
                  className="flex items-center gap-3 p-2 sm:p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-gray-700 dark:text-gray-300"
                >
                  <FaChartLine className="text-orange-500 dark:text-orange-400 text-sm sm:text-base" />
                  <span className="text-xs sm:text-sm font-medium">
                    Track Metrics
                  </span>
                </Link>
                <Link
                  to="/performance"
                  className="flex items-center gap-3 p-2 sm:p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-gray-700 dark:text-gray-300"
                >
                  <FaTrophy className="text-orange-500 dark:text-orange-400 text-sm sm:text-base" />
                  <span className="text-xs sm:text-sm font-medium">
                    View Progress
                  </span>
                </Link>
                <Link
                  to="/settings"
                  className="flex items-center gap-3 p-2 sm:p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-gray-700 dark:text-gray-300"
                >
                  <FaCog className="text-orange-500 dark:text-orange-400 text-sm sm:text-base" />
                  <span className="text-xs sm:text-sm font-medium">
                    Settings
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
