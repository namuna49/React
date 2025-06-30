import React, { useState, useEffect, useRef } from "react";

const Chatbot = () => {
  const [messages, setMessages] = useState([
    { text: "🌸 Hello! How can I help you today?", sender: "bot" },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages, isTyping]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const newUserMessage = { text: input, sender: "user" };
    const updatedMessages = [...messages, newUserMessage];
    setMessages(updatedMessages);
    setInput("");
    setIsTyping(true);

    const past_user_inputs = updatedMessages
      .filter((m) => m.sender === "user")
      .map((m) => m.text);
    const generated_responses = updatedMessages
      .filter((m) => m.sender === "bot")
      .map((m) => m.text);

    try {
      const response = await fetch(
        "https://api-inference.huggingface.co/models/microsoft/DialoGPT-medium",
        {
          method: "POST",
          headers: {
            Authorization: "Bearer", // Replace with env in production
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            inputs: {
              past_user_inputs,
              generated_responses,
              text: input,
            },
          }),
        }
      );

      const data = await response.json();

      const botReply =
        data?.generated_text ||
        data[0]?.generated_text ||
        "❓ Something went wrong. Please try again.";

      setMessages((prev) => [...prev, { text: botReply, sender: "bot" }]);
    } catch (error) {
      console.error("Error fetching from HuggingFace:", error);
      setMessages((prev) => [
        ...prev,
        {
          text: "💔 SORRY, I ONLY LOVE DIKSHYA.",
          sender: "bot",
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="h-screen w-full bg-gradient-to-r from-[#E4C1D9] to-[#D4C0EB] flex items-center justify-center relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-black opacity-20"></div>

      <div className="relative w-full max-w-xl h-[90vh] bg-white bg-opacity-50 rounded-3xl p-8 flex flex-col space-y-6 shadow-lg backdrop-blur-md">
        <div className="text-center font-bold text-3xl text-[#FF66B2] pb-6 border-b border-gray-200">
          🌸 Chatbot
        </div>

        <div className="flex-1 overflow-y-auto py-6 space-y-5 scrollbar-thin scrollbar-thumb-[#FF66B2]">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`max-w-[80%] px-6 py-4 rounded-xl text-sm whitespace-pre-line transition-all ease-in-out transform ${
                msg.sender === "user"
                  ? "bg-gradient-to-r from-[#F7A8B8] to-[#F9C4D5] text-white self-end ml-auto shadow-lg"
                  : "bg-gradient-to-r from-[#D1D3F1] to-[#E7E8F6] text-gray-800 self-start mr-auto shadow-md"
              }`}
            >
              {msg.text}
            </div>
          ))}

          {isTyping && (
            <div className="bg-[#F7D8D8] text-gray-500 px-6 py-4 rounded-xl self-start w-fit text-sm animate-pulse">
              ⏳ Typing...
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        <div className="flex items-center gap-6 pt-4 border-t border-gray-200">
          <input
            type="text"
            className="flex-1 px-6 py-4 bg-[#F9E0E6] border border-gray-400 rounded-full text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-[#FF66B2] transition-transform duration-300 ease-in-out transform hover:scale-105"
            placeholder="Ask me anything..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />
          <button
            onClick={sendMessage}
            className="bg-gradient-to-r from-[#e04464] to-[#ed608d] hover:bg-gradient-to-l text-white px-6 py-3 rounded-full transition-all duration-300 hover:scale-105"
          >
            💬 Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;
