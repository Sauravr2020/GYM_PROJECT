import React, { createContext, useContext, useState } from "react";

const ChatBotContext = createContext();

export const useChatBot = () => {
  const context = useContext(ChatBotContext);
  if (!context) {
    throw new Error("useChatBot must be used within ChatBotProvider");
  }
  return context;
};

export const ChatBotProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);

  const openChat = () => setIsOpen(true);
  const closeChat = () => setIsOpen(false);
  const toggleChat = () => setIsOpen((prev) => !prev);

  return (
    <ChatBotContext.Provider value={{ isOpen, openChat, closeChat, toggleChat }}>
      {children}
    </ChatBotContext.Provider>
  );
};

