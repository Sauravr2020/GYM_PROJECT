import React, { useState, useRef, useEffect } from "react";
import {
  FaDumbbell,
  FaTimes,
  FaPaperPlane,
  FaFire,
  FaHeartbeat,
} from "react-icons/fa";
import { useDarkMode } from "../context/DarkModeContext";
import { useChatBot } from "../context/ChatBotContext";
import chatbotImage from "../assets/chatbot.jpg";

const ChatBot = () => {
  const { isOpen, closeChat, toggleChat } = useChatBot();
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "💪 Namaste! Main FitLife ka AI Assistant hoon! Aap mujhse workout plans, nutrition tips, ya kisi bhi fitness-related sawaal pooch sakte hain. Kaise help kar sakta hoon?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const { darkMode } = useDarkMode();

  // Dragging state
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const chatWindowRef = useRef(null);
  const buttonRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  // Handle outside click to close chat
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        isOpen &&
        chatWindowRef.current &&
        buttonRef.current &&
        !chatWindowRef.current.contains(event.target) &&
        !buttonRef.current.contains(event.target)
      ) {
        closeChat();
      }
    };

    if (isOpen) {
      // Add event listener with a small delay to prevent immediate close on open
      const timeoutId = setTimeout(() => {
        document.addEventListener("mousedown", handleClickOutside);
      }, 100);

      return () => {
        clearTimeout(timeoutId);
        document.removeEventListener("mousedown", handleClickOutside);
      };
    }
  }, [isOpen, closeChat]);

  // Handle dragging
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (isDragging) {
        const newX = e.clientX - dragOffset.x;
        const newY = e.clientY - dragOffset.y;

        // Keep within viewport bounds
        const maxX =
          window.innerWidth - (chatWindowRef.current?.offsetWidth || 400);
        const maxY =
          window.innerHeight - (chatWindowRef.current?.offsetHeight || 600);

        setPosition({
          x: Math.max(0, Math.min(newX, maxX)),
          y: Math.max(0, Math.min(newY, maxY)),
        });
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
      document.body.style.userSelect = "none"; // Prevent text selection while dragging
    }

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
      document.body.style.userSelect = "";
    };
  }, [isDragging, dragOffset]);

  const handleMouseDown = (e) => {
    if (chatWindowRef.current) {
      const rect = chatWindowRef.current.getBoundingClientRect();
      setDragOffset({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
      setIsDragging(true);
    }
  };

  const getAIResponseFromBackend = async (userMessage) => {
    const response = await fetch("http://localhost:5000/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: userMessage,
      }),
    });

    if (!response.ok) {
      throw new Error("Backend error");
    }

    const data = await response.json();
    return data.reply;
  };

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMessage = {
      role: "user",
      content: input.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    const currentInput = input;
    setInput("");
    setLoading(true);

    try {
      const aiResponse = await getAIResponseFromBackend(currentInput);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: aiResponse,
          timestamp: new Date(),
        },
      ]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "😅 Sorry, server se response nahi aaya. Please try again!",
          timestamp: new Date(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const quickReplies = [
    { text: "💪 Workout Plans", query: "Tell me about workout plans" },
    { text: "🥗 Diet Plans", query: "What diet plans do you have?" },
    { text: "📊 Progress Tips", query: "How to track progress?" },
    { text: "🔥 Fat Loss", query: "How to lose weight?" },
  ];

  const handleQuickReply = (query) => {
    setInput(query);
    setTimeout(() => {
      sendMessage();
    }, 100);
  };

  return (
    <>
      {/* Floating Chat Button */}
      <button
        ref={buttonRef}
        onClick={toggleChat}
        className={`fixed bottom-6 right-6 z-[60] bg-white dark:bg-gray-800 rounded-full shadow-2xl active:scale-95 transition-all duration-300 group cursor-move ${
          isOpen ? "rotate-90" : ""
        }`}
        style={{
          transform: isOpen ? "rotate(90deg)" : "none",
        }}
        aria-label="Open chat">
        {isOpen ? (
          <div className="p-4">
            <FaTimes
              size={24}
              className="text-orange-500 transition-transform duration-300"
            />
          </div>
        ) : (
          <div className="relative p-2 group">
            <img
              src={chatbotImage}
              alt="Chatbot"
              className="w-12 h-12 object-contain group-hover:scale-110 transition-transform duration-300 animate-float"
              style={{
                filter: darkMode
                  ? "drop-shadow(0 4px 12px rgba(255, 255, 255, 0.6))"
                  : "drop-shadow(0 4px 12px rgba(0, 0, 0, 0.6))",
              }}
            />
            {/* Hello Tooltip */}
            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
              <div className="bg-gray-900 dark:bg-gray-700 text-white text-xs font-semibold px-3 py-1.5 rounded-lg shadow-lg whitespace-nowrap">
                Hello! 👋
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-1">
                  <div className="w-2 h-2 bg-gray-900 dark:bg-gray-700 rotate-45"></div>
                </div>
              </div>
            </div>
          </div>
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div
          ref={chatWindowRef}
          className={`fixed z-[60] w-[90vw] sm:w-[400px] h-[calc(100vh-2rem)] ${
            darkMode ? "bg-gray-800" : "bg-white"
          } rounded-3xl shadow-2xl flex flex-col border-2 ${
            darkMode ? "border-gray-700" : "border-gray-200"
          } overflow-hidden animate-slideIn`}
          style={{
            top: position.y || "1rem",
            right: position.x ? "auto" : "1.5rem",
            left: position.x ? `${position.x}px` : "auto",
            cursor: isDragging ? "grabbing" : "default",
          }}>
          {/* Header with Gradient - Draggable */}
          <div
            onMouseDown={handleMouseDown}
            className="bg-gradient-to-r from-orange-500 via-orange-600 to-red-500 text-white p-5 flex items-center justify-between shadow-lg cursor-move select-none">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 backdrop-blur-sm rounded-full p-1.5 overflow-hidden">
                <img
                  src={chatbotImage}
                  alt="Chatbot"
                  className="w-10 h-10 object-contain animate-float"
                  style={{
                    filter: darkMode
                      ? "drop-shadow(0 4px 12px rgba(255, 255, 255, 0.6))"
                      : "drop-shadow(0 4px 12px rgba(0, 0, 0, 0.6))",
                  }}
                />
              </div>
              <div>
                <h3 className="font-bold text-lg">FitLife Assistant</h3>
                <p className="text-xs text-white/90 flex items-center gap-1">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                  Online
                </p>
              </div>
            </div>
            <button
              onClick={closeChat}
              className="hover:bg-white/20 rounded-full p-2 transition-colors cursor-pointer"
              onMouseDown={(e) => e.stopPropagation()}>
              <FaTimes size={18} />
            </button>
          </div>

          {/* Messages Container */}
          <div
            className="flex-1 overflow-y-auto p-5 space-y-4 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800"
            onMouseDown={(e) => e.stopPropagation()}>
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                } animate-fadeIn`}>
                <div
                  className={`flex items-start gap-2 max-w-[85%] ${
                    msg.role === "user" ? "flex-row-reverse" : "flex-row"
                  }`}>
                  {/* Avatar */}
                  <div
                    className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                      msg.role === "user"
                        ? "bg-gradient-to-r from-orange-500 to-red-500"
                        : "bg-gradient-to-r from-blue-500 to-purple-500"
                    }`}>
                    {msg.role === "user" ? (
                      <FaFire size={14} className="text-white" />
                    ) : (
                      <FaHeartbeat size={14} className="text-white" />
                    )}
                  </div>

                  {/* Message Bubble */}
                  <div
                    className={`rounded-2xl px-4 py-3 shadow-md ${
                      msg.role === "user"
                        ? "bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-tr-sm"
                        : darkMode
                        ? "bg-gray-700 text-gray-100 rounded-tl-sm"
                        : "bg-white text-gray-800 border border-gray-200 rounded-tl-sm"
                    }`}>
                    <p className="text-sm whitespace-pre-line leading-relaxed">
                      {msg.content}
                    </p>
                    <span
                      className={`text-xs mt-1 block ${
                        msg.role === "user"
                          ? "text-white/70"
                          : darkMode
                          ? "text-gray-400"
                          : "text-gray-500"
                      }`}>
                      {msg.timestamp.toLocaleTimeString("en-IN", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                </div>
              </div>
            ))}

            {/* Loading Indicator */}
            {loading && (
              <div className="flex justify-start animate-fadeIn">
                <div className="flex items-start gap-2">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center bg-gradient-to-r from-blue-500 to-purple-500`}>
                    <FaHeartbeat size={14} className="text-white" />
                  </div>
                  <div
                    className={`rounded-2xl px-4 py-3 shadow-md rounded-tl-sm ${
                      darkMode
                        ? "bg-gray-700"
                        : "bg-white border border-gray-200"
                    }`}>
                    <div className="flex gap-1.5">
                      <div
                        className="w-2 h-2 bg-orange-500 rounded-full animate-bounce"
                        style={{ animationDelay: "0s" }}></div>
                      <div
                        className="w-2 h-2 bg-orange-500 rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}></div>
                      <div
                        className="w-2 h-2 bg-orange-500 rounded-full animate-bounce"
                        style={{ animationDelay: "0.4s" }}></div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Replies */}
          {messages.length === 1 && !loading && (
            <div
              className="px-5 py-3 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50"
              onMouseDown={(e) => e.stopPropagation()}>
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-2 font-semibold">
                Quick Questions:
              </p>
              <div className="flex flex-wrap gap-2">
                {quickReplies.map((reply, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleQuickReply(reply.query)}
                    className="text-xs px-3 py-1.5 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-full hover:bg-gradient-to-r hover:from-orange-500 hover:to-red-500 hover:text-white hover:border-transparent transition-all duration-200">
                    {reply.text}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input Area */}
          <div
            className={`p-4 border-t-2 ${
              darkMode
                ? "border-gray-700 bg-gray-800"
                : "border-gray-200 bg-white"
            }`}
            onMouseDown={(e) => e.stopPropagation()}>
            <div className="flex gap-2 items-center">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) =>
                  e.key === "Enter" && !e.shiftKey && sendMessage()
                }
                placeholder="Type your message..."
                className={`flex-1 px-4 py-3 rounded-full focus:outline-none focus:ring-1 focus:ring-orange-500 transition-all ${
                  darkMode
                    ? "bg-gray-700 text-white placeholder-gray-400 border border-gray-600"
                    : "bg-gray-100 text-gray-800 placeholder-gray-500 border border-gray-200"
                }`}
                disabled={loading}
              />
              <button
                onClick={sendMessage}
                disabled={loading || !input.trim()}
                className={`bg-gradient-to-r from-orange-500 to-red-500 text-white p-3 rounded-full hover:scale-110 active:scale-95 transition-all duration-200 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 ${
                  input.trim() ? "animate-pulse" : ""
                }`}>
                <FaPaperPlane size={16} />
              </button>
            </div>
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-2 text-center">
              Press Enter to send • Shift+Enter for new line
            </p>
          </div>
        </div>
      )}

      {/* Custom Animations */}
      <style>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(100%);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        .animate-slideIn {
          animation: slideIn 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </>
  );
};

export default ChatBot;
