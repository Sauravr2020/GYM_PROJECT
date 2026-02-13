import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { CiDumbbell } from "react-icons/ci";
import {
  FaAppleAlt,
  FaChartLine,
  FaUsers,
  FaClock,
  FaTrophy,
  FaStar,
  FaQuoteLeft,
  FaCheckCircle,
  FaArrowRight,
  FaPlay,
} from "react-icons/fa";
import { MdFitnessCenter, MdTimer, MdTrendingUp } from "react-icons/md";
import { BsLightningCharge } from "react-icons/bs";

function LandingPage() {
  const [scrolled, setScrolled] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 50);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const testimonials = [
    {
      name: "Priya Sharma",
      role: "Lost 15kg in 3 months",
      text: "FitLife completely transformed my lifestyle. The personalized plans and constant support made all the difference!",
      rating: 5,
    },
    {
      name: "Rahul Verma",
      role: "Gained 8kg muscle",
      text: "As a beginner, I was lost in the gym. FitLife's structured programs helped me build confidence and real results.",
      rating: 5,
    },
    {
      name: "Anita Patel",
      role: "Marathon Runner",
      text: "The nutrition guides are game-changing! I've improved my performance and recovery significantly.",
      rating: 5,
    },
  ];

  const stats = [
    { number: "10K+", label: "Active Members" },
    { number: "95%", label: "Success Rate" },
    { number: "500+", label: "Workout Plans" },
    { number: "24/7", label: "Support" },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-black text-white">
      {/* Enhanced Navigation with Scroll Effect */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-black/95 backdrop-blur-md py-4 shadow-2xl"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <CiDumbbell className="text-4xl text-orange-500" />
            <span className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
              FitLife
            </span>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <a
              href="#features"
              className="hover:text-orange-500 transition-colors"
            >
              Features
            </a>
            <a
              href="#programs"
              className="hover:text-orange-500 transition-colors"
            >
              Programs
            </a>
            <a
              href="#testimonials"
              className="hover:text-orange-500 transition-colors"
            >
              Success Stories
            </a>
          </div>
          <Link
            to="/login"
            className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 px-6 py-2.5 rounded-full font-semibold transform hover:scale-105 transition-all duration-300 shadow-lg"
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* Enhanced Hero Section with Video Background Effect */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-orange-600/20 via-transparent to-red-600/20 animate-pulse"></div>

        {/* Grid Pattern Overlay */}
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 text-center">
          <div className="animate-fade-in-up">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                Transform Your
              </span>
              <br />
              <span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
                Body & Mind
              </span>
            </h1>

            <p className="text-xl md:text-2xl mb-8 text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Join the fitness revolution with AI-powered workouts, personalized
              nutrition plans, and expert guidance that adapts to your journey.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Link
                to="/login"
                className="group bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 px-8 py-4 rounded-full font-bold text-lg transform hover:scale-105 transition-all duration-300 shadow-2xl flex items-center"
              >
                Start Free Trial
                <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <button className="flex items-center gap-2 bg-white/10 backdrop-blur-md hover:bg-white/20 px-8 py-4 rounded-full font-semibold transition-all duration-300 border border-white/20">
                <FaPlay className="text-orange-500" />
                Watch Demo
              </button>
            </div>

            {/* Stats Bar */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-white/5 backdrop-blur-md rounded-xl p-4 border border-white/10"
                >
                  <div className="text-3xl font-bold text-orange-500">
                    {stat.number}
                  </div>
                  <div className="text-gray-400 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Floating Elements Animation */}
        <div className="absolute top-20 left-10 animate-float">
          <div className="bg-orange-500/20 rounded-full p-4 backdrop-blur-md">
            <CiDumbbell className="text-4xl text-orange-500" />
          </div>
        </div>
        <div className="absolute bottom-20 right-10 animate-float-delayed">
          <div className="bg-red-500/20 rounded-full p-4 backdrop-blur-md">
            <FaAppleAlt className="text-4xl text-red-500" />
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Why Choose <span className="text-orange-500">FitLife</span>?
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              We're not just another fitness app. We're your complete
              transformation partner.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="group bg-gradient-to-b from-gray-800 to-gray-900 p-8 rounded-2xl border border-gray-700 hover:border-orange-500 transition-all duration-300 hover:transform hover:scale-105">
              <div className="bg-orange-500/20 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:bg-orange-500/30 transition-colors">
                <MdFitnessCenter className="text-3xl text-orange-500" />
              </div>
              <h3 className="text-2xl font-bold mb-4">AI-Powered Plans</h3>
              <p className="text-gray-400 mb-4">
                Our AI analyzes your body type, fitness level, and goals to
                create the perfect workout plan that evolves with you.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <FaCheckCircle className="text-green-500 mt-1 flex-shrink-0" />
                  <span className="text-sm text-gray-300">
                    Adaptive difficulty
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <FaCheckCircle className="text-green-500 mt-1 flex-shrink-0" />
                  <span className="text-sm text-gray-300">
                    Form correction tips
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <FaCheckCircle className="text-green-500 mt-1 flex-shrink-0" />
                  <span className="text-sm text-gray-300">
                    Progress predictions
                  </span>
                </li>
              </ul>
            </div>

            <div className="group bg-gradient-to-b from-gray-800 to-gray-900 p-8 rounded-2xl border border-gray-700 hover:border-orange-500 transition-all duration-300 hover:transform hover:scale-105">
              <div className="bg-red-500/20 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:bg-red-500/30 transition-colors">
                <FaAppleAlt className="text-3xl text-red-500" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Smart Nutrition</h3>
              <p className="text-gray-400 mb-4">
                Get meal plans that fit your lifestyle, dietary preferences, and
                budget with grocery lists and prep guides.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <FaCheckCircle className="text-green-500 mt-1 flex-shrink-0" />
                  <span className="text-sm text-gray-300">Macro tracking</span>
                </li>
                <li className="flex items-start gap-2">
                  <FaCheckCircle className="text-green-500 mt-1 flex-shrink-0" />
                  <span className="text-sm text-gray-300">Recipe database</span>
                </li>
                <li className="flex items-start gap-2">
                  <FaCheckCircle className="text-green-500 mt-1 flex-shrink-0" />
                  <span className="text-sm text-gray-300">
                    Restaurant guides
                  </span>
                </li>
              </ul>
            </div>

            <div className="group bg-gradient-to-b from-gray-800 to-gray-900 p-8 rounded-2xl border border-gray-700 hover:border-orange-500 transition-all duration-300 hover:transform hover:scale-105">
              <div className="bg-blue-500/20 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-500/30 transition-colors">
                <FaUsers className="text-3xl text-blue-500" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Community Support</h3>
              <p className="text-gray-400 mb-4">
                Join a motivating community with live classes, challenges, and
                expert coaches available 24/7.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <FaCheckCircle className="text-green-500 mt-1 flex-shrink-0" />
                  <span className="text-sm text-gray-300">
                    Live workout sessions
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <FaCheckCircle className="text-green-500 mt-1 flex-shrink-0" />
                  <span className="text-sm text-gray-300">
                    Monthly challenges
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <FaCheckCircle className="text-green-500 mt-1 flex-shrink-0" />
                  <span className="text-sm text-gray-300">
                    Expert Q&A sessions
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section
        id="programs"
        className="py-20 bg-gradient-to-b from-gray-900 to-black"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Popular <span className="text-orange-500">Programs</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Expertly designed programs for every fitness goal
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: BsLightningCharge,
                title: "HIIT Blast",
                duration: "4 weeks",
                level: "Intermediate",
                color: "orange",
              },
              {
                icon: MdTimer,
                title: "Strength Builder",
                duration: "12 weeks",
                level: "All Levels",
                color: "red",
              },
              {
                icon: MdTrendingUp,
                title: "Lean & Tone",
                duration: "8 weeks",
                level: "Beginner",
                color: "purple",
              },
              {
                icon: FaTrophy,
                title: "Athletic Performance",
                duration: "16 weeks",
                level: "Advanced",
                color: "blue",
              },
            ].map((program, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl bg-gradient-to-b from-gray-800 to-gray-900 p-6 border border-gray-700 hover:border-${program.color}-500 transition-all duration-300"
              >
                <div
                  className={`absolute top-0 right-0 w-32 h-32 bg-${program.color}-500/10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500`}
                ></div>
                <program.icon
                  className={`text-4xl text-${program.color}-500 mb-4`}
                />
                <h3 className="text-xl font-bold mb-2">{program.title}</h3>
                <div className="flex items-center gap-4 text-sm text-gray-400 mb-4">
                  <span className="flex items-center gap-1">
                    <FaClock /> {program.duration}
                  </span>
                  <span className="bg-gray-700 px-2 py-1 rounded text-gray-50">
                    {program.level}
                  </span>
                </div>
                <button className="text-orange-500 font-semibold hover:text-orange-400 transition-colors flex items-center gap-2">
                  Learn More <FaArrowRight className="text-sm" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-600/10 to-red-600/10"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Success <span className="text-orange-500">Stories</span>
            </h2>
            <p className="text-xl text-gray-300">
              Real people, real transformations
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-b from-gray-800 to-gray-900 rounded-3xl p-8 md:p-12 border border-gray-700 relative">
              <FaQuoteLeft className="text-6xl text-orange-500/20 absolute top-8 left-8" />

              <div className="relative z-10">
                <div className="flex justify-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} className="text-yellow-500 text-xl" />
                  ))}
                </div>

                <p className="text-xl md:text-2xl text-gray-300 text-center mb-8 italic">
                  "{testimonials[activeTestimonial].text}"
                </p>

                <div className="text-center">
                  <h3 className="text-xl font-bold">
                    {testimonials[activeTestimonial].name}
                  </h3>
                  <p className="text-orange-500">
                    {testimonials[activeTestimonial].role}
                  </p>
                </div>
              </div>

              {/* Testimonial Dots */}
              <div className="flex justify-center gap-2 mt-8">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveTestimonial(index)}
                    aria-label={`Show testimonial ${index + 1}`}
                    className="w-10 h-10 grid place-items-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400/80"
                  >
                    <span
                      aria-hidden="true"
                      className={`rounded-full transition-all duration-300 ${
                        index === activeTestimonial
                          ? "w-8 h-2 bg-orange-500"
                          : "w-2 h-2 bg-gray-500"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-600/20 to-red-600/20"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Start Your{" "}
            <span className="text-orange-500">Transformation</span>?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Join thousands who've already changed their lives. Your journey
            begins today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/login"
              className="group bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 px-8 py-4 rounded-full font-bold text-lg transform hover:scale-105 transition-all duration-300 shadow-2xl flex items-center justify-center"
            >
              Start Your Free Trial
              <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to=""
              className="bg-white/10 backdrop-blur-md hover:bg-white/20 px-8 py-4 rounded-full font-semibold transition-all duration-300 border border-white/20"
            >
              Talk to a Coach
            </Link>
          </div>
          <p className="mt-6 text-sm text-gray-400">
            No credit card required • Cancel anytime • 7-day money back
            guarantee
          </p>
        </div>
      </section>

      {/* Enhanced Footer */}
      <footer className="bg-black border-t border-gray-800 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <CiDumbbell className="text-4xl text-orange-500" />
                <span className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
                  FitLife
                </span>
              </div>
              <p className="text-gray-400 text-sm">
                Your complete fitness transformation partner. Start your journey
                today.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Programs</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>
                  <button
                    type="button"
                    className="hover:text-orange-500 transition-colors text-left"
                    onClick={() => {
                      const el = document.getElementById("programs");
                      el?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    Weight Loss
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    className="hover:text-orange-500 transition-colors text-left"
                    onClick={() => {
                      const el = document.getElementById("programs");
                      el?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    Muscle Building
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    className="hover:text-orange-500 transition-colors text-left"
                    onClick={() => {
                      const el = document.getElementById("programs");
                      el?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    Strength Training
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    className="hover:text-orange-500 transition-colors text-left"
                    onClick={() => {
                      const el = document.getElementById("programs");
                      el?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    Yoga & Flexibility
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Resources</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>
                  <button
                    type="button"
                    className="hover:text-orange-500 transition-colors text-left"
                    onClick={() => alert("Blog is coming soon.")}
                  >
                    Blog
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    className="hover:text-orange-500 transition-colors text-left"
                    onClick={() => alert("Nutrition guide is coming soon.")}
                  >
                    Nutrition Guide
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    className="hover:text-orange-500 transition-colors text-left"
                    onClick={() => alert("Exercise library is coming soon.")}
                  >
                    Exercise Library
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    className="hover:text-orange-500 transition-colors text-left"
                    onClick={() => {
                      const el = document.getElementById("testimonials");
                      el?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    Success Stories
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>
                  <button
                    type="button"
                    className="hover:text-orange-500 transition-colors text-left"
                    onClick={() => alert("About page is coming soon.")}
                  >
                    About Us
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    className="hover:text-orange-500 transition-colors text-left"
                    onClick={() => alert("Careers page is coming soon.")}
                  >
                    Careers
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    className="hover:text-orange-500 transition-colors text-left"
                    onClick={() => alert("Contact page is coming soon.")}
                  >
                    Contact
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    className="hover:text-orange-500 transition-colors text-left"
                    onClick={() => alert("Privacy policy is coming soon.")}
                  >
                    Privacy Policy
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
            <p>
              © 2025 FitLife. All rights reserved. Made with ❤️ for fitness
              enthusiasts
            </p>
          </div>
        </div>
      </footer>

      {/* Add custom CSS for animations */}
      <style>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        @keyframes float-delayed {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-15px);
          }
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }

        .animate-float-delayed {
          animation: float-delayed 3s ease-in-out infinite;
          animation-delay: 1s;
        }

        .animate-fade-in-up {
          animation: fadeInUp 1s ease-out;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .bg-grid-pattern {
          background-image:
            linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
            linear-gradient(
              90deg,
              rgba(255, 255, 255, 0.05) 1px,
              transparent 1px
            );
          background-size: 50px 50px;
        }
      `}</style>
    </div>
  );
}

export default LandingPage;
