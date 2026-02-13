import React, { useState, useEffect, lazy, Suspense } from "react";
import { Routes, Route, useLocation, useNavigate } from "react-router-dom";
import ScrollToTop from "../../components/ScrollToTop";
import AdminNavbar from "../../components/Navbar";
import AdminSidebar from "../../components/Sidebar";

// Lazy load all page components for better code splitting
const LandingPage = lazy(() => import("../landingPage/LandingPage"));
const LoginPage = lazy(() => import("../login/LoginPage"));
const CreateAccount = lazy(() => import("../login/CreateAccount"));
const Dashboard = lazy(() => import("./Dashboard"));
const BeginnerFullBody = lazy(
  () => import("./WorkoutPlans/BeginnerFullBody/BeginnerFullBody"),
);
const PPL = lazy(() => import("./WorkoutPlans/PPL/PPL"));
const FatLossHIIT = lazy(
  () => import("./WorkoutPlans/FatLossHIIT/FatLossHIIT"),
);
const HighProteinDiet = lazy(
  () => import("./NutritionGuides/HighProteinDiet/HighProteinDiet"),
);
const FatLossDiet = lazy(
  () => import("./NutritionGuides/FatLossDiet/FatLossDiet"),
);
const BodyMetrics = lazy(
  () => import("./ProgressTracking/BodyMetrics/BodyMetrics"),
);
const ProgressStatus = lazy(
  () => import("./ProgressTracking/ProgressStatus/ProgressStatus"),
);
const Setting = lazy(() => import("./setting/Setting"));
const HelpCenter = lazy(() => import("./HelpCenter/HelpCenter"));

// Loading fallback component
const PageLoader = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
  </div>
);

function AdminLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  // Check authentication for dashboard routes
  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    const isLoginPage = location.pathname === "/login";
    const isLandingPage = location.pathname === "/";
    const isSignupPage = location.pathname === "/signup";

    // If trying to access dashboard without login, redirect to login
    if (!isLoggedIn && !isLoginPage && !isLandingPage && !isSignupPage) {
      navigate("/login");
    }
  }, [location.pathname, navigate]);

  // If on root path, show landing page
  if (location.pathname === "/") {
    return (
      <Suspense fallback={<PageLoader />}>
        <LandingPage />
      </Suspense>
    );
  }

  // If on login path, show login page
  if (location.pathname === "/login") {
    return (
      <Suspense fallback={<PageLoader />}>
        <LoginPage />
      </Suspense>
    );
  }

  // If on signup path, show create account page
  if (location.pathname === "/signup") {
    return (
      <Suspense fallback={<PageLoader />}>
        <CreateAccount />
      </Suspense>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-orange-50/30 to-red-50/20 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-orange-200/20 to-red-200/20 dark:from-orange-900/10 dark:to-red-900/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-red-200/20 to-orange-200/20 dark:from-red-900/10 dark:to-orange-900/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-orange-100/10 to-red-100/10 dark:from-orange-900/5 dark:to-red-900/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-0 px-5 sm:px-10 sm:ml-6 py-8">
        <AdminNavbar
          isSidebarOpen={isSidebarOpen}
          toggleSidebar={toggleSidebar}
        />
        <div className="flex">
          <AdminSidebar isOpen={isSidebarOpen} onClose={closeSidebar} />
          <main className="flex-1 lg:ml-64 pt-16 w-full">
            <ScrollToTop />
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route
                  path="/beginner-full-body"
                  element={<BeginnerFullBody />}
                />
                <Route path="/ppl" element={<PPL />} />
                <Route path="/fat-loss-hiit" element={<FatLossHIIT />} />
                <Route
                  path="/high-protein-diet"
                  element={<HighProteinDiet />}
                />
                <Route path="/fat-loss-diet" element={<FatLossDiet />} />
                <Route path="/body-metrics" element={<BodyMetrics />} />
                <Route path="/performance" element={<ProgressStatus />} />
                <Route path="/settings" element={<Setting />} />
                <Route path="/help" element={<HelpCenter />} />
              </Routes>
            </Suspense>
          </main>
        </div>
      </div>
    </div>
  );
}

export default AdminLayout;
