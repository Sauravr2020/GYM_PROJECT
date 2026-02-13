import React, { useState, useEffect, useRef } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import {
  FaDumbbell,
  FaTrophy,
  FaChartLine,
  FaCalendarAlt,
  FaSave,
  FaTrash,
  FaEdit,
  FaFireAlt,
} from "react-icons/fa";
import { MdFitnessCenter, MdTrendingUp, MdArrowDropDown } from "react-icons/md";

function ProgressStatus() {
  const [selectedExercise, setSelectedExercise] = useState("");
  const [isExerciseDropdownOpen, setIsExerciseDropdownOpen] = useState(false);
  const exerciseDropdownRef = useRef(null);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [performance, setPerformance] = useState({
    date: new Date().toISOString().split("T")[0],
    exercise: "",
    weight: "",
    reps: "",
    sets: "",
    notes: "",
  });

  const [savedPerformances, setSavedPerformances] = useState(() => {
    const saved = localStorage.getItem("performanceStats");
    return saved ? JSON.parse(saved) : [];
  });
  const [editingIndex, setEditingIndex] = useState(null);

  const exercises = [
    "Barbell Squat",
    "Bench Press",
    "Deadlift",
    "Overhead Press",
    "Bent-Over Row",
    "Pull-ups",
    "Dumbbell Press",
    "Leg Press",
    "Lat Pulldown",
    "Barbell Curls",
    "Tricep Dips",
    "Shoulder Press",
  ];

  // Save performances to localStorage
  useEffect(() => {
    if (savedPerformances.length > 0) {
      localStorage.setItem(
        "performanceStats",
        JSON.stringify(savedPerformances),
      );
    }
  }, [savedPerformances]);

  // Handle click outside for exercise dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        exerciseDropdownRef.current &&
        !exerciseDropdownRef.current.contains(event.target)
      ) {
        setIsExerciseDropdownOpen(false);
      }
    };

    if (isExerciseDropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isExerciseDropdownOpen]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setPerformance({
      ...performance,
      [name]: value,
    });
  };

  const handleSave = () => {
    if (!performance.exercise || !performance.weight || !performance.reps) {
      alert("Please fill in exercise, weight, and reps");
      return;
    }

    if (editingIndex !== null) {
      const updated = [...savedPerformances];
      updated[editingIndex] = performance;
      setSavedPerformances(updated);
      setEditingIndex(null);
    } else {
      setSavedPerformances([...savedPerformances, performance]);
    }

    setPerformance({
      date: new Date().toISOString().split("T")[0],
      exercise: "",
      weight: "",
      reps: "",
      sets: "",
      notes: "",
    });
    setSelectedExercise("");
  };

  const handleEdit = (index) => {
    setPerformance(savedPerformances[index]);
    setSelectedExercise(savedPerformances[index].exercise);
    setEditingIndex(index);
  };

  const handleDelete = (index) => {
    const updated = savedPerformances.filter((_, i) => i !== index);
    setSavedPerformances(updated);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  // Get PRs (Personal Records) for each exercise
  const getPRs = () => {
    const prs = {};
    savedPerformances.forEach((perf) => {
      if (!perf.exercise || !perf.weight) return;
      const weight = parseFloat(perf.weight);
      if (
        !prs[perf.exercise] ||
        weight > parseFloat(prs[perf.exercise].weight)
      ) {
        prs[perf.exercise] = {
          weight: perf.weight,
          reps: perf.reps,
          date: perf.date,
        };
      }
    });
    return prs;
  };

  // Get progress for specific exercise
  const getExerciseProgress = (exerciseName) => {
    const exerciseData = savedPerformances
      .filter((p) => p.exercise === exerciseName)
      .sort((a, b) => new Date(a.date) - new Date(b.date));

    if (exerciseData.length < 2) return null;

    const latest = parseFloat(exerciseData[exerciseData.length - 1].weight);
    const previous = parseFloat(exerciseData[exerciseData.length - 2].weight);

    if (isNaN(latest) || isNaN(previous)) return null;

    return {
      value: (latest - previous).toFixed(1),
      isPositive: latest > previous,
      percentage: (((latest - previous) / previous) * 100).toFixed(1),
    };
  };

  const prs = getPRs();

  return (
    <div className="min-h-screen">
      <div className="mx-auto">
        {/* Header Section */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 sm:p-6 mb-4 sm:mb-6">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
                Performance Stats
              </h1>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300">
                Track your strength progress and monitor your personal records
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-600 dark:text-gray-400">
              <FaTrophy className="text-orange-500" />
              <span>Total Records: {savedPerformances.length}</span>
            </div>
          </div>
        </div>

        {/* Add custom styles for datepicker */}
        <style>{`
          .react-datepicker {
            font-family: inherit;
            border: 1px solid #e5e7eb;
            border-radius: 0.5rem;
            box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
          }
          
          .dark .react-datepicker {
            background-color: #1f2937;
            border-color: #374151;
            color: #f3f4f6;
          }
          
          .react-datepicker-popper {
            z-index: 9999 !important;
          }
          
          .react-datepicker__header {
            background: linear-gradient(to right, #f97316, #ef4444);
            border-bottom: none;
            border-radius: 0.5rem 0.5rem 0 0;
            padding-top: 0.75rem;
          }
          
          .react-datepicker__current-month {
            color: white;
            font-weight: 600;
            font-size: 0.875rem;
          }
          
          .react-datepicker__day-name {
            color: white;
            font-weight: 500;
          }
          
          .react-datepicker__day--selected,
          .react-datepicker__day--keyboard-selected {
            background: linear-gradient(to right, #f97316, #ef4444) !important;
            color: white !important;
            border-radius: 0.375rem;
          }
          
          .react-datepicker__day:hover {
            background-color: #fed7aa;
            border-radius: 0.375rem;
            cursor: pointer;
          }
          
          .dark .react-datepicker__day:hover {
            background-color: #7c2d12;
          }
          
          .react-datepicker__day {
            color: #1f2937;
            cursor: pointer;
          }
          
          .dark .react-datepicker__day {
            color: #f3f4f6;
          }
          
          .react-datepicker__day--today {
            font-weight: 600;
            border: 2px solid #f97316;
            border-radius: 0.375rem;
          }
          
          .react-datepicker__navigation-icon::before {
            border-color: white;
            cursor: pointer;
          }
          
          .react-datepicker__navigation {
            cursor: pointer;
          }
          
          .react-datepicker__input-container {
            position: relative;
          }
          
          .react-datepicker__input-container input {
            width: 100%;
            padding: 0.5rem 1rem;
            padding-right: 2.5rem;
            border: 1px solid #e5e7eb;
            border-radius: 0.5rem;
            font-size: 0.875rem;
            cursor: pointer;
            background-color: white;
            color: #1f2937;
          }
          
          .dark .react-datepicker__input-container input {
            background-color: #374151;
            border-color: #4b5563;
            color: #f3f4f6;
          }
          
          .react-datepicker__input-container input:focus {
            outline: none;
            ring: 1px;
            ring-color: #f97316;
            border-color: #f97316;
          }
        `}</style>
        <div className="grid lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Input Form */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 sm:p-6 mb-4 sm:mb-6">
              <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-4">
                {editingIndex !== null
                  ? "Edit Performance"
                  : "Add New Performance"}
              </h2>

              <div className="space-y-4">
                {/* Date */}
                <div>
                  <label
                    htmlFor="performance-date"
                    className="block font-medium text-sm text-gray-700 dark:text-gray-300 mb-1.5"
                  >
                    <FaCalendarAlt className="inline mr-2 text-orange-500" />
                    Date
                  </label>
                  <div className="relative">
                    <DatePicker
                      id="performance-date"
                      selected={selectedDate}
                      onChange={(date) => {
                        setSelectedDate(date);
                        setPerformance((prev) => ({
                          ...prev,
                          date: date.toISOString().split("T")[0],
                        }));
                      }}
                      dateFormat="dd/MM/yyyy"
                      className="w-full px-4 py-2 pr-10 border border-gray-200 dark:border-gray-700 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-1 focus:ring-orange-500 text-sm sm:text-base cursor-pointer"
                      ariaLabelledBy="performance-date"
                      wrapperClassName="w-full"
                      calendarClassName="shadow-lg border border-gray-200 dark:border-gray-700 rounded-lg"
                      popperClassName="react-datepicker-popper"
                      popperModifiers={[
                        {
                          name: "offset",
                          options: {
                            offset: [0, 8],
                          },
                        },
                        {
                          name: "preventOverflow",
                          options: {
                            rootBoundary: "viewport",
                            tether: false,
                            altAxis: true,
                          },
                        },
                      ]}
                      dayClassName={(date) =>
                        date.getDate() === selectedDate.getDate() &&
                        date.getMonth() === selectedDate.getMonth()
                          ? "bg-orange-500 text-white rounded"
                          : ""
                      }
                    />
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                      <FaCalendarAlt className="text-gray-400 dark:text-gray-500 text-sm" />
                    </div>
                  </div>
                </div>

                {/* Exercise */}
                <div>
                  <label
                    id="exercise-label"
                    className="block font-medium text-sm text-gray-700 dark:text-gray-300 mb-1.5"
                  >
                    <FaDumbbell className="inline mr-2 text-blue-500" />
                    Exercise
                  </label>
                  <div className="relative" ref={exerciseDropdownRef}>
                    <button
                      type="button"
                      onClick={() =>
                        setIsExerciseDropdownOpen(!isExerciseDropdownOpen)
                      }
                      aria-labelledby="exercise-label"
                      aria-haspopup="listbox"
                      aria-expanded={isExerciseDropdownOpen}
                      className="w-full px-4 py-2 border border-gray-200 dark:border-gray-700 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-1 focus:ring-orange-500 text-left flex justify-between items-center hover:border-orange-300 dark:hover:border-orange-600 transition-all text-sm sm:text-base"
                    >
                      <span
                        className={
                          selectedExercise
                            ? "text-gray-900 dark:text-white"
                            : "text-gray-600 dark:text-gray-400"
                        }
                      >
                        {selectedExercise || "Select Exercise"}
                      </span>
                      <MdArrowDropDown
                        className={`text-gray-400 dark:text-gray-500 text-2xl transition-transform duration-200 ${
                          isExerciseDropdownOpen ? "rotate-180" : "rotate-0"
                        }`}
                      />
                    </button>
                    {isExerciseDropdownOpen && (
                      <div
                        role="listbox"
                        aria-labelledby="exercise-label"
                        className="absolute top-full left-0 right-0 mt-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg z-[9999] max-h-60 overflow-y-auto"
                      >
                        {exercises.map((exercise) => (
                          <button
                            key={exercise}
                            type="button"
                            role="option"
                            aria-selected={selectedExercise === exercise}
                            onClick={() => {
                              setSelectedExercise(exercise);
                              setPerformance({
                                ...performance,
                                exercise: exercise,
                              });
                              setIsExerciseDropdownOpen(false);
                            }}
                            className={`w-full text-left px-4 py-2 text-sm text-gray-900 dark:text-white hover:bg-orange-50 dark:hover:bg-orange-900/30 first:rounded-t-lg last:rounded-b-lg transition-colors duration-150 ${
                              selectedExercise === exercise
                                ? "bg-orange-50 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 font-semibold"
                                : ""
                            }`}
                          >
                            {exercise}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Weight, Reps, Sets */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label
                      htmlFor="performance-weight"
                      className="block font-medium text-sm text-gray-700 dark:text-gray-300 mb-1.5"
                    >
                      <MdFitnessCenter className="inline mr-2 text-red-500" />
                      Weight (kg)
                    </label>
                    <input
                      id="performance-weight"
                      type="number"
                      name="weight"
                      value={performance.weight}
                      onChange={handleInputChange}
                      placeholder="e.g., 80"
                      step="0.5"
                      className="w-full px-4 py-2 border border-gray-200 dark:border-gray-700 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-1 focus:ring-orange-500 text-sm sm:text-base placeholder-gray-400 dark:placeholder-gray-500"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="performance-reps"
                      className="block font-medium text-sm text-gray-700 dark:text-gray-300 mb-1.5"
                    >
                      Reps
                    </label>
                    <input
                      id="performance-reps"
                      type="number"
                      name="reps"
                      value={performance.reps}
                      onChange={handleInputChange}
                      placeholder="e.g., 8"
                      className="w-full px-4 py-2 border border-gray-200 dark:border-gray-700 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-1 focus:ring-orange-500 text-sm sm:text-base placeholder-gray-400 dark:placeholder-gray-500"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="performance-sets"
                      className="block font-medium text-sm text-gray-700 dark:text-gray-300 mb-1.5"
                    >
                      Sets
                    </label>
                    <input
                      id="performance-sets"
                      type="number"
                      name="sets"
                      value={performance.sets}
                      onChange={handleInputChange}
                      placeholder="e.g., 3"
                      className="w-full px-4 py-2 border border-gray-200 dark:border-gray-700 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-1 focus:ring-orange-500 text-sm sm:text-base placeholder-gray-400 dark:placeholder-gray-500"
                    />
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label
                    htmlFor="performance-notes"
                    className="block font-medium text-sm text-gray-700 dark:text-gray-300 mb-1.5"
                  >
                    Notes (Optional)
                  </label>
                  <textarea
                    id="performance-notes"
                    name="notes"
                    value={performance.notes}
                    onChange={handleInputChange}
                    placeholder="Add any notes about this session..."
                    rows="3"
                    className="w-full px-4 py-2 border border-gray-200 dark:border-gray-700 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-1 focus:ring-orange-500 text-sm sm:text-base placeholder-gray-400 dark:placeholder-gray-500"
                  />
                </div>

                <button
                  onClick={handleSave}
                  className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-red-600 transition-all flex items-center justify-center gap-2 text-sm sm:text-base"
                >
                  <FaSave />{" "}
                  {editingIndex !== null
                    ? "Update Performance"
                    : "Save Performance"}
                </button>
              </div>
            </div>

            {/* Performance History */}
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 sm:p-6">
              <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-4">
                Performance History
              </h2>
              {savedPerformances.length === 0 ? (
                <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                  <FaChartLine className="text-4xl mx-auto mb-2 text-gray-300 dark:text-gray-600" />
                  <p className="text-sm sm:text-base">
                    No performance records yet
                  </p>
                  <p className="text-xs sm:text-sm">
                    Add your first performance above
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {savedPerformances
                    .slice()
                    .reverse()
                    .map((perf, index) => {
                      const actualIndex = savedPerformances.length - 1 - index;
                      const progress = getExerciseProgress(perf.exercise);
                      return (
                        <div
                          key={index}
                          className="border border-gray-200 dark:border-gray-700 rounded-lg p-3 sm:p-4 hover:border-orange-300 dark:hover:border-orange-600 transition-all bg-white dark:bg-gray-800"
                        >
                          <div className="flex flex-col sm:flex-row items-start justify-between gap-3">
                            <div className="flex-1 w-full">
                              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-2">
                                <h4 className="font-bold text-gray-900 dark:text-white text-sm sm:text-base">
                                  {perf.exercise}
                                </h4>
                                {prs[perf.exercise] &&
                                  parseFloat(prs[perf.exercise].weight) ===
                                    parseFloat(perf.weight) && (
                                    <span className="bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 px-2 py-1 rounded text-xs font-semibold w-fit">
                                      <FaTrophy className="inline mr-1" />
                                      PR
                                    </span>
                                  )}
                              </div>
                              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 text-xs sm:text-sm mb-2">
                                <div>
                                  <span className="text-gray-600 dark:text-gray-400 block sm:inline">
                                    Weight:
                                  </span>
                                  <span className="font-semibold text-gray-900 dark:text-white ml-0 sm:ml-2 block sm:inline">
                                    {perf.weight} kg
                                  </span>
                                </div>
                                <div>
                                  <span className="text-gray-600 dark:text-gray-400 block sm:inline">
                                    Reps:
                                  </span>
                                  <span className="font-semibold text-gray-900 dark:text-white ml-0 sm:ml-2 block sm:inline">
                                    {perf.reps}
                                  </span>
                                </div>
                                <div>
                                  <span className="text-gray-600 dark:text-gray-400 block sm:inline">
                                    Sets:
                                  </span>
                                  <span className="font-semibold text-gray-900 dark:text-white ml-0 sm:ml-2 block sm:inline">
                                    {perf.sets || "-"}
                                  </span>
                                </div>
                                <div>
                                  <span className="text-gray-600 dark:text-gray-400 block sm:inline">
                                    Date:
                                  </span>
                                  <span className="font-semibold text-gray-900 dark:text-white ml-0 sm:ml-2 block sm:inline">
                                    {formatDate(perf.date)}
                                  </span>
                                </div>
                              </div>
                              {progress && (
                                <div className="mt-2 text-xs">
                                  <span
                                    className={`font-semibold ${
                                      progress.isPositive
                                        ? "text-green-600 dark:text-green-400"
                                        : "text-red-600 dark:text-red-400"
                                    }`}
                                  >
                                    <MdTrendingUp className="inline mr-1" />
                                    {progress.isPositive ? "+" : ""}
                                    {progress.value} kg ({progress.percentage}%)
                                  </span>
                                </div>
                              )}
                              {perf.notes && (
                                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 italic mt-2">
                                  💡 {perf.notes}
                                </p>
                              )}
                            </div>
                            <div className="flex gap-2 sm:ml-4 self-start sm:self-center">
                              <button
                                onClick={() => handleEdit(actualIndex)}
                                className="p-2 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded transition-all"
                              >
                                <FaEdit />
                              </button>
                              <button
                                onClick={() => handleDelete(actualIndex)}
                                className="p-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 rounded transition-all"
                              >
                                <FaTrash />
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                </div>
              )}
            </div>
          </div>

          {/* PRs and Stats Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 sm:p-6 mb-4 sm:mb-6">
              <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-4">
                <FaTrophy className="inline mr-2 text-yellow-500" />
                Personal Records
              </h2>
              {Object.keys(prs).length === 0 ? (
                <div className="text-center py-4 text-gray-500 dark:text-gray-400 text-xs sm:text-sm">
                  <FaTrophy className="text-2xl mx-auto mb-2 text-gray-300 dark:text-gray-600" />
                  <p>No PRs yet</p>
                  <p className="text-xs">Start tracking to see your records</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {Object.entries(prs)
                    .sort(
                      (a, b) =>
                        parseFloat(b[1].weight) - parseFloat(a[1].weight),
                    )
                    .map(([exercise, pr]) => (
                      <div
                        key={exercise}
                        className="p-3 bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800"
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <FaTrophy className="text-yellow-500 text-sm sm:text-base" />
                          <h4 className="font-semibold text-gray-900 dark:text-white text-xs sm:text-sm">
                            {exercise}
                          </h4>
                        </div>
                        <p className="text-base sm:text-lg font-bold text-orange-600 dark:text-orange-400">
                          {pr.weight} kg
                        </p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">
                          {pr.reps} reps • {formatDate(pr.date)}
                        </p>
                      </div>
                    ))}
                </div>
              )}
            </div>

            {/* Quick Stats */}
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 sm:p-6 mb-4 sm:mb-6">
              <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-4">
                Quick Stats
              </h2>
              <div className="space-y-4">
                <div className="p-3 sm:p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg border border-orange-200 dark:border-orange-800">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                      Total Sessions
                    </span>
                    <FaFireAlt className="text-orange-500 text-sm sm:text-base" />
                  </div>
                  <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                    {savedPerformances.length}
                  </p>
                </div>

                <div className="p-3 sm:p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                      Exercises Tracked
                    </span>
                    <FaDumbbell className="text-blue-500 text-sm sm:text-base" />
                  </div>
                  <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                    {new Set(savedPerformances.map((p) => p.exercise)).size}
                  </p>
                </div>

                <div className="p-3 sm:p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                      Personal Records
                    </span>
                    <FaTrophy className="text-green-500 text-sm sm:text-base" />
                  </div>
                  <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                    {Object.keys(prs).length}
                  </p>
                </div>
              </div>
            </div>

            {/* Tips */}
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 sm:p-6">
              <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white mb-3">
                Tracking Tips
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-orange-500 mt-1">•</span>
                  <span>
                    Track your max weight for each exercise to monitor strength
                    gains
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-500 mt-1">•</span>
                  <span>Record performance immediately after your workout</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-500 mt-1">•</span>
                  <span>
                    Focus on progressive overload - aim to increase weight or
                    reps weekly
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-500 mt-1">•</span>
                  <span>
                    Use notes to track form improvements or challenges
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProgressStatus;
