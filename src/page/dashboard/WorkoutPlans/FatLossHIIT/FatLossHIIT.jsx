import React, { useState } from "react";
import {
  FaDumbbell,
  FaClock,
  FaFireAlt,
  FaCalendarAlt,
  FaPlay,
  FaCheckCircle,
  FaInfoCircle,
} from "react-icons/fa";
import { MdTimer, MdFitnessCenter } from "react-icons/md";
import { BsLightningCharge } from "react-icons/bs";

function FatLossHIIT() {
  const [selectedDay, setSelectedDay] = useState(1);
  const [completedExercises, setCompletedExercises] = useState([]);

  // HIIT Workout Plan Structure
  const workoutPlan = {
    overview: {
      duration: "8 weeks",
      frequency: "4-5x per week",
      level: "Intermediate",
      goal: "Burn Fat Fast",
      restDays: "Active rest between sessions",
      estimatedTime: "20-30 min per session",
    },

    weeklySchedule: [
      { day: "Monday", workout: "Full Body HIIT", active: true },
      { day: "Tuesday", workout: "Cardio HIIT", active: true },
      { day: "Wednesday", workout: "Rest / Light Walk", active: false },
      { day: "Thursday", workout: "Full Body HIIT", active: true },
      { day: "Friday", workout: "Cardio HIIT", active: true },
      { day: "Saturday", workout: "Core HIIT", active: true },
      { day: "Sunday", workout: "Rest", active: false },
    ],

    workouts: {
      "Day 1": {
        name: "Full Body HIIT Blast",
        warmup: "5 min light jogging + dynamic stretches",
        exercises: [
          {
            id: 1,
            name: "Burpees",
            sets: 4,
            reps: "30 sec work / 30 sec rest",
            rest: "30 sec",
            muscleGroups: ["Full Body", "Cardio"],
            difficulty: "Compound",
            tips: "Explosive jump at top, land softly, maintain pace",
            videoUrl: "#",
            calories: 15,
          },
          {
            id: 2,
            name: "Mountain Climbers",
            sets: 4,
            reps: "30 sec work / 30 sec rest",
            rest: "30 sec",
            muscleGroups: ["Core", "Cardio"],
            difficulty: "Compound",
            tips: "Keep hips level, fast alternating legs",
            videoUrl: "#",
            calories: 12,
          },
          {
            id: 3,
            name: "Jump Squats",
            sets: 4,
            reps: "30 sec work / 30 sec rest",
            rest: "30 sec",
            muscleGroups: ["Legs", "Glutes"],
            difficulty: "Compound",
            tips: "Land softly, full squat depth, explosive jump",
            videoUrl: "#",
            calories: 14,
          },
          {
            id: 4,
            name: "Push-ups",
            sets: 4,
            reps: "30 sec work / 30 sec rest",
            rest: "30 sec",
            muscleGroups: ["Chest", "Triceps", "Shoulders"],
            difficulty: "Compound",
            tips: "Full range of motion, keep core tight",
            videoUrl: "#",
            calories: 10,
          },
          {
            id: 5,
            name: "High Knees",
            sets: 4,
            reps: "30 sec work / 30 sec rest",
            rest: "30 sec",
            muscleGroups: ["Cardio", "Legs"],
            difficulty: "Cardio",
            tips: "Knees to chest height, fast pace, pump arms",
            videoUrl: "#",
            calories: 12,
          },
          {
            id: 6,
            name: "Plank Jacks",
            sets: 4,
            reps: "30 sec work / 30 sec rest",
            rest: "30 sec",
            muscleGroups: ["Core", "Cardio"],
            difficulty: "Compound",
            tips: "Maintain plank position, jump feet in and out",
            videoUrl: "#",
            calories: 11,
          },
        ],
        cooldown: "5 min walking + stretching",
        totalCalories: 74,
      },
      "Day 2": {
        name: "Cardio HIIT Circuit",
        warmup: "5 min light jogging + leg swings",
        exercises: [
          {
            id: 7,
            name: "Sprint Intervals",
            sets: 6,
            reps: "20 sec sprint / 40 sec walk",
            rest: "40 sec",
            muscleGroups: ["Cardio", "Legs"],
            difficulty: "Cardio",
            tips: "Maximum effort sprint, controlled recovery walk",
            videoUrl: "#",
            calories: 18,
          },
          {
            id: 8,
            name: "Jumping Jacks",
            sets: 4,
            reps: "30 sec work / 30 sec rest",
            rest: "30 sec",
            muscleGroups: ["Cardio", "Full Body"],
            difficulty: "Cardio",
            tips: "Full arm extension, land on balls of feet",
            videoUrl: "#",
            calories: 10,
          },
          {
            id: 9,
            name: "Butt Kicks",
            sets: 4,
            reps: "30 sec work / 30 sec rest",
            rest: "30 sec",
            muscleGroups: ["Cardio", "Hamstrings"],
            difficulty: "Cardio",
            tips: "Heels to glutes, fast pace, stay on toes",
            videoUrl: "#",
            calories: 9,
          },
          {
            id: 10,
            name: "Skater Jumps",
            sets: 4,
            reps: "30 sec work / 30 sec rest",
            rest: "30 sec",
            muscleGroups: ["Legs", "Cardio"],
            difficulty: "Compound",
            tips: "Side to side movement, land on one foot, balance",
            videoUrl: "#",
            calories: 12,
          },
          {
            id: 11,
            name: "Box Jumps / Step-ups",
            sets: 4,
            reps: "30 sec work / 30 sec rest",
            rest: "30 sec",
            muscleGroups: ["Legs", "Glutes"],
            difficulty: "Compound",
            tips: "Land softly, full extension at top, controlled descent",
            videoUrl: "#",
            calories: 13,
          },
          {
            id: 12,
            name: "Star Jumps",
            sets: 4,
            reps: "30 sec work / 30 sec rest",
            rest: "30 sec",
            muscleGroups: ["Cardio", "Full Body"],
            difficulty: "Cardio",
            tips: "Explosive jump, spread arms and legs wide",
            videoUrl: "#",
            calories: 11,
          },
        ],
        cooldown: "5 min walking + stretching",
        totalCalories: 73,
      },
      "Day 3": {
        name: "Core HIIT Power",
        warmup: "5 min light movement + core activation",
        exercises: [
          {
            id: 13,
            name: "Bicycle Crunches",
            sets: 4,
            reps: "30 sec work / 30 sec rest",
            rest: "30 sec",
            muscleGroups: ["Core", "Obliques"],
            difficulty: "Isolation",
            tips: "Alternate legs, touch elbow to opposite knee",
            videoUrl: "#",
            calories: 8,
          },
          {
            id: 14,
            name: "Russian Twists",
            sets: 4,
            reps: "30 sec work / 30 sec rest",
            rest: "30 sec",
            muscleGroups: ["Core", "Obliques"],
            difficulty: "Isolation",
            tips: "Keep chest up, full rotation, engage core",
            videoUrl: "#",
            calories: 7,
          },
          {
            id: 15,
            name: "Plank Hold",
            sets: 4,
            reps: "45 sec hold / 15 sec rest",
            rest: "15 sec",
            muscleGroups: ["Core"],
            difficulty: "Isolation",
            tips: "Keep body straight, breathe normally, don't sag",
            videoUrl: "#",
            calories: 6,
          },
          {
            id: 16,
            name: "Flutter Kicks",
            sets: 4,
            reps: "30 sec work / 30 sec rest",
            rest: "30 sec",
            muscleGroups: ["Core", "Hip Flexors"],
            difficulty: "Isolation",
            tips: "Keep lower back pressed down, small kicks",
            videoUrl: "#",
            calories: 7,
          },
          {
            id: 17,
            name: "Leg Raises",
            sets: 4,
            reps: "30 sec work / 30 sec rest",
            rest: "30 sec",
            muscleGroups: ["Core", "Hip Flexors"],
            difficulty: "Isolation",
            tips: "Control the movement, lower slowly, don't arch back",
            videoUrl: "#",
            calories: 8,
          },
          {
            id: 18,
            name: "Side Plank (Each Side)",
            sets: 4,
            reps: "30 sec hold / 15 sec rest",
            rest: "15 sec",
            muscleGroups: ["Core", "Obliques"],
            difficulty: "Isolation",
            tips: "Keep body in straight line, don't let hips drop",
            videoUrl: "#",
            calories: 6,
          },
        ],
        cooldown: "5 min stretching + deep breathing",
        totalCalories: 42,
      },
    },
  };

  const handleExerciseComplete = (exerciseId) => {
    if (completedExercises.includes(exerciseId)) {
      setCompletedExercises(
        completedExercises.filter((id) => id !== exerciseId)
      );
    } else {
      setCompletedExercises([...completedExercises, exerciseId]);
    }
  };

  const currentWorkout = workoutPlan.workouts[`Day ${selectedDay}`];

  return (
    <div className="min-h-screen">
      {/* Header Section */}
      <div className="mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 sm:p-6 mb-4 sm:mb-6">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
                Fat Loss HIIT
              </h1>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300">
                High-intensity interval training to burn calories fast and boost
                metabolism
              </p>
            </div>
            <button className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-red-600 transition-all flex items-center gap-2 text-sm sm:text-base w-full sm:w-auto justify-center">
              <FaPlay /> Start Today's Workout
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
                {workoutPlan.overview.duration}
              </p>
            </div>
            <div className="bg-blue-50 dark:bg-blue-900/20 p-2 sm:p-3 rounded-lg border border-blue-200 dark:border-blue-800">
              <MdFitnessCenter className="text-blue-500 mb-1 text-sm sm:text-base" />
              <p className="text-xs text-gray-600 dark:text-gray-400">
                Frequency
              </p>
              <p className="font-bold text-gray-900 dark:text-white text-xs sm:text-sm">
                {workoutPlan.overview.frequency}
              </p>
            </div>
            <div className="bg-green-50 dark:bg-green-900/20 p-2 sm:p-3 rounded-lg border border-green-200 dark:border-green-800">
              <BsLightningCharge className="text-green-500 mb-1 text-sm sm:text-base" />
              <p className="text-xs text-gray-600 dark:text-gray-400">Level</p>
              <p className="font-bold text-gray-900 dark:text-white text-xs sm:text-sm">
                {workoutPlan.overview.level}
              </p>
            </div>
            <div className="bg-purple-50 dark:bg-purple-900/20 p-2 sm:p-3 rounded-lg border border-purple-200 dark:border-purple-800">
              <FaDumbbell className="text-purple-500 mb-1 text-sm sm:text-base" />
              <p className="text-xs text-gray-600 dark:text-gray-400">Goal</p>
              <p className="font-bold text-gray-900 dark:text-white text-xs sm:text-sm">
                {workoutPlan.overview.goal}
              </p>
            </div>
            <div className="bg-red-50 dark:bg-red-900/20 p-2 sm:p-3 rounded-lg border border-red-200 dark:border-red-800">
              <FaClock className="text-red-500 mb-1 text-sm sm:text-base" />
              <p className="text-xs text-gray-600 dark:text-gray-400">Time</p>
              <p className="font-bold text-gray-900 dark:text-white text-xs sm:text-sm">
                20-30 min
              </p>
            </div>
            <div className="bg-yellow-50 dark:bg-yellow-900/20 p-2 sm:p-3 rounded-lg border border-yellow-200 dark:border-yellow-800">
              <FaFireAlt className="text-yellow-500 mb-1 text-sm sm:text-base" />
              <p className="text-xs text-gray-600 dark:text-gray-400">
                Calories
              </p>
              <p className="font-bold text-gray-900 dark:text-white text-xs sm:text-sm">
                ~60 cal
              </p>
            </div>
          </div>
        </div>

        {/* Weekly Schedule */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 sm:p-6 mb-4 sm:mb-6">
          <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-4">
            Weekly Schedule
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
            {workoutPlan.weeklySchedule.map((day, index) => (
              <div
                key={index}
                className={`text-center p-2 sm:p-3 rounded-lg border ${
                  day.active
                    ? "bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-900/30 dark:to-red-900/30 border-orange-300 dark:border-orange-700"
                    : "bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600"
                }`}
              >
                <p className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  {day.day}
                </p>
                <p
                  className={`text-xs mt-1 ${
                    day.active
                      ? "text-orange-600 dark:text-orange-400 font-bold"
                      : "text-gray-500 dark:text-gray-400"
                  }`}
                >
                  {day.workout}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Workout Selection Tabs */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 sm:p-6 mb-4 sm:mb-6">
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 mb-4 sm:mb-6">
            <button
              onClick={() => setSelectedDay(1)}
              className={`px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-semibold transition-all text-sm sm:text-base ${
                selectedDay === 1
                  ? "bg-gradient-to-r from-orange-500 to-red-500 text-white"
                  : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
              }`}
            >
              Full Body HIIT
            </button>
            <button
              onClick={() => setSelectedDay(2)}
              className={`px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-semibold transition-all text-sm sm:text-base ${
                selectedDay === 2
                  ? "bg-gradient-to-r from-orange-500 to-red-500 text-white"
                  : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
              }`}
            >
              Cardio HIIT
            </button>
            <button
              onClick={() => setSelectedDay(3)}
              className={`px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-semibold transition-all text-sm sm:text-base ${
                selectedDay === 3
                  ? "bg-gradient-to-r from-orange-500 to-red-500 text-white"
                  : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
              }`}
            >
              Core HIIT
            </button>
          </div>

          {/* Current Workout Details */}
          <div>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0 mb-4">
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                {currentWorkout.name}
              </h3>
              <span className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-3 py-1 rounded-full text-xs sm:text-sm font-semibold">
                {completedExercises.length}/{currentWorkout.exercises.length}{" "}
                Completed
              </span>
            </div>

            {/* Warmup Section */}
            <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-3 sm:p-4 mb-4">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-yellow-700 dark:text-yellow-400">
                <FaInfoCircle />
                <span className="font-semibold text-sm sm:text-base">
                  Warmup:
                </span>
                <span className="text-xs sm:text-sm">
                  {currentWorkout.warmup}
                </span>
              </div>
            </div>

            {/* Exercise List */}
            <div className="space-y-3">
              {currentWorkout.exercises.map((exercise) => (
                <div
                  key={exercise.id}
                  className={`border rounded-lg p-3 sm:p-4 transition-all ${
                    completedExercises.includes(exercise.id)
                      ? "bg-green-50 dark:bg-green-900/20 border-green-300 dark:border-green-700"
                      : "bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:border-orange-300 dark:hover:border-orange-600"
                  }`}
                >
                  <div className="flex flex-col sm:flex-row items-start justify-between gap-3">
                    <div className="flex-1 w-full">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-2">
                        <h4 className="font-bold text-gray-900 dark:text-white text-base sm:text-lg">
                          {exercise.name}
                        </h4>
                        <span
                          className={`px-2 py-1 rounded text-xs font-semibold w-fit ${
                            exercise.difficulty === "Compound"
                              ? "bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400"
                              : exercise.difficulty === "Cardio"
                              ? "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400"
                              : "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400"
                          }`}
                        >
                          {exercise.difficulty}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 mb-3">
                        <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                          <span className="font-semibold">Sets:</span>{" "}
                          {exercise.sets}
                        </div>
                        <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                          <span className="font-semibold">Time:</span>{" "}
                          {exercise.reps}
                        </div>
                        <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                          <MdTimer className="text-gray-400 dark:text-gray-500 text-sm sm:text-base" />
                          <span>Rest: {exercise.rest}</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                          <FaFireAlt className="text-orange-500 text-sm sm:text-base" />
                          <span>{exercise.calories} cal</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 mb-2">
                        {exercise.muscleGroups.map((muscle, idx) => (
                          <span
                            key={idx}
                            className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-2 py-1 rounded text-xs"
                          >
                            {muscle}
                          </span>
                        ))}
                      </div>

                      <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 italic">
                        💡 Tip: {exercise.tips}
                      </p>
                    </div>

                    <div className="flex flex-row sm:flex-col gap-2 self-start sm:self-center sm:ml-4">
                      <button
                        onClick={() => handleExerciseComplete(exercise.id)}
                        className={`p-2 rounded-lg transition-all ${
                          completedExercises.includes(exercise.id)
                            ? "bg-green-500 text-white"
                            : "bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-600 dark:text-gray-300"
                        }`}
                      >
                        <FaCheckCircle className="text-lg sm:text-xl" />
                      </button>
                      <button className="p-2 bg-blue-100 dark:bg-blue-900/30 hover:bg-blue-200 dark:hover:bg-blue-800 text-blue-600 dark:text-blue-400 rounded-lg transition-all">
                        <FaPlay className="text-sm sm:text-base" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Cooldown Section */}
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-3 sm:p-4 mt-4">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-blue-700 dark:text-blue-400">
                <FaInfoCircle />
                <span className="font-semibold text-sm sm:text-base">
                  Cooldown:
                </span>
                <span className="text-xs sm:text-sm">
                  {currentWorkout.cooldown}
                </span>
              </div>
            </div>

            {/* Total Stats */}
            <div className="mt-4 p-3 sm:p-4 bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/30 dark:to-red-900/30 rounded-lg border border-orange-200 dark:border-orange-800">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0">
                <span className="font-semibold text-gray-700 dark:text-gray-300 text-sm sm:text-base">
                  Workout Summary:
                </span>
                <div className="flex flex-wrap gap-3 sm:gap-4">
                  <span className="text-xs sm:text-sm font-semibold text-orange-600 dark:text-orange-400">
                    {currentWorkout.exercises.length} Exercises
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-red-600 dark:text-red-400">
                    {currentWorkout.totalCalories} Calories
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-purple-600 dark:text-purple-400">
                    20-30 Minutes
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tips Section */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 sm:p-6">
          <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-4">
            Program Tips
          </h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-blue-50 dark:bg-blue-900/20 p-3 sm:p-4 rounded-lg border border-blue-200 dark:border-blue-800">
              <h4 className="font-semibold text-blue-700 dark:text-blue-400 mb-2 text-sm sm:text-base">
                Intensity is Key
              </h4>
              <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300">
                Give maximum effort during work intervals - this is what
                triggers the fat-burning afterburn effect
              </p>
            </div>
            <div className="bg-green-50 dark:bg-green-900/20 p-3 sm:p-4 rounded-lg border border-green-200 dark:border-green-800">
              <h4 className="font-semibold text-green-700 dark:text-green-400 mb-2 text-sm sm:text-base">
                Recovery
              </h4>
              <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300">
                Use rest periods wisely - catch your breath but stay moving
                lightly to maintain heart rate
              </p>
            </div>
            <div className="bg-yellow-50 dark:bg-yellow-900/20 p-3 sm:p-4 rounded-lg border border-yellow-200 dark:border-yellow-800">
              <h4 className="font-semibold text-yellow-700 dark:text-yellow-400 mb-2 text-sm sm:text-base">
                EPOC Effect
              </h4>
              <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300">
                HIIT continues burning calories for hours after your workout -
                maximize this with proper nutrition
              </p>
            </div>
            <div className="bg-purple-50 dark:bg-purple-900/20 p-3 sm:p-4 rounded-lg border border-purple-200 dark:border-purple-800">
              <h4 className="font-semibold text-purple-700 dark:text-purple-400 mb-2 text-sm sm:text-base">
                Consistency
              </h4>
              <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300">
                Short but frequent sessions are more effective than long,
                infrequent ones - stick to the schedule
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FatLossHIIT;
