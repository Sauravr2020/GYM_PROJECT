import React, { useState, useEffect } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import {
  FaWeight,
  FaRulerVertical,
  FaChartLine,
  FaCalendarAlt,
  FaSave,
  FaTrash,
  FaEdit,
} from "react-icons/fa";
import { MdFitnessCenter } from "react-icons/md";

function BodyMetrics() {
  const [measurements, setMeasurements] = useState({
    date: new Date().toISOString().split("T")[0],
    weight: "",
    bodyFat: "",
    chest: "",
    waist: "",
    hips: "",
    leftArm: "",
    rightArm: "",
    leftThigh: "",
    rightThigh: "",
    neck: "",
    shoulders: "",
  });

  const [selectedDate, setSelectedDate] = useState(new Date());
  const [savedMeasurements, setSavedMeasurements] = useState(() => {
    const saved = localStorage.getItem("bodyMetrics");
    return saved ? JSON.parse(saved) : [];
  });
  const [editingIndex, setEditingIndex] = useState(null);

  // Save measurements to localStorage
  useEffect(() => {
    if (savedMeasurements.length > 0) {
      localStorage.setItem("bodyMetrics", JSON.stringify(savedMeasurements));
    }
  }, [savedMeasurements]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setMeasurements({
      ...measurements,
      [name]: value,
    });
  };

  const handleSave = () => {
    if (editingIndex !== null) {
      // Update existing measurement
      const updated = [...savedMeasurements];
      updated[editingIndex] = measurements;
      setSavedMeasurements(updated);
      setEditingIndex(null);
    } else {
      // Add new measurement
      setSavedMeasurements([...savedMeasurements, measurements]);
    }
    // Reset form
    setMeasurements({
      date: new Date().toISOString().split("T")[0],
      weight: "",
      bodyFat: "",
      chest: "",
      waist: "",
      hips: "",
      leftArm: "",
      rightArm: "",
      leftThigh: "",
      rightThigh: "",
      neck: "",
      shoulders: "",
    });
  };

  const handleEdit = (index) => {
    setMeasurements(savedMeasurements[index]);
    setEditingIndex(index);
  };

  const handleDelete = (index) => {
    const updated = savedMeasurements.filter((_, i) => i !== index);
    setSavedMeasurements(updated);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const getLatestMeasurement = (field) => {
    if (savedMeasurements.length === 0) return null;
    const latest = savedMeasurements[savedMeasurements.length - 1];
    return latest[field] || "-";
  };

  const getProgress = (field) => {
    if (savedMeasurements.length < 2) return null;
    const latest = parseFloat(
      savedMeasurements[savedMeasurements.length - 1][field],
    );
    const previous = parseFloat(
      savedMeasurements[savedMeasurements.length - 2][field],
    );
    if (isNaN(latest) || isNaN(previous)) return null;
    const diff = latest - previous;
    return {
      value: diff.toFixed(1),
      isPositive:
        field === "weight" || field === "bodyFat" ? diff < 0 : diff > 0,
    };
  };

  return (
    <div className="min-h-screen">
      <div className="mx-auto">
        {/* Header Section */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 sm:p-6 mb-4 sm:mb-6">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
                Body Metrics Tracker
              </h1>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300">
                Track your body measurements and monitor your progress over time
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-600 dark:text-gray-400">
              <FaCalendarAlt className="text-orange-500" />
              <span>
                Last Updated:{" "}
                {savedMeasurements.length > 0
                  ? formatDate(
                      savedMeasurements[savedMeasurements.length - 1].date,
                    )
                  : "Never"}
              </span>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Input Form */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 sm:p-6 mb-4 sm:mb-6">
              <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-4">
                {editingIndex !== null
                  ? "Edit Measurement"
                  : "Add New Measurement"}
              </h2>

              <div className="space-y-4">
                {/* Date */}
                <div>
                  <label
                    htmlFor="body-metrics-date"
                    className="block font-medium text-sm text-gray-700 dark:text-gray-300 mb-1.5"
                  >
                    <FaCalendarAlt className="inline mr-2 text-orange-500" />
                    Date
                  </label>
                  <div className="relative">
                    <DatePicker
                      id="body-metrics-date"
                      selected={selectedDate}
                      onChange={(date) => {
                        setSelectedDate(date);
                        setMeasurements((prev) => ({
                          ...prev,
                          date: date.toISOString().split("T")[0],
                        }));
                      }}
                      dateFormat="dd/MM/yyyy"
                      className="w-full px-4 py-2 pr-10 border border-gray-200 dark:border-gray-700 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-1 focus:ring-orange-500 text-sm sm:text-base cursor-pointer"
                      ariaLabelledBy="body-metrics-date"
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

                {/* Weight and Body Fat */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="body-weight"
                      className="block font-medium text-sm text-gray-700 dark:text-gray-300 mb-1.5"
                    >
                      <FaWeight className="inline mr-2 text-orange-500" />
                      Weight (kg)
                    </label>
                    <input
                      id="body-weight"
                      type="number"
                      name="weight"
                      value={measurements.weight}
                      onChange={handleInputChange}
                      placeholder="e.g., 75.5"
                      step="0.1"
                      className="w-full px-4 py-2 border border-gray-200 dark:border-gray-700 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-1 focus:ring-orange-500 text-sm sm:text-base placeholder-gray-400 dark:placeholder-gray-500"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="body-fat"
                      className="block font-medium text-sm text-gray-700 dark:text-gray-300 mb-1.5"
                    >
                      <FaChartLine className="inline mr-2 text-red-500" />
                      Body Fat (%)
                    </label>
                    <input
                      id="body-fat"
                      type="number"
                      name="bodyFat"
                      value={measurements.bodyFat}
                      onChange={handleInputChange}
                      placeholder="e.g., 15.5"
                      step="0.1"
                      className="w-full px-4 py-2 border border-gray-200 dark:border-gray-700 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-1 focus:ring-orange-500 text-sm sm:text-base placeholder-gray-400 dark:placeholder-gray-500"
                    />
                  </div>
                </div>

                {/* Chest, Waist, Hips */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label
                      htmlFor="body-chest"
                      className="block font-medium text-sm text-gray-700 dark:text-gray-300 mb-1.5"
                    >
                      <FaRulerVertical className="inline mr-2 text-blue-500" />
                      Chest (cm)
                    </label>
                    <input
                      id="body-chest"
                      type="number"
                      name="chest"
                      value={measurements.chest}
                      onChange={handleInputChange}
                      placeholder="e.g., 100"
                      step="0.1"
                      className="w-full px-4 py-2 border border-gray-200 dark:border-gray-700 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-1 focus:ring-orange-500 text-sm sm:text-base placeholder-gray-400 dark:placeholder-gray-500"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="body-waist"
                      className="block font-medium text-sm text-gray-700 dark:text-gray-300 mb-1.5"
                    >
                      <FaRulerVertical className="inline mr-2 text-red-500" />
                      Waist (cm)
                    </label>
                    <input
                      id="body-waist"
                      type="number"
                      name="waist"
                      value={measurements.waist}
                      onChange={handleInputChange}
                      placeholder="e.g., 85"
                      step="0.1"
                      className="w-full px-4 py-2 border border-gray-200 dark:border-gray-700 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-1 focus:ring-orange-500 text-sm sm:text-base placeholder-gray-400 dark:placeholder-gray-500"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="body-hips"
                      className="block font-medium text-sm text-gray-700 dark:text-gray-300 mb-1.5"
                    >
                      <FaRulerVertical className="inline mr-2 text-purple-500" />
                      Hips (cm)
                    </label>
                    <input
                      id="body-hips"
                      type="number"
                      name="hips"
                      value={measurements.hips}
                      onChange={handleInputChange}
                      placeholder="e.g., 95"
                      step="0.1"
                      className="w-full px-4 py-2 border border-gray-200 dark:border-gray-700 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-1 focus:ring-orange-500 text-sm sm:text-base placeholder-gray-400 dark:placeholder-gray-500"
                    />
                  </div>
                </div>

                {/* Arms */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="body-left-arm"
                      className="block font-medium text-sm text-gray-700 dark:text-gray-300 mb-1.5"
                    >
                      <MdFitnessCenter className="inline mr-2 text-green-500" />
                      Left Arm (cm)
                    </label>
                    <input
                      id="body-left-arm"
                      type="number"
                      name="leftArm"
                      value={measurements.leftArm}
                      onChange={handleInputChange}
                      placeholder="e.g., 35"
                      step="0.1"
                      className="w-full px-4 py-2 border border-gray-200 dark:border-gray-700 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-1 focus:ring-orange-500 text-sm sm:text-base placeholder-gray-400 dark:placeholder-gray-500"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="body-right-arm"
                      className="block font-medium text-sm text-gray-700 dark:text-gray-300 mb-1.5"
                    >
                      <MdFitnessCenter className="inline mr-2 text-green-500" />
                      Right Arm (cm)
                    </label>
                    <input
                      id="body-right-arm"
                      type="number"
                      name="rightArm"
                      value={measurements.rightArm}
                      onChange={handleInputChange}
                      placeholder="e.g., 35.5"
                      step="0.1"
                      className="w-full px-4 py-2 border border-gray-200 dark:border-gray-700 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-1 focus:ring-orange-500 text-sm sm:text-base placeholder-gray-400 dark:placeholder-gray-500"
                    />
                  </div>
                </div>

                {/* Thighs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="body-left-thigh"
                      className="block font-medium text-sm text-gray-700 dark:text-gray-300 mb-1.5"
                    >
                      <FaRulerVertical className="inline mr-2 text-yellow-500" />
                      Left Thigh (cm)
                    </label>
                    <input
                      id="body-left-thigh"
                      type="number"
                      name="leftThigh"
                      value={measurements.leftThigh}
                      onChange={handleInputChange}
                      placeholder="e.g., 55"
                      step="0.1"
                      className="w-full px-4 py-2 border border-gray-200 dark:border-gray-700 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-1 focus:ring-orange-500 text-sm sm:text-base placeholder-gray-400 dark:placeholder-gray-500"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="body-right-thigh"
                      className="block font-medium text-sm text-gray-700 dark:text-gray-300 mb-1.5"
                    >
                      <FaRulerVertical className="inline mr-2 text-yellow-500" />
                      Right Thigh (cm)
                    </label>
                    <input
                      id="body-right-thigh"
                      type="number"
                      name="rightThigh"
                      value={measurements.rightThigh}
                      onChange={handleInputChange}
                      placeholder="e.g., 55.5"
                      step="0.1"
                      className="w-full px-4 py-2 border border-gray-200 dark:border-gray-700 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-1 focus:ring-orange-500 text-sm sm:text-base placeholder-gray-400 dark:placeholder-gray-500"
                    />
                  </div>
                </div>

                {/* Neck and Shoulders */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="body-neck"
                      className="block font-medium text-sm text-gray-700 dark:text-gray-300 mb-1.5"
                    >
                      <FaRulerVertical className="inline mr-2 text-indigo-500" />
                      Neck (cm)
                    </label>
                    <input
                      id="body-neck"
                      type="number"
                      name="neck"
                      value={measurements.neck}
                      onChange={handleInputChange}
                      placeholder="e.g., 38"
                      step="0.1"
                      className="w-full px-4 py-2 border border-gray-200 dark:border-gray-700 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-1 focus:ring-orange-500 text-sm sm:text-base placeholder-gray-400 dark:placeholder-gray-500"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="body-shoulders"
                      className="block font-medium text-sm text-gray-700 dark:text-gray-300 mb-1.5"
                    >
                      <FaRulerVertical className="inline mr-2 text-pink-500" />
                      Shoulders (cm)
                    </label>
                    <input
                      id="body-shoulders"
                      type="number"
                      name="shoulders"
                      value={measurements.shoulders}
                      onChange={handleInputChange}
                      placeholder="e.g., 110"
                      step="0.1"
                      className="w-full px-4 py-2 border border-gray-200 dark:border-gray-700 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-1 focus:ring-orange-500 text-sm sm:text-base placeholder-gray-400 dark:placeholder-gray-500"
                    />
                  </div>
                </div>

                <button
                  onClick={handleSave}
                  className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-red-600 transition-all flex items-center justify-center gap-2 text-sm sm:text-base"
                >
                  <FaSave />{" "}
                  {editingIndex !== null
                    ? "Update Measurement"
                    : "Save Measurement"}
                </button>
              </div>
            </div>

            {/* Measurements History */}
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 sm:p-6">
              <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-4">
                Measurement History
              </h2>
              {savedMeasurements.length === 0 ? (
                <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                  <FaChartLine className="text-4xl mx-auto mb-2 text-gray-300 dark:text-gray-600" />
                  <p className="text-sm sm:text-base">
                    No measurements recorded yet
                  </p>
                  <p className="text-xs sm:text-sm">
                    Add your first measurement above
                  </p>
                </div>
              ) : (
                <>
                  {/* Desktop Table View */}
                  <div className="hidden lg:block overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-gray-200 dark:border-gray-700">
                          <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                            Date
                          </th>
                          <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                            Weight
                          </th>
                          <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                            Body Fat
                          </th>
                          <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                            Chest
                          </th>
                          <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                            Waist
                          </th>
                          <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {savedMeasurements
                          .slice()
                          .reverse()
                          .map((measurement, index) => {
                            const actualIndex =
                              savedMeasurements.length - 1 - index;
                            return (
                              <tr
                                key={index}
                                className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700"
                              >
                                <td className="py-3 px-4 text-sm text-gray-700 dark:text-gray-300">
                                  {formatDate(measurement.date)}
                                </td>
                                <td className="py-3 px-4 text-sm text-gray-700 dark:text-gray-300">
                                  {measurement.weight || "-"} kg
                                </td>
                                <td className="py-3 px-4 text-sm text-gray-700 dark:text-gray-300">
                                  {measurement.bodyFat || "-"}%
                                </td>
                                <td className="py-3 px-4 text-sm text-gray-700 dark:text-gray-300">
                                  {measurement.chest || "-"} cm
                                </td>
                                <td className="py-3 px-4 text-sm text-gray-700 dark:text-gray-300">
                                  {measurement.waist || "-"} cm
                                </td>
                                <td className="py-3 px-4">
                                  <div className="flex gap-2">
                                    <button
                                      onClick={() => handleEdit(actualIndex)}
                                      className="p-1.5 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded transition-all"
                                    >
                                      <FaEdit />
                                    </button>
                                    <button
                                      onClick={() => handleDelete(actualIndex)}
                                      className="p-1.5 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 rounded transition-all"
                                    >
                                      <FaTrash />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            );
                          })}
                      </tbody>
                    </table>
                  </div>

                  {/* Mobile Card View */}
                  <div className="lg:hidden space-y-4">
                    {savedMeasurements
                      .slice()
                      .reverse()
                      .map((measurement, index) => {
                        const actualIndex =
                          savedMeasurements.length - 1 - index;
                        return (
                          <div
                            key={index}
                            className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 border border-gray-200 dark:border-gray-600"
                          >
                            <div className="flex justify-between items-start mb-3">
                              <div>
                                <p className="font-semibold text-gray-900 dark:text-white text-sm">
                                  {formatDate(measurement.date)}
                                </p>
                              </div>
                              <div className="flex gap-2">
                                <button
                                  onClick={() => handleEdit(actualIndex)}
                                  className="p-1.5 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded transition-all"
                                >
                                  <FaEdit />
                                </button>
                                <button
                                  onClick={() => handleDelete(actualIndex)}
                                  className="p-1.5 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 rounded transition-all"
                                >
                                  <FaTrash />
                                </button>
                              </div>
                            </div>
                            <div className="grid grid-cols-2 gap-3 text-sm">
                              <div>
                                <span className="text-gray-600 dark:text-gray-400">
                                  Weight:
                                </span>
                                <p className="font-semibold text-gray-900 dark:text-white">
                                  {measurement.weight || "-"} kg
                                </p>
                              </div>
                              <div>
                                <span className="text-gray-600 dark:text-gray-400">
                                  Body Fat:
                                </span>
                                <p className="font-semibold text-gray-900 dark:text-white">
                                  {measurement.bodyFat || "-"}%
                                </p>
                              </div>
                              <div>
                                <span className="text-gray-600 dark:text-gray-400">
                                  Chest:
                                </span>
                                <p className="font-semibold text-gray-900 dark:text-white">
                                  {measurement.chest || "-"} cm
                                </p>
                              </div>
                              <div>
                                <span className="text-gray-600 dark:text-gray-400">
                                  Waist:
                                </span>
                                <p className="font-semibold text-gray-900 dark:text-white">
                                  {measurement.waist || "-"} cm
                                </p>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Quick Stats Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 sm:p-6 mb-4 sm:mb-6">
              <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-4">
                Current Stats
              </h2>
              <div className="space-y-4">
                <div className="p-3 sm:p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg border border-orange-200 dark:border-orange-800">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                      Weight
                    </span>
                    {getProgress("weight") && (
                      <span
                        className={`text-xs font-semibold ${
                          getProgress("weight").isPositive
                            ? "text-green-600 dark:text-green-400"
                            : "text-red-600 dark:text-red-400"
                        }`}
                      >
                        {getProgress("weight").isPositive ? "↓" : "↑"}{" "}
                        {Math.abs(getProgress("weight").value)} kg
                      </span>
                    )}
                  </div>
                  <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                    {getLatestMeasurement("weight") || "-"} kg
                  </p>
                </div>

                <div className="p-3 sm:p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                      Body Fat
                    </span>
                    {getProgress("bodyFat") && (
                      <span
                        className={`text-xs font-semibold ${
                          getProgress("bodyFat").isPositive
                            ? "text-green-600 dark:text-green-400"
                            : "text-red-600 dark:text-red-400"
                        }`}
                      >
                        {getProgress("bodyFat").isPositive ? "↓" : "↑"}{" "}
                        {Math.abs(getProgress("bodyFat").value)}%
                      </span>
                    )}
                  </div>
                  <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                    {getLatestMeasurement("bodyFat") || "-"}%
                  </p>
                </div>

                <div className="p-3 sm:p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                      Chest
                    </span>
                    {getProgress("chest") && (
                      <span
                        className={`text-xs font-semibold ${
                          getProgress("chest").isPositive
                            ? "text-green-600 dark:text-green-400"
                            : "text-red-600 dark:text-red-400"
                        }`}
                      >
                        {getProgress("chest").isPositive ? "↑" : "↓"}{" "}
                        {Math.abs(getProgress("chest").value)} cm
                      </span>
                    )}
                  </div>
                  <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                    {getLatestMeasurement("chest") || "-"} cm
                  </p>
                </div>

                <div className="p-3 sm:p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                      Waist
                    </span>
                    {getProgress("waist") && (
                      <span
                        className={`text-xs font-semibold ${
                          getProgress("waist").isPositive
                            ? "text-green-600 dark:text-green-400"
                            : "text-red-600 dark:text-red-400"
                        }`}
                      >
                        {getProgress("waist").isPositive ? "↑" : "↓"}{" "}
                        {Math.abs(getProgress("waist").value)} cm
                      </span>
                    )}
                  </div>
                  <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                    {getLatestMeasurement("waist") || "-"} cm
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
                    Measure at the same time of day (morning recommended)
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-500 mt-1">•</span>
                  <span>Use the same measuring tape for consistency</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-500 mt-1">•</span>
                  <span>Track weekly for best progress visibility</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-500 mt-1">•</span>
                  <span>Measure on empty stomach for weight accuracy</span>
                </li>
              </ul>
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
      </div>
    </div>
  );
}

export default BodyMetrics;
