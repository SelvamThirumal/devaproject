import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const ChatBot = () => {

  const navigate = useNavigate();
  const WHATSAPP_LINK = "https://wa.me/917022738588";

  const [messages, setMessages] = useState([
    {
      from: "bot",
      text: "Hello 👋 Ask me anything about our services!",
      whatsapp: WHATSAPP_LINK
    }
  ]);

  const [input, setInput] = useState("");

  // ⭐ Scroll reference
  const bottomRef = useRef(null);

  // ⭐ Auto scroll when messages update
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // ---------- INTENT MATCH ----------
  const getResponse = (msg) => {

    msg = msg.toLowerCase();

    if (/astro|horoscope|kundli|jathagam|prediction|zodiac/.test(msg)) {
      return {
        text: "🔮 We provide Astrology services including horoscope reading.",
        link: "/astrology",
        button: "View Astrology"
      };
    }

    if (/marriage|wedding|event|engagement|function/.test(msg)) {
      return {
        text: "💍 We organize complete marriage and event planning.",
        link: "/events",
        button: "View Events"
      };
    }

    if (/camera|dslr|rent|photo|video/.test(msg)) {
      return {
        text: "📸 Professional camera rental services available.",
        link: "/rentals",
        button: "View Rentals"
      };
    }

    if (/pay|payment|price/.test(msg)) {
      return {
        text: "Proceed to our secure payment page.",
        link: "/payment",
        button: "Go to Payment"
      };
    }

    if (/about|company|info/.test(msg)) {
      return {
        text: "Learn more about our organization.",
        link: "/about",
        button: "About Us"
      };
    }

    return {
      text: "🙂 For faster help please chat with us on WhatsApp."
    };
  };

  // ---------- SEND ----------
  const sendMessage = () => {

    if (!input.trim()) return;

    const userMsg = { from: "user", text: input };
    const response = getResponse(input);

    const botMsg = {
      from: "bot",
      text: response.text,
      link: response.link,
      button: response.button,
      whatsapp: WHATSAPP_LINK
    };

    setMessages(prev => [...prev, userMsg, botMsg]);
    setInput("");
  };

  return (
    <div className="fixed bottom-6 right-6 w-80 bg-white shadow-2xl rounded-xl border flex flex-col z-50">

      {/* Header */}
      <div className="bg-orange-500 text-white p-3 rounded-t-xl font-semibold">
        Customer Support
      </div>

      {/* Messages */}
      <div className="h-80 overflow-y-auto p-3 flex flex-col space-y-3">

        {messages.map((msg, i) => (

          <div
            key={i}
            className={`max-w-[85%] px-3 py-2 rounded-lg text-sm
              ${msg.from === "user"
                ? "self-end bg-orange-500 text-white"
                : "self-start bg-gray-200 text-black"
              }`}
          >

            <div>{msg.text}</div>

            {/* Route Button */}
            {msg.link && (
              <button
                onClick={() => navigate(msg.link)}
                className="mt-2 bg-black text-white text-xs px-3 py-1 rounded"
              >
                {msg.button}
              </button>
            )}

            {/* ⭐ Default WhatsApp Button */}
            {msg.from === "bot" && (
              <button
                onClick={() => window.open(WHATSAPP_LINK, "_blank")}
                className="mt-2 bg-green-500 text-white text-xs px-3 py-1 rounded hover:bg-green-600"
              >
                Chat on WhatsApp
              </button>
            )}

          </div>
        ))}

        {/* ⭐ Scroll Anchor */}
        <div ref={bottomRef}></div>

      </div>

      {/* Input */}
      <div className="flex border-t">

        <input
          className="flex-1 p-2 outline-none text-sm"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type message..."
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />

        <button
          onClick={sendMessage}
          className="bg-orange-500 text-white px-4"
        >
          Send
        </button>

      </div>

    </div>
  );
};

export default ChatBot;
