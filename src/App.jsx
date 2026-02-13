import React, { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { DarkModeProvider } from "./context/DarkModeContext";
import { ChatBotProvider } from "./context/ChatBotContext";

// Lazy load components
const ChatBot = lazy(() => import("./components/ChatBot"));
const AdminLayout = lazy(() => import("./page/dashboard/AdminLayout"));

function App() {
  return (
    <DarkModeProvider>
      <ChatBotProvider>
        <BrowserRouter>
          <Suspense
            fallback={
              <div className="flex items-center justify-center min-h-screen bg-gray-900">
                <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-orange-500"></div>
              </div>
            }
          >
            <Routes>
              {/* ADMIN ROUTES */}
              <Route path="/*" element={<AdminLayout />} />
            </Routes>
            <ChatBot />
          </Suspense>
        </BrowserRouter>
      </ChatBotProvider>
    </DarkModeProvider>
  );
}

export default App;
