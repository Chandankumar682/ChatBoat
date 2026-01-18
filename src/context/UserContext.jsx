import React, { createContext, useState } from "react";
import run from "../gemini";

// creating Context
export const dataContext = createContext();
function UserContext({ children }) {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);
  const [activeChat, setActiveChat] = useState(null);
  const [messages, setMessages] = useState([]);

  // Set New Chat Section
  function newChat() {
    setMessages([]);
    setActiveChat(null);
    setInput("");
  }

  // input data coming
  async function sent(text) {
    // If input string empty it return nothing
    if (!text.trim()) {
      return;
    }
    setLoading(true);

    // user data set to message
    const userMsg = { role: "user", text };
    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);

    let reply = "";
    try {
      //gemini text fetched data
      reply = await run(text);
    } catch {
      reply = "Something went wrong!";
    }

    // ai data set to message
    const aiMsg = { role: "ai", text: reply };
    const finalMessages = [...updatedMessages, aiMsg];
    // main or final data message
    setMessages(finalMessages);

    setHistory((prev) => {
      // first message of new chat
      if (activeChat === null) {
        const newChatObj = {
          title: text.slice(0, 12) + "...",
          messages: finalMessages,
        };
        setActiveChat(prev.length);
        return [...prev, newChatObj];
      }

      // updated and previous message
      const copy = [...prev];
      copy[activeChat] = { ...copy[activeChat], messages: finalMessages };
      return copy;
    });

    setLoading(false);
    setInput("");
  }

  function loadHistory(chat, index) {
    setMessages(chat.messages);
    setActiveChat(index);
  }

  return (
    // providing Context
    <dataContext.Provider
      value={{
        input,
        setInput,
        sent,
        loading,
        history,
        messages,
        newChat,
        loadHistory,
      }}
    >
      {children}
    </dataContext.Provider>
  );
}

export default UserContext;
