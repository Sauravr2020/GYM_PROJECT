import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { DarkModeProvider } from "./context/DarkModeContext";
import { ChatBotProvider } from "./context/ChatBotContext";
import ChatBot from "./components/ChatBot";

// ADMIN FOLDER IMPORT
import AdminLayout from "./page/dashboard/AdminLayout";

function App() {
  return (
    <DarkModeProvider>
      <ChatBotProvider>
        <BrowserRouter>
          <Routes>
            {/* ADMIN ROUTES */}
            <Route path="/*" element={<AdminLayout />} />
          </Routes>
          <ChatBot />
        </BrowserRouter>
      </ChatBotProvider>
    </DarkModeProvider>
  );
}

export default App;
