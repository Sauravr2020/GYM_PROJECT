import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  FaEnvelope,
  FaLock,
  FaArrowRight,
  FaEye,
  FaEyeSlash,
  FaUser,
} from "react-icons/fa";
import { MdFitnessCenter } from "react-icons/md";
import { BsLightningCharge } from "react-icons/bs";
import { CiDumbbell } from "react-icons/ci";
import gymPhoto from "../../assets/me.jpg";

function CreateAccount() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    if (
      !formData.name ||
      !formData.email ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      setError("Please fill in all fields");
      setIsLoading(false);
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      setIsLoading(false);
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters");
      setIsLoading(false);
      return;
    }

    setTimeout(() => {
      // Save user data but don't auto-login
      localStorage.setItem("userEmail", formData.email);
      localStorage.setItem("userName", formData.name);
      // Navigate to login page after account creation
      navigate("/login");
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="h-screen bg-gray-50 dark:bg-gray-900 flex overflow-hidden">
      {/* Left Side - Form Section */}
      <div className="w-full lg:w-1/2 flex flex-col px-8 lg:px-36 bg-white dark:bg-gray-800 relative">
        {/* Logo - Top */}
        <div className="pt-6 pb-2">
          <Link to="/" className="flex items-center space-x-3 mb-4">
            <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-full p-2.5 shadow-lg">
              <CiDumbbell className="text-2xl text-white" />
            </div>
            <span className="font-bold text-2xl bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
              FitLife
            </span>
          </Link>
        </div>

        {/* Form - Center */}
        <div className="flex-1 flex items-center justify-center">
          <div className="w-full max-w-md">
            <div className="mb-4">
              <h1 className="font-bold text-xl text-gray-900 dark:text-white mb-1">
                Create Your Account 🚀
              </h1>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                Start your fitness journey today and transform your life
              </p>
            </div>

            {/* Sign Up Form */}
            <form onSubmit={handleSubmit} className="space-y-3">
              {/* Name Field */}
              <div>
                <label
                  htmlFor="name"
                  className="block font-medium text-sm text-gray-700 dark:text-gray-300 mb-1"
                >
                  Full Name
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaUser className="text-gray-400 dark:text-gray-500 text-sm" />
                  </div>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-4 py-2 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-1 focus:ring-orange-500 focus:border-transparent transition-all duration-200 placeholder-gray-400 dark:placeholder-gray-500 text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    placeholder="John Doe"
                  />
                </div>
              </div>

              {/* Email Field */}
              <div>
                <label
                  htmlFor="email"
                  className="block font-medium text-sm text-gray-700 dark:text-gray-300 mb-1"
                >
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaEnvelope className="text-gray-400 dark:text-gray-500 text-sm" />
                  </div>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-4 py-2 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-1 focus:ring-orange-500 focus:border-transparent transition-all duration-200 placeholder-gray-400 dark:placeholder-gray-500 text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div>
                <label
                  htmlFor="password"
                  className="block font-medium text-sm text-gray-700 dark:text-gray-300 mb-1"
                >
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaLock className="text-gray-400 dark:text-gray-500 text-sm" />
                  </div>
                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-12 py-2 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-1 focus:ring-orange-500 focus:border-transparent transition-all duration-200 placeholder-gray-400 dark:placeholder-gray-500 text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    placeholder="Create a password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300"
                  >
                    {showPassword ? (
                      <FaEyeSlash className="text-lg" />
                    ) : (
                      <FaEye className="text-lg" />
                    )}
                  </button>
                </div>
              </div>

              {/* Confirm Password Field */}
              <div>
                <label
                  htmlFor="confirmPassword"
                  className="block font-medium text-sm text-gray-700 dark:text-gray-300 mb-1"
                >
                  Confirm Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaLock className="text-gray-400 dark:text-gray-500 text-sm" />
                  </div>
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    id="confirmPassword"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-12 py-2 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-1 focus:ring-orange-500 focus:border-transparent transition-all duration-200 placeholder-gray-400 dark:placeholder-gray-500 text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    placeholder="Confirm your password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300"
                  >
                    {showConfirmPassword ? (
                      <FaEyeSlash className="text-lg" />
                    ) : (
                      <FaEye className="text-lg" />
                    )}
                  </button>
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 dark:border-red-400 text-red-700 dark:text-red-400 px-3 py-2 rounded text-sm flex items-start">
                  <span className="flex-shrink-0">⚠️</span>
                  <span className="ml-2">{error}</span>
                </div>
              )}
            </form>

            {/* Sign Up Button - Outside Form */}
            <div className="mt-4">
              <button
                type="button"
                onClick={handleSubmit}
                disabled={isLoading}
                className="w-full px-6 py-2.5 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-semibold text-sm rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                    <span>Creating account...</span>
                  </>
                ) : (
                  <>
                    <span>Create Account</span>
                    <FaArrowRight className="text-xs" />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Sign In Link - Bottom */}
        <div className="text-center pb-6">
          <p className="text-sm text-gray-600 dark:text-gray-300">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-orange-500 dark:text-orange-400 hover:text-orange-600 dark:hover:text-orange-500 font-semibold"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>

      {/* Right Side - Image Section with Overlay */}
      <div className="hidden lg:block lg:w-1/2 relative overflow-hidden -mt-10">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-no-repeat"
          style={{
            backgroundImage: `url(${gymPhoto})`,
            filter: "brightness(0.7)",
            height: "100%",
            width: "100%",
          }}
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

        {/* Floating Elements */}
        <div className="absolute top-8 right-8 animate-float">
          <div className="bg-orange-500/20 backdrop-blur-md rounded-full p-3 border border-orange-500/30">
            <CiDumbbell className="text-3xl text-white" />
          </div>
        </div>
        <div className="absolute top-20 left-8 animate-float-delayed">
          <div className="bg-red-500/20 backdrop-blur-md rounded-full p-2 border border-red-500/30">
            <BsLightningCharge className="text-2xl text-white" />
          </div>
        </div>
        <div className="absolute top-1/3 right-12 animate-float">
          <div className="bg-white/20 backdrop-blur-md rounded-full p-2 border border-white/30">
            <MdFitnessCenter className="text-2xl text-white" />
          </div>
        </div>

        {/* Content Overlay - Different from Login */}
        <div className="relative h-full flex flex-col justify-end p-12 z-10">
          <div className="mb-8">
            {/* Main Text */}
            <h2 className="text-3xl font-bold text-white mb-3">
              Join Thousands of
              <br />
              <span className="text-orange-400">Successful Members</span>
            </h2>
            <p className="text-white/90 text-sm mb-6">
              Get access to personalized workout plans, nutrition guides, and
              track your progress with our comprehensive fitness platform.
            </p>

            {/* Benefits List */}
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">✓</span>
                </div>
                <span className="text-white/90 text-sm">
                  Free access to all workout plans
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">✓</span>
                </div>
                <span className="text-white/90 text-sm">
                  Personalized nutrition guidance
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">✓</span>
                </div>
                <span className="text-white/90 text-sm">
                  Progress tracking & analytics
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">✓</span>
                </div>
                <span className="text-white/90 text-sm">
                  24/7 community support
                </span>
              </div>
            </div>

            {/* Feature Pills */}
            <div className="flex flex-wrap gap-2">
              <span className="bg-orange-500/20 backdrop-blur-md text-white text-xs px-3 py-1.5 rounded-full border border-orange-500/30">
                🎯 Goal Setting
              </span>
              <span className="bg-red-500/20 backdrop-blur-md text-white text-xs px-3 py-1.5 rounded-full border border-red-500/30">
                📊 Analytics
              </span>
              <span className="bg-purple-500/20 backdrop-blur-md text-white text-xs px-3 py-1.5 rounded-full border border-purple-500/30">
                💪 Expert Plans
              </span>
            </div>
          </div>

          {/* Bottom Quote */}
          <div className="border-t border-white/20 pt-4">
            <p className="text-white/80 italic text-sm">
              "Your journey to a better you starts with a single step"
            </p>
            <p className="text-white/60 text-xs mt-1">
              - Join FitLife today and begin your transformation
            </p>
          </div>
        </div>

        {/* Corner Decoration */}
        <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-gradient-to-br from-orange-500/20 to-red-500/20 rounded-full blur-3xl"></div>
      </div>

      {/* Add custom CSS for animations */}
      <style>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-15px) rotate(5deg);
          }
        }

        @keyframes float-delayed {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-10px) rotate(-5deg);
          }
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }

        .animate-float-delayed {
          animation: float-delayed 3s ease-in-out infinite;
          animation-delay: 1s;
        }
      `}</style>
    </div>
  );
}

export default CreateAccount;
