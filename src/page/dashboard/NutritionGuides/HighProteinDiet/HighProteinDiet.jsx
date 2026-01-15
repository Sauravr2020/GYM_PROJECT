import React, { useState } from "react";
import {
  FaDumbbell,
  FaClock,
  FaFireAlt,
  FaCalendarAlt,
  FaAppleAlt,
  FaCheckCircle,
  FaInfoCircle,
} from "react-icons/fa";
import { MdRestaurant, MdFitnessCenter } from "react-icons/md";
import { BsLightningCharge } from "react-icons/bs";

function HighProteinDiet() {
  const [selectedBudget, setSelectedBudget] = useState(1);
  const [completedMeals, setCompletedMeals] = useState([]);

  // High Protein Diet Plan Structure
  const dietPlan = {
    overview: {
      duration: "12 weeks",
      frequency: "Daily",
      level: "All Levels",
      goal: "Build Muscle",
      proteinTarget: "1.6-2.2g per kg bodyweight",
      estimatedCalories: "2500-3000 cal/day",
    },

    budgets: {
      "Budget 1": {
        name: "Low Budget Plan",
        dailyCost: "₹200-300",
        description: "Affordable protein sources for muscle building",
        meals: [
          {
            id: 1,
            name: "Breakfast",
            time: "8:00 AM",
            items: [
              {
                id: 11,
                name: "Eggs (4 whole + 2 whites)",
                protein: "30g",
                calories: "280",
                cost: "₹25",
                description: "Scrambled or boiled with vegetables",
              },
              {
                id: 12,
                name: "Oats (100g)",
                protein: "13g",
                calories: "380",
                cost: "₹15",
                description: "Cooked with milk and banana",
              },
            ],
            totalProtein: "43g",
            totalCalories: "660",
            totalCost: "₹40",
          },
          {
            id: 2,
            name: "Mid-Morning Snack",
            time: "11:00 AM",
            items: [
              {
                id: 21,
                name: "Paneer (100g)",
                protein: "18g",
                calories: "260",
                cost: "₹30",
                description: "Cubed with spices or in salad",
              },
              {
                id: 22,
                name: "Peanuts (50g)",
                protein: "12g",
                calories: "280",
                cost: "₹20",
                description: "Roasted or raw",
              },
            ],
            totalProtein: "30g",
            totalCalories: "540",
            totalCost: "₹50",
          },
          {
            id: 3,
            name: "Lunch",
            time: "2:00 PM",
            items: [
              {
                id: 31,
                name: "Chicken Breast (200g)",
                protein: "62g",
                calories: "330",
                cost: "₹80",
                description: "Grilled or curry with rice",
              },
              {
                id: 32,
                name: "Brown Rice (150g)",
                protein: "4g",
                calories: "165",
                cost: "₹10",
                description: "Steamed or pulao style",
              },
              {
                id: 33,
                name: "Dal (100g cooked)",
                protein: "7g",
                calories: "120",
                cost: "₹15",
                description: "Any variety - moong, masoor, toor",
              },
            ],
            totalProtein: "73g",
            totalCalories: "615",
            totalCost: "₹105",
          },
          {
            id: 4,
            name: "Pre-Workout",
            time: "5:00 PM",
            items: [
              {
                id: 41,
                name: "Banana (1 large)",
                protein: "1.5g",
                calories: "120",
                cost: "₹5",
                description: "Quick energy source",
              },
            ],
            totalProtein: "1.5g",
            totalCalories: "120",
            totalCost: "₹5",
          },
          {
            id: 5,
            name: "Post-Workout",
            time: "7:00 PM",
            items: [
              {
                id: 51,
                name: "Whey Protein (1 scoop)",
                protein: "25g",
                calories: "120",
                cost: "₹50",
                description: "Mixed with water or milk",
              },
              {
                id: 52,
                name: "Banana (1 medium)",
                protein: "1g",
                calories: "90",
                cost: "₹5",
                description: "For quick carbs",
              },
            ],
            totalProtein: "26g",
            totalCalories: "210",
            totalCost: "₹55",
          },
          {
            id: 6,
            name: "Dinner",
            time: "9:00 PM",
            items: [
              {
                id: 61,
                name: "Egg Curry (3 eggs)",
                protein: "18g",
                calories: "240",
                cost: "₹30",
                description: "With roti or rice",
              },
              {
                id: 62,
                name: "Roti (2 pieces)",
                protein: "6g",
                calories: "160",
                cost: "₹5",
                description: "Whole wheat",
              },
              {
                id: 63,
                name: "Green Vegetables",
                protein: "3g",
                calories: "50",
                cost: "₹15",
                description: "Spinach, broccoli, or mixed",
              },
            ],
            totalProtein: "27g",
            totalCalories: "450",
            totalCost: "₹50",
          },
        ],
        dailyTotal: {
          protein: "200.5g",
          calories: "2595",
          cost: "₹305",
        },
      },
      "Budget 2": {
        name: "Mid Budget Plan",
        dailyCost: "₹400-600",
        description: "Balanced protein sources with variety",
        meals: [
          {
            id: 1,
            name: "Breakfast",
            time: "8:00 AM",
            items: [
              {
                id: 11,
                name: "Eggs (5 whole + 3 whites)",
                protein: "38g",
                calories: "350",
                cost: "₹35",
                description: "Omelet with vegetables and cheese",
              },
              {
                id: 12,
                name: "Oats (100g) with Milk",
                protein: "15g",
                calories: "420",
                cost: "₹20",
                description: "Cooked with fruits and nuts",
              },
            ],
            totalProtein: "53g",
            totalCalories: "770",
            totalCost: "₹55",
          },
          {
            id: 2,
            name: "Mid-Morning Snack",
            time: "11:00 AM",
            items: [
              {
                id: 21,
                name: "Greek Yogurt (200g)",
                protein: "20g",
                calories: "130",
                cost: "₹60",
                description: "With berries and honey",
              },
              {
                id: 22,
                name: "Almonds (30g)",
                protein: "6g",
                calories: "180",
                cost: "₹25",
                description: "Raw or roasted",
              },
            ],
            totalProtein: "26g",
            totalCalories: "310",
            totalCost: "₹85",
          },
          {
            id: 3,
            name: "Lunch",
            time: "2:00 PM",
            items: [
              {
                id: 31,
                name: "Chicken Breast (250g)",
                protein: "77g",
                calories: "412",
                cost: "₹100",
                description: "Grilled with herbs and spices",
              },
              {
                id: 32,
                name: "Quinoa (150g)",
                protein: "6g",
                calories: "222",
                cost: "₹40",
                description: "Cooked with vegetables",
              },
              {
                id: 33,
                name: "Mixed Vegetables",
                protein: "4g",
                calories: "80",
                cost: "₹30",
                description: "Steamed or stir-fried",
              },
            ],
            totalProtein: "87g",
            totalCalories: "714",
            totalCost: "₹170",
          },
          {
            id: 4,
            name: "Pre-Workout",
            time: "5:00 PM",
            items: [
              {
                id: 41,
                name: "Banana + Dates (2)",
                protein: "2g",
                calories: "180",
                cost: "₹10",
                description: "Natural energy boost",
              },
            ],
            totalProtein: "2g",
            totalCalories: "180",
            totalCost: "₹10",
          },
          {
            id: 5,
            name: "Post-Workout",
            time: "7:00 PM",
            items: [
              {
                id: 51,
                name: "Whey Protein (1.5 scoop)",
                protein: "37g",
                calories: "180",
                cost: "₹75",
                description: "With milk and banana",
              },
            ],
            totalProtein: "37g",
            totalCalories: "180",
            totalCost: "₹75",
          },
          {
            id: 6,
            name: "Dinner",
            time: "9:00 PM",
            items: [
              {
                id: 61,
                name: "Fish (200g) - Salmon/Tuna",
                protein: "42g",
                calories: "250",
                cost: "₹150",
                description: "Grilled or baked",
              },
              {
                id: 62,
                name: "Sweet Potato (200g)",
                protein: "4g",
                calories: "180",
                cost: "₹20",
                description: "Baked or boiled",
              },
              {
                id: 63,
                name: "Green Salad",
                protein: "2g",
                calories: "30",
                cost: "₹25",
                description: "Mixed greens with olive oil",
              },
            ],
            totalProtein: "48g",
            totalCalories: "460",
            totalCost: "₹195",
          },
        ],
        dailyTotal: {
          protein: "253g",
          calories: "2614",
          cost: "₹590",
        },
      },
      "Budget 3": {
        name: "High Budget Plan",
        dailyCost: "₹700-1000",
        description: "Premium protein sources for optimal results",
        meals: [
          {
            id: 1,
            name: "Breakfast",
            time: "8:00 AM",
            items: [
              {
                id: 11,
                name: "Eggs (6 whole + 4 whites)",
                protein: "50g",
                calories: "420",
                cost: "₹50",
                description: "Scrambled with vegetables and cheese",
              },
              {
                id: 12,
                name: "Protein Pancakes",
                protein: "25g",
                calories: "350",
                cost: "₹80",
                description: "Made with protein powder and oats",
              },
            ],
            totalProtein: "75g",
            totalCalories: "770",
            totalCost: "₹130",
          },
          {
            id: 2,
            name: "Mid-Morning Snack",
            time: "11:00 AM",
            items: [
              {
                id: 21,
                name: "Greek Yogurt (250g)",
                protein: "25g",
                calories: "162",
                cost: "₹75",
                description: "With berries, nuts, and honey",
              },
              {
                id: 22,
                name: "Protein Bar",
                protein: "20g",
                calories: "250",
                cost: "₹100",
                description: "High-quality protein bar",
              },
            ],
            totalProtein: "45g",
            totalCalories: "412",
            totalCost: "₹175",
          },
          {
            id: 3,
            name: "Lunch",
            time: "2:00 PM",
            items: [
              {
                id: 31,
                name: "Lean Beef/Steak (250g)",
                protein: "62g",
                calories: "450",
                cost: "₹300",
                description: "Grilled with herbs",
              },
              {
                id: 32,
                name: "Quinoa (200g)",
                protein: "8g",
                calories: "296",
                cost: "₹50",
                description: "With vegetables and olive oil",
              },
              {
                id: 33,
                name: "Asparagus/Broccoli",
                protein: "5g",
                calories: "60",
                cost: "₹40",
                description: "Steamed or roasted",
              },
            ],
            totalProtein: "75g",
            totalCalories: "806",
            totalCost: "₹390",
          },
          {
            id: 4,
            name: "Pre-Workout",
            time: "5:00 PM",
            items: [
              {
                id: 41,
                name: "BCAA Drink",
                protein: "10g",
                calories: "40",
                cost: "₹60",
                description: "With electrolytes",
              },
            ],
            totalProtein: "10g",
            totalCalories: "40",
            totalCost: "₹60",
          },
          {
            id: 5,
            name: "Post-Workout",
            time: "7:00 PM",
            items: [
              {
                id: 51,
                name: "Whey Protein (2 scoops)",
                protein: "50g",
                calories: "240",
                cost: "₹100",
                description: "With milk and fruits",
              },
              {
                id: 52,
                name: "Creatine (5g)",
                protein: "0g",
                calories: "0",
                cost: "₹20",
                description: "For strength and recovery",
              },
            ],
            totalProtein: "50g",
            totalCalories: "240",
            totalCost: "₹120",
          },
          {
            id: 6,
            name: "Dinner",
            time: "9:00 PM",
            items: [
              {
                id: 61,
                name: "Salmon (250g)",
                protein: "52g",
                calories: "500",
                cost: "₹250",
                description: "Grilled with lemon and herbs",
              },
              {
                id: 62,
                name: "Sweet Potato (250g)",
                protein: "5g",
                calories: "225",
                cost: "₹25",
                description: "Baked with olive oil",
              },
              {
                id: 63,
                name: "Mixed Vegetables",
                protein: "4g",
                calories: "80",
                cost: "₹30",
                description: "Steamed or roasted",
              },
            ],
            totalProtein: "61g",
            totalCalories: "805",
            totalCost: "₹305",
          },
        ],
        dailyTotal: {
          protein: "316g",
          calories: "3073",
          cost: "₹1180",
        },
      },
    },
  };

  const handleMealComplete = (mealId) => {
    if (completedMeals.includes(mealId)) {
      setCompletedMeals(completedMeals.filter((id) => id !== mealId));
    } else {
      setCompletedMeals([...completedMeals, mealId]);
    }
  };

  const currentBudget = dietPlan.budgets[`Budget ${selectedBudget}`];

  return (
    <div className="min-h-screen">
      {/* Header Section */}
      <div className="mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 sm:p-6 mb-4 sm:mb-6">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
                High Protein Diet
              </h1>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300">
                Optimized meal plans for muscle building across all budgets
              </p>
            </div>
            <button className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-red-600 transition-all flex items-center gap-2 text-sm sm:text-base w-full sm:w-auto justify-center">
              <FaAppleAlt /> Start Meal Plan
            </button>
          </div>

          {/* Program Overview Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mt-4 sm:mt-6">
            <div className="bg-orange-50 dark:bg-orange-900/20 p-2 sm:p-3 rounded-lg border border-orange-200 dark:border-orange-800">
              <FaCalendarAlt className="text-orange-500 mb-1 text-sm sm:text-base" />
              <p className="text-xs text-gray-600 dark:text-gray-400">
                Duration
              </p>
              <p className="font-bold text-gray-900 dark:text-white text-xs sm:text-sm">
                {dietPlan.overview.duration}
              </p>
            </div>
            <div className="bg-blue-50 dark:bg-blue-900/20 p-2 sm:p-3 rounded-lg border border-blue-200 dark:border-blue-800">
              <MdRestaurant className="text-blue-500 mb-1 text-sm sm:text-base" />
              <p className="text-xs text-gray-600 dark:text-gray-400">
                Frequency
              </p>
              <p className="font-bold text-gray-900 dark:text-white text-xs sm:text-sm">
                {dietPlan.overview.frequency}
              </p>
            </div>
            <div className="bg-green-50 dark:bg-green-900/20 p-2 sm:p-3 rounded-lg border border-green-200 dark:border-green-800">
              <BsLightningCharge className="text-green-500 mb-1 text-sm sm:text-base" />
              <p className="text-xs text-gray-600 dark:text-gray-400">Level</p>
              <p className="font-bold text-gray-900 dark:text-white text-xs sm:text-sm">
                {dietPlan.overview.level}
              </p>
            </div>
            <div className="bg-purple-50 dark:bg-purple-900/20 p-2 sm:p-3 rounded-lg border border-purple-200 dark:border-purple-800">
              <FaDumbbell className="text-purple-500 mb-1 text-sm sm:text-base" />
              <p className="text-xs text-gray-600 dark:text-gray-400">Goal</p>
              <p className="font-bold text-gray-900 dark:text-white text-xs sm:text-sm">
                {dietPlan.overview.goal}
              </p>
            </div>
            <div className="bg-red-50 dark:bg-red-900/20 p-2 sm:p-3 rounded-lg border border-red-200 dark:border-red-800">
              <FaFireAlt className="text-red-500 mb-1 text-sm sm:text-base" />
              <p className="text-xs text-gray-600 dark:text-gray-400">
                Protein
              </p>
              <p className="font-bold text-gray-900 dark:text-white text-xs">
                {dietPlan.overview.proteinTarget}
              </p>
            </div>
            <div className="bg-yellow-50 dark:bg-yellow-900/20 p-2 sm:p-3 rounded-lg border border-yellow-200 dark:border-yellow-800">
              <FaClock className="text-yellow-500 mb-1 text-sm sm:text-base" />
              <p className="text-xs text-gray-600 dark:text-gray-400">
                Calories
              </p>
              <p className="font-bold text-gray-900 dark:text-white text-xs">
                {dietPlan.overview.estimatedCalories}
              </p>
            </div>
          </div>
        </div>

        {/* Budget Selection Tabs */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 sm:p-6 mb-4 sm:mb-6">
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 mb-4 sm:mb-6">
            <button
              onClick={() => setSelectedBudget(1)}
              className={`px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-semibold transition-all text-sm sm:text-base ${
                selectedBudget === 1
                  ? "bg-gradient-to-r from-orange-500 to-red-500 text-white"
                  : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
              }`}
            >
              Low Budget
            </button>
            <button
              onClick={() => setSelectedBudget(2)}
              className={`px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-semibold transition-all text-sm sm:text-base ${
                selectedBudget === 2
                  ? "bg-gradient-to-r from-orange-500 to-red-500 text-white"
                  : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
              }`}
            >
              Mid Budget
            </button>
            <button
              onClick={() => setSelectedBudget(3)}
              className={`px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-semibold transition-all text-sm sm:text-base ${
                selectedBudget === 3
                  ? "bg-gradient-to-r from-orange-500 to-red-500 text-white"
                  : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
              }`}
            >
              High Budget
            </button>
          </div>

          {/* Budget Info */}
          <div className="mb-4 sm:mb-6 p-3 sm:p-4 bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/30 dark:to-red-900/30 rounded-lg border border-orange-200 dark:border-orange-800">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0">
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                  {currentBudget.name}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300">
                  {currentBudget.description}
                </p>
              </div>
              <div className="text-left sm:text-right w-full sm:w-auto">
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                  Daily Cost
                </p>
                <p className="text-xl sm:text-2xl font-bold text-orange-600 dark:text-orange-400">
                  {currentBudget.dailyCost}
                </p>
              </div>
            </div>
          </div>

          {/* Meal Plan */}
          <div>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0 mb-4">
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                Daily Meal Plan
              </h3>
              <span className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-3 py-1 rounded-full text-xs sm:text-sm font-semibold">
                {completedMeals.length}/{currentBudget.meals.length} Meals
              </span>
            </div>

            {/* Meals List */}
            <div className="space-y-4">
              {currentBudget.meals.map((meal) => (
                <div
                  key={meal.id}
                  className={`border rounded-lg p-3 sm:p-4 transition-all ${
                    completedMeals.includes(meal.id)
                      ? "bg-green-50 dark:bg-green-900/20 border-green-300 dark:border-green-700"
                      : "bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:border-orange-300 dark:hover:border-orange-600"
                  }`}
                >
                  <div className="flex flex-col sm:flex-row items-start justify-between gap-3 mb-3">
                    <div className="flex-1 w-full">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-2">
                        <h4 className="font-bold text-gray-900 dark:text-white text-base sm:text-lg">
                          {meal.name}
                        </h4>
                        <span className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                          {meal.time}
                        </span>
                      </div>

                      {/* Meal Items */}
                      <div className="space-y-2 mb-3">
                        {meal.items.map((item) => (
                          <div
                            key={item.id}
                            className="bg-gray-50 dark:bg-gray-700 rounded-lg p-2 sm:p-3 border border-gray-100 dark:border-gray-600"
                          >
                            <div className="flex flex-col sm:flex-row justify-between items-start gap-2">
                              <div className="flex-1 w-full">
                                <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-1">
                                  <h5 className="font-semibold text-gray-900 dark:text-white text-sm sm:text-base">
                                    {item.name}
                                  </h5>
                                  <span className="text-xs bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 px-2 py-0.5 rounded w-fit">
                                    {item.protein} protein
                                  </span>
                                </div>
                                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 mb-1">
                                  {item.description}
                                </p>
                                <div className="flex flex-wrap gap-3 sm:gap-4 text-xs text-gray-500 dark:text-gray-400">
                                  <span>🔥 {item.calories} cal</span>
                                  <span>💰 {item.cost}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Meal Summary */}
                      <div className="flex flex-wrap gap-3 sm:gap-4 text-xs sm:text-sm font-semibold">
                        <span className="text-orange-600 dark:text-orange-400">
                          Protein: {meal.totalProtein}
                        </span>
                        <span className="text-red-600 dark:text-red-400">
                          Calories: {meal.totalCalories}
                        </span>
                        <span className="text-green-600 dark:text-green-400">
                          Cost: {meal.totalCost}
                        </span>
                      </div>
                    </div>

                    <div className="self-start sm:self-center sm:ml-4">
                      <button
                        onClick={() => handleMealComplete(meal.id)}
                        className={`p-2 rounded-lg transition-all ${
                          completedMeals.includes(meal.id)
                            ? "bg-green-500 text-white"
                            : "bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-600 dark:text-gray-300"
                        }`}
                      >
                        <FaCheckCircle className="text-lg sm:text-xl" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Daily Total */}
            <div className="mt-4 sm:mt-6 p-3 sm:p-4 bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/30 dark:to-red-900/30 rounded-lg border border-orange-200 dark:border-orange-800">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0">
                <span className="font-semibold text-gray-700 dark:text-gray-300 text-base sm:text-lg">
                  Daily Total:
                </span>
                <div className="flex gap-4 sm:gap-6 w-full sm:w-auto justify-between sm:justify-start">
                  <div className="text-center">
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Protein
                    </p>
                    <p className="text-base sm:text-lg font-bold text-orange-600 dark:text-orange-400">
                      {currentBudget.dailyTotal.protein}
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Calories
                    </p>
                    <p className="text-base sm:text-lg font-bold text-red-600 dark:text-red-400">
                      {currentBudget.dailyTotal.calories}
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Daily Cost
                    </p>
                    <p className="text-base sm:text-lg font-bold text-green-600 dark:text-green-400">
                      {currentBudget.dailyTotal.cost}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tips Section */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 sm:p-6">
          <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-4">
            Nutrition Tips
          </h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-blue-50 dark:bg-blue-900/20 p-3 sm:p-4 rounded-lg border border-blue-200 dark:border-blue-800">
              <h4 className="font-semibold text-blue-700 dark:text-blue-400 mb-2 text-sm sm:text-base">
                Protein Timing
              </h4>
              <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300">
                Distribute protein evenly throughout the day - aim for 20-40g
                per meal for optimal muscle protein synthesis
              </p>
            </div>
            <div className="bg-green-50 dark:bg-green-900/20 p-3 sm:p-4 rounded-lg border border-green-200 dark:border-green-800">
              <h4 className="font-semibold text-green-700 dark:text-green-400 mb-2 text-sm sm:text-base">
                Hydration
              </h4>
              <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300">
                Drink 3-4 liters of water daily - essential for protein
                synthesis and muscle recovery
              </p>
            </div>
            <div className="bg-yellow-50 dark:bg-yellow-900/20 p-3 sm:p-4 rounded-lg border border-yellow-200 dark:border-yellow-800">
              <h4 className="font-semibold text-yellow-700 dark:text-yellow-400 mb-2 text-sm sm:text-base">
                Meal Prep
              </h4>
              <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300">
                Prepare meals in advance to stay consistent and save time -
                batch cooking is your friend
              </p>
            </div>
            <div className="bg-purple-50 dark:bg-purple-900/20 p-3 sm:p-4 rounded-lg border border-purple-200 dark:border-purple-800">
              <h4 className="font-semibold text-purple-700 dark:text-purple-400 mb-2 text-sm sm:text-base">
                Supplements
              </h4>
              <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300">
                Whey protein, creatine, and BCAAs can help but whole foods
                should be your primary protein source
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HighProteinDiet;
