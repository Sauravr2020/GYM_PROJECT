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

function PPL() {
  const [selectedDay, setSelectedDay] = useState(1);
  const [completedExercises, setCompletedExercises] = useState([]);

  // PPL Workout Plan Structure
  const workoutPlan = {
    overview: {
      duration: "12 weeks",
      frequency: "6x per week",
      level: "Advanced",
      goal: "Muscle Hypertrophy",
      restDays: "1 day rest per week",
      estimatedTime: "60-75 min per session",
    },

    weeklySchedule: [
      { day: "Monday", workout: "Push", active: true },
      { day: "Tuesday", workout: "Pull", active: true },
      { day: "Wednesday", workout: "Legs", active: true },
      { day: "Thursday", workout: "Push", active: true },
      { day: "Friday", workout: "Pull", active: true },
      { day: "Saturday", workout: "Legs", active: true },
      { day: "Sunday", workout: "Rest", active: false },
    ],

    workouts: {
      "Day 1": {
        name: "Push Workout (Chest, Shoulders, Triceps)",
        warmup: "10 min light cardio + shoulder mobility exercises",
        exercises: [
          {
            id: 1,
            name: "Barbell Bench Press",
            sets: 4,
            reps: "6-8",
            rest: "120 sec",
            muscleGroups: ["Chest", "Triceps"],
            difficulty: "Compound",
            tips: "Keep feet flat, arch back slightly, control the descent",
            videoUrl: "#",
            calories: 60,
          },
          {
            id: 2,
            name: "Overhead Press",
            sets: 4,
            reps: "6-8",
            rest: "90 sec",
            muscleGroups: ["Shoulders", "Triceps"],
            difficulty: "Compound",
            tips: "Core tight, press straight up, don't arch excessively",
            videoUrl: "#",
            calories: 50,
          },
          {
            id: 3,
            name: "Incline Dumbbell Press",
            sets: 3,
            reps: "8-10",
            rest: "90 sec",
            muscleGroups: ["Chest", "Shoulders"],
            difficulty: "Compound",
            tips: "30-45 degree angle, full range of motion",
            videoUrl: "#",
            calories: 45,
          },
          {
            id: 4,
            name: "Lateral Raises",
            sets: 3,
            reps: "12-15",
            rest: "60 sec",
            muscleGroups: ["Shoulders"],
            difficulty: "Isolation",
            tips: "Control the movement, slight lean forward",
            videoUrl: "#",
            calories: 25,
          },
          {
            id: 5,
            name: "Tricep Dips",
            sets: 3,
            reps: "10-12",
            rest: "60 sec",
            muscleGroups: ["Triceps"],
            difficulty: "Isolation",
            tips: "Keep body close to bench, full extension at top",
            videoUrl: "#",
            calories: 30,
          },
          {
            id: 6,
            name: "Cable Flyes",
            sets: 3,
            reps: "12-15",
            rest: "60 sec",
            muscleGroups: ["Chest"],
            difficulty: "Isolation",
            tips: "Slight bend in elbows, squeeze at center",
            videoUrl: "#",
            calories: 30,
          },
        ],
        cooldown: "10 min stretching + foam rolling",
        totalCalories: 240,
      },
      "Day 2": {
        name: "Pull Workout (Back, Biceps)",
        warmup: "10 min light cardio + back mobility exercises",
        exercises: [
          {
            id: 7,
            name: "Deadlift",
            sets: 4,
            reps: "5-6",
            rest: "180 sec",
            muscleGroups: ["Back", "Hamstrings", "Glutes"],
            difficulty: "Compound",
            tips: "Keep back straight, drive through heels, full lockout",
            videoUrl: "#",
            calories: 80,
          },
          {
            id: 8,
            name: "Pull-ups / Lat Pulldown",
            sets: 4,
            reps: "8-10",
            rest: "90 sec",
            muscleGroups: ["Back", "Biceps"],
            difficulty: "Compound",
            tips: "Full range of motion, pull to chest, control descent",
            videoUrl: "#",
            calories: 50,
          },
          {
            id: 9,
            name: "Barbell Row",
            sets: 4,
            reps: "8-10",
            rest: "90 sec",
            muscleGroups: ["Back", "Biceps"],
            difficulty: "Compound",
            tips: "Pull to lower chest, squeeze shoulder blades",
            videoUrl: "#",
            calories: 45,
          },
          {
            id: 10,
            name: "Cable Rows",
            sets: 3,
            reps: "10-12",
            rest: "60 sec",
            muscleGroups: ["Back", "Biceps"],
            difficulty: "Compound",
            tips: "Keep core tight, pull to stomach",
            videoUrl: "#",
            calories: 35,
          },
          {
            id: 11,
            name: "Barbell Curls",
            sets: 3,
            reps: "10-12",
            rest: "60 sec",
            muscleGroups: ["Biceps"],
            difficulty: "Isolation",
            tips: "Control the weight, full extension and contraction",
            videoUrl: "#",
            calories: 25,
          },
          {
            id: 12,
            name: "Hammer Curls",
            sets: 3,
            reps: "12-15",
            rest: "60 sec",
            muscleGroups: ["Biceps", "Forearms"],
            difficulty: "Isolation",
            tips: "Neutral grip, control the movement",
            videoUrl: "#",
            calories: 25,
          },
        ],
        cooldown: "10 min stretching + foam rolling",
        totalCalories: 260,
      },
      "Day 3": {
        name: "Legs Workout (Quads, Hamstrings, Glutes, Calves)",
        warmup: "10 min light cardio + leg mobility exercises",
        exercises: [
          {
            id: 13,
            name: "Barbell Squat",
            sets: 4,
            reps: "6-8",
            rest: "180 sec",
            muscleGroups: ["Quads", "Glutes"],
            difficulty: "Compound",
            tips: "Depth to parallel, knees tracking toes, chest up",
            videoUrl: "#",
            calories: 70,
          },
          {
            id: 14,
            name: "Romanian Deadlift",
            sets: 4,
            reps: "8-10",
            rest: "120 sec",
            muscleGroups: ["Hamstrings", "Glutes"],
            difficulty: "Compound",
            tips: "Slight knee bend, feel stretch in hamstrings",
            videoUrl: "#",
            calories: 55,
          },
          {
            id: 15,
            name: "Leg Press",
            sets: 3,
            reps: "12-15",
            rest: "90 sec",
            muscleGroups: ["Quads", "Glutes"],
            difficulty: "Compound",
            tips: "Full range of motion, don't lock knees",
            videoUrl: "#",
            calories: 45,
          },
          {
            id: 16,
            name: "Leg Curls",
            sets: 3,
            reps: "12-15",
            rest: "60 sec",
            muscleGroups: ["Hamstrings"],
            difficulty: "Isolation",
            tips: "Full contraction at top, control the negative",
            videoUrl: "#",
            calories: 30,
          },
          {
            id: 17,
            name: "Leg Extensions",
            sets: 3,
            reps: "12-15",
            rest: "60 sec",
            muscleGroups: ["Quads"],
            difficulty: "Isolation",
            tips: "Control the movement, squeeze at top",
            videoUrl: "#",
            calories: 25,
          },
          {
            id: 18,
            name: "Calf Raises",
            sets: 4,
            reps: "15-20",
            rest: "45 sec",
            muscleGroups: ["Calves"],
            difficulty: "Isolation",
            tips: "Full stretch and contraction, pause at top",
            videoUrl: "#",
            calories: 20,
          },
        ],
        cooldown: "10 min stretching + foam rolling",
        totalCalories: 245,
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
                Push Pull Legs (PPL)
              </h1>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300">
                Advanced split program for maximum muscle growth and strength
              </p>
            </div>
            <button className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-red-600 transition-all flex items-center gap-2 text-sm sm:text-base w-full sm:w-auto justify-center">
              <FaPlay /> Start Today's Workout
            </button>
          </div>

          {/* Program Overview Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mt-4 sm:mt-6">
            <div className="bg-orange-50 dark:bg-orange-900/20 p-2 sm:p-3 rounded-lg border border-orange-200 dark:border-orange-800">
              <FaCalendarAlt className="text-orange-500 dark:text-orange-400 mb-1 text-sm sm:text-base" />
              <p className="text-xs text-gray-600 dark:text-gray-300">
                Duration
              </p>
              <p className="font-bold text-gray-900 dark:text-white text-xs sm:text-sm">
                {workoutPlan.overview.duration}
              </p>
            </div>
            <div className="bg-blue-50 dark:bg-blue-900/20 p-2 sm:p-3 rounded-lg border border-blue-200 dark:border-blue-800">
              <MdFitnessCenter className="text-blue-500 dark:text-blue-400 mb-1 text-sm sm:text-base" />
              <p className="text-xs text-gray-600 dark:text-gray-300">
                Frequency
              </p>
              <p className="font-bold text-gray-900 dark:text-white text-xs sm:text-sm">
                {workoutPlan.overview.frequency}
              </p>
            </div>
            <div className="bg-green-50 dark:bg-green-900/20 p-2 sm:p-3 rounded-lg border border-green-200 dark:border-green-800">
              <BsLightningCharge className="text-green-500 dark:text-green-400 mb-1 text-sm sm:text-base" />
              <p className="text-xs text-gray-600 dark:text-gray-300">Level</p>
              <p className="font-bold text-gray-900 dark:text-white text-xs sm:text-sm">
                {workoutPlan.overview.level}
              </p>
            </div>
            <div className="bg-purple-50 dark:bg-purple-900/20 p-2 sm:p-3 rounded-lg border border-purple-200 dark:border-purple-800">
              <FaDumbbell className="text-purple-500 dark:text-purple-400 mb-1 text-sm sm:text-base" />
              <p className="text-xs text-gray-600 dark:text-gray-300">Goal</p>
              <p className="font-bold text-gray-900 dark:text-white text-xs sm:text-sm">
                {workoutPlan.overview.goal}
              </p>
            </div>
            <div className="bg-red-50 dark:bg-red-900/20 p-2 sm:p-3 rounded-lg border border-red-200 dark:border-red-800">
              <FaClock className="text-red-500 dark:text-red-400 mb-1 text-sm sm:text-base" />
              <p className="text-xs text-gray-600 dark:text-gray-300">Time</p>
              <p className="font-bold text-gray-900 dark:text-white text-xs sm:text-sm">
                60-75 min
              </p>
            </div>
            <div className="bg-yellow-50 dark:bg-yellow-900/20 p-2 sm:p-3 rounded-lg border border-yellow-200 dark:border-yellow-800">
              <FaFireAlt className="text-yellow-500 dark:text-yellow-400 mb-1 text-sm sm:text-base" />
              <p className="text-xs text-gray-600 dark:text-gray-300">
                Calories
              </p>
              <p className="font-bold text-gray-900 dark:text-white text-xs sm:text-sm">
                ~250 cal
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
              Push
            </button>
            <button
              onClick={() => setSelectedDay(2)}
              className={`px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-semibold transition-all text-sm sm:text-base ${
                selectedDay === 2
                  ? "bg-gradient-to-r from-orange-500 to-red-500 text-white"
                  : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
              }`}
            >
              Pull
            </button>
            <button
              onClick={() => setSelectedDay(3)}
              className={`px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-semibold transition-all text-sm sm:text-base ${
                selectedDay === 3
                  ? "bg-gradient-to-r from-orange-500 to-red-500 text-white"
                  : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
              }`}
            >
              Legs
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
                      : "bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 hover:border-orange-300 dark:hover:border-orange-600"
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
                              : "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400"
                          }`}
                        >
                          {exercise.difficulty}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 mb-3">
                        <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                          <span className="font-semibold">Sets:</span>{" "}
                          {exercise.sets}
                        </div>
                        <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                          <span className="font-semibold">Reps:</span>{" "}
                          {exercise.reps}
                        </div>
                        <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                          <MdTimer className="text-gray-400 dark:text-gray-500 text-sm sm:text-base" />
                          <span>Rest: {exercise.rest}</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                          <FaFireAlt className="text-orange-500 dark:text-orange-400 text-sm sm:text-base" />
                          <span>{exercise.calories} cal</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 mb-2">
                        {exercise.muscleGroups.map((muscle, idx) => (
                          <span
                            key={idx}
                            className="bg-gray-100 dark:bg-gray-600 text-gray-700 dark:text-gray-300 px-2 py-1 rounded text-xs"
                          >
                            {muscle}
                          </span>
                        ))}
                      </div>

                      <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 italic">
                        💡 Tip: {exercise.tips}
                      </p>
                    </div>

                    <div className="flex flex-row sm:flex-col gap-2 self-start sm:self-center sm:ml-4">
                      <button
                        onClick={() => handleExerciseComplete(exercise.id)}
                        className={`p-2 rounded-lg transition-all ${
                          completedExercises.includes(exercise.id)
                            ? "bg-green-500 text-white"
                            : "bg-gray-100 dark:bg-gray-600 hover:bg-gray-200 dark:hover:bg-gray-500 text-gray-600 dark:text-gray-300"
                        }`}
                      >
                        <FaCheckCircle className="text-lg sm:text-xl" />
                      </button>
                      <button className="p-2 bg-blue-100 dark:bg-blue-900/30 hover:bg-blue-200 dark:hover:bg-blue-900/50 text-blue-600 dark:text-blue-400 rounded-lg transition-all">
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
            <div className="mt-4 p-3 sm:p-4 bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 rounded-lg border border-orange-200 dark:border-orange-800">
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
                    60-75 Minutes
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
                Progressive Overload
              </h4>
              <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300">
                Increase weight or reps each week to continuously challenge your
                muscles
              </p>
            </div>
            <div className="bg-green-50 dark:bg-green-900/20 p-3 sm:p-4 rounded-lg border border-green-200 dark:border-green-800">
              <h4 className="font-semibold text-green-700 dark:text-green-400 mb-2 text-sm sm:text-base">
                Recovery
              </h4>
              <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300">
                Ensure adequate sleep (7-9 hours) and nutrition for optimal
                recovery between sessions
              </p>
            </div>
            <div className="bg-yellow-50 dark:bg-yellow-900/20 p-3 sm:p-4 rounded-lg border border-yellow-200 dark:border-yellow-800">
              <h4 className="font-semibold text-yellow-700 dark:text-yellow-400 mb-2 text-sm sm:text-base">
                Volume
              </h4>
              <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300">
                PPL allows high training volume - focus on form and controlled
                movements
              </p>
            </div>
            <div className="bg-purple-50 dark:bg-purple-900/20 p-3 sm:p-4 rounded-lg border border-purple-200 dark:border-purple-800">
              <h4 className="font-semibold text-purple-700 dark:text-purple-400 mb-2 text-sm sm:text-base">
                Split Benefits
              </h4>
              <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300">
                Each muscle group gets trained twice per week for maximum growth
                potential
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PPL;
