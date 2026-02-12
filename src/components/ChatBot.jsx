import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const ChatBot = () => {
  const navigate = useNavigate();

  const [messages, setMessages] = useState([
    {
      from: "bot",
      text: "Hello 👋 Ask me anything about our services!"
    }
  ]);

  const [input, setInput] = useState("");

  // ---------- INTENT MATCHING ----------
  const getResponse = (msg) => {
    msg = msg.toLowerCase();

    // Astrology
    if (/astro|horoscope|kundli|jathagam|prediction|zodiac/.test(msg)) {
      return {
        text: "🔮 We provide Astrology services including horoscope reading and matching.",
        link: "/astrology",
        button: "View Astrology"
      };
    }

    // Events / Marriage
    if (/marriage|wedding|event|engagement|function|ceremony/.test(msg)) {
      return {
        text: "💍 We organize complete marriage and event planning services.",
        link: "/events",
        button: "View Events"
      };
    }

    // Camera Rental
    if (/camera|dslr|lens|rent|photo|shoot|videography/.test(msg)) {
      return {
        text: "📸 We offer professional camera rental services.",
        link: "/rentals",
        button: "View Rentals"
      };
    }

    // Booking / Contact → WhatsApp (ADDED)
    if (/book|reserve|contact|appointment/.test(msg)) {
      return {
        text: "You can chat with us directly on WhatsApp 🙂",
        whatsapp: "https://wa.me/917022738588",
        button: "Chat on WhatsApp"
      };
    }

    // Payment
    if (/pay|payment|razorpay|price/.test(msg)) {
      return {
        text: "Secure payments are handled through Razorpay.",
        link: "/payments",
        button: "Go to Payment"
      };
    }

    // About
    if (/about|company|who are you|info/.test(msg)) {
      return {
        text: "Learn more about our organization.",
        link: "/about",
        button: "About Us"
      };
    }

    // Terms
    if (/terms|conditions|rules/.test(msg)) {
      return {
        text: "Please review our terms and conditions.",
        link: "/terms",
        button: "View Terms"
      };
    }

    // Privacy
    if (/privacy|policy|data/.test(msg)) {
      return {
        text: "Your privacy matters to us.",
        link: "/privacy-policy",
        button: "Privacy Policy"
      };
    }

    // Refund
    if (/refund|cancel/.test(msg)) {
      return {
        text: "Check refund and cancellation details.",
        link: "/refund",
        button: "Refund Policy"
      };
    }

    // Default
    return {
      text: "I'm here to help 🙂 Ask about astrology, events, rentals, booking, or payment.",
      link: null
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
      whatsapp: response.whatsapp,
      button: response.button
    };

    setMessages([...messages, userMsg, botMsg]);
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
                className="mt-2 bg-black text-white text-xs px-3 py-1 rounded hover:bg-gray-800"
              >
                {msg.button}
              </button>
            )}

            {/* WhatsApp Button */}
            {msg.whatsapp && (
              <button
                onClick={() => window.open(msg.whatsapp, "_blank")}
                className="mt-2 bg-green-500 text-white text-xs px-3 py-1 rounded hover:bg-green-600"
              >
                {msg.button}
              </button>
            )}
          </div>
        ))}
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
