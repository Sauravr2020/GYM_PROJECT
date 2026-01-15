import React, { useState } from "react";
import {
  FaQuestionCircle,
  FaEnvelope,
  FaPhone,
  FaSearch,
  FaChevronDown,
  FaChevronUp,
  FaBook,
  FaHeadset,
  FaInfoCircle,
  FaDumbbell,
  FaAppleAlt,
  FaChartLine,
  FaUser,
  FaWhatsapp,
} from "react-icons/fa";

function HelpCenter() {
  const [searchQuery, setSearchQuery] = useState("");
  const [openFaq, setOpenFaq] = useState(null);

  const faqCategories = [
    {
      category: "Getting Started",
      icon: <FaBook className="text-orange-500" />,
      faqs: [
        {
          question: "How do I start my first workout?",
          answer:
            "Navigate to Workout Plans in the sidebar, choose a program like Beginner Full Body, and click 'Start Today's Workout'. Follow the exercise instructions and mark them as complete as you finish.",
        },
        {
          question: "How do I track my progress?",
          answer:
            "Use the Body Metrics section to record measurements and the Performance Stats section to track your strength gains. Update these regularly to monitor your progress.",
        },
        {
          question: "Can I customize my workout plan?",
          answer:
            "Currently, we offer pre-designed workout plans. You can choose from Beginner Full Body, PPL, or Fat Loss HIIT based on your fitness goals.",
        },
      ],
    },
    {
      category: "Workout Plans",
      icon: <FaDumbbell className="text-blue-500" />,
      faqs: [
        {
          question: "What's the difference between Beginner Full Body and PPL?",
          answer:
            "Beginner Full Body is for beginners with 3 workouts per week focusing on full body. PPL (Push Pull Legs) is advanced with 6 workouts per week, targeting specific muscle groups each day.",
        },
        {
          question: "How long should I follow a workout plan?",
          answer:
            "Most plans are designed for 8-12 weeks. After completing a plan, you can progress to a more advanced program or repeat the same plan with increased weights.",
        },
        {
          question: "What if I miss a workout?",
          answer:
            "Don't worry! Just continue with the next scheduled workout. Consistency is more important than perfection. Try to maintain at least 80% adherence to your plan.",
        },
      ],
    },
    {
      category: "Nutrition",
      icon: <FaAppleAlt className="text-green-500" />,
      faqs: [
        {
          question: "How do I choose the right diet plan?",
          answer:
            "Select High Protein Diet for muscle gain or Fat Loss Diet for weight loss. Each plan has three budget options (Low, Mid, High) to suit your needs.",
        },
        {
          question: "Can I modify the meal plans?",
          answer:
            "Yes! The meal plans are guidelines. You can substitute foods with similar nutritional values. Focus on maintaining the same protein and calorie targets.",
        },
        {
          question: "Do I need to track calories exactly?",
          answer:
            "Aim for accuracy but don't obsess. Being within 50-100 calories of your target is fine. Focus more on consistency and protein intake.",
        },
      ],
    },
    {
      category: "Progress Tracking",
      icon: <FaChartLine className="text-purple-500" />,
      faqs: [
        {
          question: "How often should I record body metrics?",
          answer:
            "We recommend weekly measurements. Measure at the same time of day (morning is best) for consistency. Track weight, body fat, and measurements.",
        },
        {
          question: "What's a Personal Record (PR)?",
          answer:
            "A PR is your best performance for a specific exercise. The system automatically tracks your highest weight lifted for each exercise.",
        },
        {
          question: "How do I edit or delete old records?",
          answer:
            "Click the edit or delete icon next to any record in the Body Metrics or Performance Stats sections. Changes are saved automatically.",
        },
      ],
    },
    {
      category: "Account & Settings",
      icon: <FaUser className="text-red-500" />,
      faqs: [
        {
          question: "How do I change my password?",
          answer:
            "Go to Settings > Security tab. Enter your current password and new password. Make sure your new password is strong and unique.",
        },
        {
          question: "Can I change my email address?",
          answer:
            "Yes, you can update your email in Settings > Profile tab. Your email is used for login and notifications.",
        },
        {
          question: "How do I delete my account?",
          answer:
            "Go to Settings > Security tab > Danger Zone. Click 'Delete Account' and confirm. This action cannot be undone and will remove all your data.",
        },
      ],
    },
  ];

  const contactMethods = [
    {
      icon: <FaEnvelope className="text-2xl text-orange-500" />,
      title: "Email Support",
      description: "Get help via email",
      contact: "sauravrajputsks@gmail.com",
      action: "Send Email",
      onClick: () => {
        const email = "sauravrajputsks@gmail.com";
        const subject = encodeURIComponent("Help Request - FitLife Support");
        const body = encodeURIComponent(
          "Hello FitLife Support Team,\n\nI need help with:"
        );
        window.open(
          `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${subject}&body=${body}`,
          "_blank"
        );
      },
    },
    {
      icon: <FaPhone className="text-2xl text-blue-500" />,
      title: "Phone Support",
      description: "Call us for immediate assistance",
      contact: "+91 9128078815",
      action: "Call Now",
      onClick: () => {
        window.location.href = "tel:+919128078815";
      },
    },
    {
      icon: <FaWhatsapp className="text-2xl text-green-500" />,
      title: "WhatsApp Support",
      description: "Chat with us on WhatsApp",
      contact: "+91 9128078815",
      action: "Chat on WhatsApp",
      onClick: () => {
        window.open("https://wa.me/919128078815", "_blank");
      },
    },
  ];

  const toggleFaq = (categoryIndex, faqIndex) => {
    const key = `${categoryIndex}-${faqIndex}`;
    setOpenFaq(openFaq === key ? null : key);
  };

  const filteredFaqs = faqCategories
    .map((category) => ({
      ...category,
      faqs: category.faqs.filter(
        (faq) =>
          faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
          faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
      ),
    }))
    .filter((category) => category.faqs.length > 0);

  return (
    <div className="min-h-screen">
      <div className="mx-auto">
        {/* Header Section */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 sm:p-6 mb-4 sm:mb-6">
          <div className="text-center">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Help & Support Center
            </h1>
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 mb-4 sm:mb-6">
              Find answers to common questions or get in touch with our support
              team
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500" />
                <input
                  type="text"
                  placeholder="Search for help..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-gray-200 dark:border-gray-700 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-1 focus:ring-orange-500 focus:border-transparent placeholder-gray-400 dark:placeholder-gray-500"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Contact Methods */}
        <div className="grid md:grid-cols-3 gap-4 sm:gap-6 mb-4 sm:mb-6">
          {contactMethods.map((method, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 sm:p-6 text-center hover:border-orange-300 dark:hover:border-orange-600 transition-colors"
            >
              <div className="flex justify-center mb-4">{method.icon}</div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-2">
                {method.title}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                {method.description}
              </p>
              <p className="text-orange-600 dark:text-orange-400 font-semibold mb-4">
                {method.contact}
              </p>
              <button
                onClick={method.onClick}
                className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded-lg font-semibold hover:from-orange-600 hover:to-red-600 transition-all"
              >
                {method.action}
              </button>
            </div>
          ))}
        </div>

        {/* FAQ Sections */}
        <div className="space-y-4 sm:space-y-6">
          {filteredFaqs.map((category, categoryIndex) => (
            <div
              key={categoryIndex}
              className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 sm:p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xl sm:text-2xl">{category.icon}</span>
                <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                  {category.category}
                </h2>
              </div>

              <div className="space-y-3">
                {category.faqs.map((faq, faqIndex) => {
                  const isOpen = openFaq === `${categoryIndex}-${faqIndex}`;
                  return (
                    <div
                      key={faqIndex}
                      className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden"
                    >
                      <button
                        onClick={() => toggleFaq(categoryIndex, faqIndex)}
                        className="w-full flex items-center justify-between p-3 sm:p-4 text-left hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                      >
                        <span className="font-semibold text-gray-900 dark:text-white pr-4 text-sm sm:text-base">
                          {faq.question}
                        </span>
                        {isOpen ? (
                          <FaChevronUp className="text-orange-500 dark:text-orange-400 flex-shrink-0" />
                        ) : (
                          <FaChevronDown className="text-gray-400 dark:text-gray-500 flex-shrink-0" />
                        )}
                      </button>
                      {isOpen && (
                        <div className="px-3 sm:px-4 pb-3 sm:pb-4 text-gray-600 dark:text-gray-300 text-sm animate-fadeIn">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Quick Links */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 sm:p-6 mt-4 sm:mt-6">
          <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-4">
            Quick Links
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-3 sm:p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-orange-300 dark:hover:border-orange-600 transition-colors">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2 text-sm sm:text-base">
                <FaInfoCircle className="inline mr-2 text-orange-500" />
                Getting Started Guide
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                Learn the basics of using FitLife to achieve your fitness goals
              </p>
            </div>
            <div className="p-3 sm:p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-orange-300 dark:hover:border-orange-600 transition-colors">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2 text-sm sm:text-base">
                <FaBook className="inline mr-2 text-blue-500" />
                Workout Tips & Tricks
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                Expert advice to maximize your workout effectiveness
              </p>
            </div>
            <div className="p-3 sm:p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-orange-300 dark:hover:border-orange-600 transition-colors">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2 text-sm sm:text-base">
                <FaChartLine className="inline mr-2 text-green-500" />
                Progress Tracking Guide
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                How to effectively track and measure your fitness progress
              </p>
            </div>
            <div className="p-3 sm:p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-orange-300 dark:hover:border-orange-600 transition-colors">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2 text-sm sm:text-base">
                <FaQuestionCircle className="inline mr-2 text-purple-500" />
                Troubleshooting
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                Common issues and their solutions
              </p>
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
      </div>
    </div>
  );
}

export default HelpCenter;
