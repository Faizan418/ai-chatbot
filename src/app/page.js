"use client";
import React, { useState, useRef, useEffect } from "react";

export default function Chatbot() {
  const [messages, setMessages] = useState([]); // Chat History
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);

  const bottomRef = useRef(null);

  // Auto scroll down
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function generateAnswer() {
    if (!question.trim()) return;

    // Add user message to chat history
    const userMsg = { role: "user", text: question };
    setMessages((prev) => [...prev, userMsg]);
    setQuestion("");
    setLoading(true);

    // Call API
    const res = await fetch("/api/gemini", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt: userMsg.text }),
    });

    const data = await res.json();

    // Add bot response
    const botMsg = { role: "bot", text: data.answer || "No response" };
    setMessages((prev) => [...prev, botMsg]);

    setLoading(false);
  }

  return (
    <div className="h-screen w-full flex flex-col bg-gray-100">
      
      {/* Header */}
      <div className="w-full bg-white shadow p-4 text-center text-2xl font-bold tracking-wide">
        Faizan AI Chat
      </div>

      {/* Chat Section */}
      <div className="flex-1 p-5 overflow-y-auto space-y-4">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex w-full ${
              msg.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-[75%] p-3 rounded-2xl text-lg shadow 
                ${
                  msg.role === "user"
                    ? "bg-blue-600 text-white rounded-br-none"
                    : "bg-white text-gray-800 rounded-bl-none"
                }`}
            >
              {msg.text}
            </div>
          </div>
        ))}

        {/* Typing Loader */}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-white p-3 rounded-2xl shadow text-gray-600">
              Thinking...
            </div>
          </div>
        )}

        <div ref={bottomRef}></div>
      </div>

      {/* Bottom Input Box */}
      <div className="p-4 bg-white shadow-lg flex gap-3 items-center border-t">

        <textarea
          className="flex-1 border border-gray-300 rounded-xl p-3 
                     focus:ring-2 focus:ring-blue-400 focus:outline-none 
                     text-gray-700 resize-none"
          placeholder="Write your message..."
          rows={2}
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={(e) =>
            e.key === "Enter" && !e.shiftKey && generateAnswer()
          }
        />

        <button
          onClick={generateAnswer}
          className="bg-blue-600 text-white px-6 py-3 rounded-xl font-medium 
                     shadow hover:bg-blue-700 transition"
        >
          Send
        </button>

      </div>
    </div>
  );
}
