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

function FatLossDiet() {
  const [selectedBudget, setSelectedBudget] = useState(1);
  const [completedMeals, setCompletedMeals] = useState([]);

  // Fat Loss Diet Plan Structure
  const dietPlan = {
    overview: {
      duration: "12 weeks",
      frequency: "Daily",
      level: "All Levels",
      goal: "Lose Weight",
      calorieDeficit: "500-750 cal deficit per day",
      estimatedCalories: "1500-1800 cal/day",
    },

    budgets: {
      "Budget 1": {
        name: "Low Budget Plan",
        dailyCost: "₹150-250",
        description: "Affordable fat loss meals with high fiber and protein",
        meals: [
          {
            id: 1,
            name: "Breakfast",
            time: "8:00 AM",
            items: [
              {
                id: 11,
                name: "Boiled Eggs (2 whole + 2 whites)",
                protein: "20g",
                calories: "140",
                cost: "₹15",
                description: "With black pepper and salt",
              },
              {
                id: 12,
                name: "Oats (50g) with Water",
                protein: "6.5g",
                calories: "190",
                cost: "₹8",
                description: "Cooked with vegetables, no sugar",
              },
            ],
            totalProtein: "26.5g",
            totalCalories: "330",
            totalCost: "₹23",
          },
          {
            id: 2,
            name: "Mid-Morning Snack",
            time: "11:00 AM",
            items: [
              {
                id: 21,
                name: "Cucumber + Tomato Salad",
                protein: "2g",
                calories: "30",
                cost: "₹10",
                description: "With lemon and black salt",
              },
              {
                id: 22,
                name: "Green Tea",
                protein: "0g",
                calories: "2",
                cost: "₹5",
                description: "No sugar, boosts metabolism",
              },
            ],
            totalProtein: "2g",
            totalCalories: "32",
            totalCost: "₹15",
          },
          {
            id: 3,
            name: "Lunch",
            time: "2:00 PM",
            items: [
              {
                id: 31,
                name: "Chicken Breast (150g)",
                protein: "46g",
                calories: "248",
                cost: "₹60",
                description: "Grilled or boiled, no oil",
              },
              {
                id: 32,
                name: "Brown Rice (100g)",
                protein: "2.5g",
                calories: "110",
                cost: "₹7",
                description: "Steamed, portion controlled",
              },
              {
                id: 33,
                name: "Dal (100g cooked)",
                protein: "7g",
                calories: "120",
                cost: "₹15",
                description: "Moong dal, no ghee",
              },
              {
                id: 34,
                name: "Steamed Vegetables",
                protein: "3g",
                calories: "50",
                cost: "₹15",
                description: "Broccoli, beans, carrots",
              },
            ],
            totalProtein: "58.5g",
            totalCalories: "528",
            totalCost: "₹97",
          },
          {
            id: 4,
            name: "Evening Snack",
            time: "5:00 PM",
            items: [
              {
                id: 41,
                name: "Roasted Chana (30g)",
                protein: "6g",
                calories: "100",
                cost: "₹10",
                description: "Dry roasted, no oil",
              },
            ],
            totalProtein: "6g",
            totalCalories: "100",
            totalCost: "₹10",
          },
          {
            id: 5,
            name: "Dinner",
            time: "7:30 PM",
            items: [
              {
                id: 51,
                name: "Paneer (100g)",
                protein: "18g",
                calories: "260",
                cost: "₹30",
                description: "Grilled or in salad",
              },
              {
                id: 52,
                name: "Roti (1 piece)",
                protein: "3g",
                calories: "80",
                cost: "₹3",
                description: "Whole wheat, small size",
              },
              {
                id: 53,
                name: "Green Salad",
                protein: "2g",
                calories: "40",
                cost: "₹12",
                description: "Cucumber, lettuce, onion",
              },
            ],
            totalProtein: "23g",
            totalCalories: "380",
            totalCost: "₹45",
          },
        ],
        dailyTotal: {
          protein: "116g",
          calories: "1370",
          cost: "₹190",
        },
      },
      "Budget 2": {
        name: "Mid Budget Plan",
        dailyCost: "₹300-450",
        description: "Balanced fat loss meals with variety and nutrients",
        meals: [
          {
            id: 1,
            name: "Breakfast",
            time: "8:00 AM",
            items: [
              {
                id: 11,
                name: "Egg Whites (6) + 1 Whole Egg",
                protein: "28g",
                calories: "120",
                cost: "₹25",
                description: "Scrambled with minimal oil",
              },
              {
                id: 12,
                name: "Oats (60g) with Skim Milk",
                protein: "8g",
                calories: "220",
                cost: "₹15",
                description: "With berries, no sugar",
              },
            ],
            totalProtein: "36g",
            totalCalories: "340",
            totalCost: "₹40",
          },
          {
            id: 2,
            name: "Mid-Morning Snack",
            time: "11:00 AM",
            items: [
              {
                id: 21,
                name: "Greek Yogurt (150g)",
                protein: "15g",
                calories: "80",
                cost: "₹45",
                description: "Low fat, with cucumber",
              },
              {
                id: 22,
                name: "Apple (1 medium)",
                protein: "0.5g",
                calories: "95",
                cost: "₹15",
                description: "High fiber, natural",
              },
            ],
            totalProtein: "15.5g",
            totalCalories: "175",
            totalCost: "₹60",
          },
          {
            id: 3,
            name: "Lunch",
            time: "2:00 PM",
            items: [
              {
                id: 31,
                name: "Grilled Chicken (180g)",
                protein: "55g",
                calories: "297",
                cost: "₹72",
                description: "With herbs, minimal oil",
              },
              {
                id: 32,
                name: "Quinoa (80g)",
                protein: "3g",
                calories: "118",
                cost: "₹20",
                description: "Cooked with vegetables",
              },
              {
                id: 33,
                name: "Steamed Vegetables",
                protein: "4g",
                calories: "60",
                cost: "₹25",
                description: "Broccoli, bell peppers, zucchini",
              },
              {
                id: 34,
                name: "Green Salad",
                protein: "2g",
                calories: "30",
                cost: "₹20",
                description: "With olive oil dressing",
              },
            ],
            totalProtein: "64g",
            totalCalories: "505",
            totalCost: "₹137",
          },
          {
            id: 4,
            name: "Evening Snack",
            time: "5:00 PM",
            items: [
              {
                id: 41,
                name: "Almonds (15g)",
                protein: "3g",
                calories: "90",
                cost: "₹12",
                description: "Raw, unsalted",
              },
              {
                id: 42,
                name: "Green Tea",
                protein: "0g",
                calories: "2",
                cost: "₹5",
                description: "Boosts metabolism",
              },
            ],
            totalProtein: "3g",
            totalCalories: "92",
            totalCost: "₹17",
          },
          {
            id: 5,
            name: "Dinner",
            time: "7:30 PM",
            items: [
              {
                id: 51,
                name: "Fish (150g) - Tilapia/Rohu",
                protein: "31g",
                calories: "200",
                cost: "₹80",
                description: "Grilled or steamed",
              },
              {
                id: 52,
                name: "Sweet Potato (100g)",
                protein: "2g",
                calories: "90",
                cost: "₹10",
                description: "Baked, no oil",
              },
              {
                id: 53,
                name: "Stir-fried Vegetables",
                protein: "3g",
                calories: "70",
                cost: "₹25",
                description: "Minimal oil, high fiber",
              },
            ],
            totalProtein: "36g",
            totalCalories: "360",
            totalCost: "₹115",
          },
        ],
        dailyTotal: {
          protein: "154.5g",
          calories: "1472",
          cost: "₹369",
        },
      },
      "Budget 3": {
        name: "High Budget Plan",
        dailyCost: "₹500-700",
        description: "Premium fat loss meals with optimal nutrition",
        meals: [
          {
            id: 1,
            name: "Breakfast",
            time: "8:00 AM",
            items: [
              {
                id: 11,
                name: "Egg Whites (8) + 1 Whole Egg",
                protein: "36g",
                calories: "140",
                cost: "₹40",
                description: "Omelet with vegetables, minimal cheese",
              },
              {
                id: 12,
                name: "Protein Oats (60g)",
                protein: "15g",
                calories: "250",
                cost: "₹60",
                description: "With protein powder and berries",
              },
            ],
            totalProtein: "51g",
            totalCalories: "390",
            totalCost: "₹100",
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
                calories: "104",
                cost: "₹60",
                description: "With berries and chia seeds",
              },
              {
                id: 22,
                name: "Green Tea + Lemon",
                protein: "0g",
                calories: "2",
                cost: "₹5",
                description: "Metabolism booster",
              },
            ],
            totalProtein: "20g",
            totalCalories: "106",
            totalCost: "₹65",
          },
          {
            id: 3,
            name: "Lunch",
            time: "2:00 PM",
            items: [
              {
                id: 31,
                name: "Grilled Salmon (150g)",
                protein: "31g",
                calories: "300",
                cost: "₹150",
                description: "With lemon and herbs",
              },
              {
                id: 32,
                name: "Quinoa (100g)",
                protein: "4g",
                calories: "148",
                cost: "₹25",
                description: "With vegetables",
              },
              {
                id: 33,
                name: "Asparagus/Broccoli",
                protein: "5g",
                calories: "60",
                cost: "₹40",
                description: "Steamed or roasted",
              },
              {
                id: 34,
                name: "Mixed Green Salad",
                protein: "3g",
                calories: "40",
                cost: "₹30",
                description: "With olive oil and vinegar",
              },
            ],
            totalProtein: "43g",
            totalCalories: "548",
            totalCost: "₹245",
          },
          {
            id: 4,
            name: "Evening Snack",
            time: "5:00 PM",
            items: [
              {
                id: 41,
                name: "Protein Shake (1 scoop)",
                protein: "25g",
                calories: "120",
                cost: "₹50",
                description: "Whey isolate with water",
              },
            ],
            totalProtein: "25g",
            totalCalories: "120",
            totalCost: "₹50",
          },
          {
            id: 5,
            name: "Dinner",
            time: "7:30 PM",
            items: [
              {
                id: 51,
                name: "Grilled Chicken Breast (200g)",
                protein: "62g",
                calories: "330",
                cost: "₹100",
                description: "With herbs, minimal oil",
              },
              {
                id: 52,
                name: "Sweet Potato (150g)",
                protein: "3g",
                calories: "135",
                cost: "₹15",
                description: "Baked",
              },
              {
                id: 53,
                name: "Steamed Vegetables",
                protein: "4g",
                calories: "80",
                cost: "₹30",
                description: "Mixed vegetables, high fiber",
              },
            ],
            totalProtein: "69g",
            totalCalories: "545",
            totalCost: "₹145",
          },
        ],
        dailyTotal: {
          protein: "208g",
          calories: "1709",
          cost: "₹605",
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
                Fat Loss Diet
              </h1>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300">
                Calorie-controlled meal plans for effective weight loss across
                all budgets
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
                Deficit
              </p>
              <p className="font-bold text-gray-900 dark:text-white text-xs">
                {dietPlan.overview.calorieDeficit}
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
            Fat Loss Tips
          </h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-blue-50 dark:bg-blue-900/20 p-3 sm:p-4 rounded-lg border border-blue-200 dark:border-blue-800">
              <h4 className="font-semibold text-blue-700 dark:text-blue-400 mb-2 text-sm sm:text-base">
                Calorie Deficit
              </h4>
              <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300">
                Maintain a 500-750 calorie deficit daily for sustainable weight
                loss of 0.5-1kg per week
              </p>
            </div>
            <div className="bg-green-50 dark:bg-green-900/20 p-3 sm:p-4 rounded-lg border border-green-200 dark:border-green-800">
              <h4 className="font-semibold text-green-700 dark:text-green-400 mb-2 text-sm sm:text-base">
                Portion Control
              </h4>
              <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300">
                Use smaller plates, measure portions, and eat slowly to
                recognize fullness signals
              </p>
            </div>
            <div className="bg-yellow-50 dark:bg-yellow-900/20 p-3 sm:p-4 rounded-lg border border-yellow-200 dark:border-yellow-800">
              <h4 className="font-semibold text-yellow-700 dark:text-yellow-400 mb-2 text-sm sm:text-base">
                High Protein
              </h4>
              <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300">
                Protein keeps you full longer, preserves muscle during weight
                loss, and boosts metabolism
              </p>
            </div>
            <div className="bg-purple-50 dark:bg-purple-900/20 p-3 sm:p-4 rounded-lg border border-purple-200 dark:border-purple-800">
              <h4 className="font-semibold text-purple-700 dark:text-purple-400 mb-2 text-sm sm:text-base">
                Stay Hydrated
              </h4>
              <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300">
                Drink 2-3 liters of water daily - sometimes thirst is mistaken
                for hunger
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FatLossDiet;
