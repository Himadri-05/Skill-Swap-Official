import React, { useState, useEffect } from "react";
import "./App.css";

export default function ChatBox({ currentUser, selectedUser, goBack }) {
  const [messages, setMessages] = useState([]);
  const [msg, setMsg] = useState("");

  // Load old msgs from localStorage
  useEffect(() => {
    const chatId = `${currentUser}_${selectedUser}`;
    const saved = JSON.parse(localStorage.getItem(chatId)) || [];
    setMessages(saved);
  }, [currentUser, selectedUser]);

  const sendMessage = () => {
    if (!msg.trim()) return;

    const chatId = `${currentUser}_${selectedUser}`;

    const newMessage = {
      user: currentUser,
      text: msg,
      time: new Date().toLocaleTimeString()
    };

    const updated = [...messages, newMessage];
    setMessages(updated);
    localStorage.setItem(chatId, JSON.stringify(updated));
    setMsg("");
  };

  return (
    <div className="page-container">
      <h2 className="title">Chat with ❤️</h2>
      <p className="subtitle">{selectedUser}</p>

      <div className="scroll-list" style={{ height: "250px" }}>
        {messages.map((m, i) => (
          <div
            key={i}
            className="match-card"
            style={{
              background: m.user === currentUser ? "#d1ffd1" : "#f1f1f1",
              textAlign: m.user === currentUser ? "right" : "left"
            }}
          >
            <p><strong>{m.user === currentUser ? "You" : m.user}</strong></p>
            <p>{m.text}</p>
            <small>{m.time}</small>
          </div>
        ))}
      </div>

      <input
        className="input"
        placeholder="Type a message..."
        value={msg}
        onChange={(e) => setMsg(e.target.value)}
      />

      <button className="btn blue" onClick={sendMessage}>
        Send 🚀
      </button>

      <button className="btn red close" onClick={goBack}>
        Back
      </button>
    </div>
  );
}
