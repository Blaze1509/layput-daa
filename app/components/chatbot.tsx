"use client";
import { useState, useRef, useEffect, memo } from "react";

const Chatbot = memo(() => {
  const [messages, setMessages] = useState([
    { 
      id: 1,
      text: "Hello 👋, I'm your Blue Carbon AI assistant. How can I help you today?", 
      isUser: false,
      timestamp: new Date()
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (!loading && inputRef.current) {
      inputRef.current.focus();
    }
  }, [loading]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    const newUserMessage = {
      id: Date.now(),
      text: userMessage,
      isUser: true,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, newUserMessage]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=AIzaSyAKo1mmyUUcoeY9sP_fXDFFxz0wthsrJu8`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: userMessage }] }],
          }),
        }
      );

      const data = await response.json();

      if (data.candidates?.[0]?.content?.parts?.[0]?.text) {
        const botMessage = {
          id: Date.now() + 1,
          text: data.candidates[0].content.parts[0].text,
          isUser: false,
          timestamp: new Date()
        };
        setMessages(prev => [...prev, botMessage]);
      } else {
        const errorMessage = {
          id: Date.now() + 1,
          text: "Sorry, I couldn't process your request. Please try again.",
          isUser: false,
          timestamp: new Date()
        };
        setMessages(prev => [...prev, errorMessage]);
      }
    } catch (error) {
      console.error("Chatbot error:", error);
      const errorMessage = {
        id: Date.now() + 1,
        text: "An error occurred. Please try again later.",
        isUser: false,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="relative w-full h-full flex flex-col transition-all duration-300 bg-gradient-to-br from-slate-900/95 via-navy/95 to-deep-blue/95 light:bg-gradient-to-br light:from-white/95 light:via-gray-50/95 light:to-blue-50/95 text-white light:text-gray-900 rounded-2xl overflow-hidden">
      
      {/* Messages Container - Fixed Height */}
      <div className="flex-1 p-3 sm:p-4 overflow-y-auto min-h-0 scrollbar-thin scrollbar-thumb-electric-blue/30 scrollbar-track-transparent">
        <div className="space-y-2 sm:space-y-3">
          {messages.map((msg) => (
            <div
              key={msg.id} // Use unique ID as key
              className={`flex items-start space-x-2 sm:space-x-3 ${
                msg.isUser ? "flex-row-reverse space-x-reverse" : ""
              }`}
            >
              {/* Avatar */}
              <div className={`flex-shrink-0 w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shadow-lg ${
                msg.isUser 
                  ? "bg-gradient-to-br from-electric-blue to-cyan-400 light:bg-gradient-to-br light:from-blue-500 light:to-indigo-600" 
                  : "bg-gradient-to-br from-neon-purple to-pink-500 light:bg-gradient-to-br light:from-purple-500 light:to-pink-600"
              }`}>
                {msg.isUser ? (
                  <span className="text-white font-bold text-xs sm:text-sm">U</span>
                ) : (
                  <img 
                    src="/bot.svg" 
                    alt="Bot" 
                    width={12} 
                    height={12} 
                    className="sm:w-4 sm:h-4 filter brightness-0 invert"
                  />
                )}
              </div>

              {/* Message Bubble */}
              <div className={`max-w-[85%] sm:max-w-[75%] rounded-xl px-3 py-2 shadow-lg backdrop-blur-sm transition-all duration-200 hover:shadow-xl ${
                msg.isUser 
                  ? "ml-auto bg-gradient-to-br from-slate-800/60 to-slate-700/60 light:bg-gradient-to-br light:from-blue-500/15 light:to-indigo-600/15 border border-electric-blue/30 light:border-blue-400/30 text-gray-100 light:text-blue-900"
                  : "mr-auto bg-gradient-to-br from-slate-700/60 to-slate-600/60 light:bg-gradient-to-br light:from-gray-100/80 light:to-gray-200/80 border border-electric-blue/20 light:border-gray-300 text-gray-100 light:text-gray-800"
              }`}>
                <div className="text-xs sm:text-sm leading-relaxed whitespace-pre-wrap break-words">
                  {msg.text}
                </div>
                {msg.timestamp && (
                  <span className={`text-xs mt-1 block opacity-60 ${
                    msg.isUser 
                      ? "text-electric-blue/80 light:text-blue-600/80" 
                      : "text-gray-400 light:text-gray-500"
                  }`}>
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                )}
              </div>
            </div>
          ))}
          
          {/* Loading Indicator */}
          {loading && (
            <div className="flex items-start space-x-2 sm:space-x-3">
              <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shadow-lg bg-gradient-to-br from-neon-purple to-pink-500 light:bg-gradient-to-br light:from-purple-500 light:to-pink-600">
                <img 
                  src="/bot.svg" 
                  alt="Bot" 
                  width={12} 
                  height={12} 
                  className="sm:w-4 sm:h-4 filter brightness-0 invert animate-pulse"
                />
              </div>
              <div className="rounded-xl px-3 py-2 shadow-lg backdrop-blur-sm bg-gradient-to-br from-slate-700/60 to-slate-600/60 light:bg-gradient-to-br light:from-gray-100/80 light:to-gray-200/80 border border-electric-blue/20 light:border-gray-300">
                <div className="flex space-x-1 items-center">
                  <div className="w-2 h-2 bg-electric-blue light:bg-blue-500 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-electric-blue light:bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-electric-blue light:bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  <span className="text-xs text-electric-blue light:text-blue-600 ml-2">AI is thinking...</span>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Section - Fixed */}
      <div className="flex-shrink-0 flex p-3 sm:p-4 border-t transition-all duration-300 gap-2 sm:gap-3 bg-gradient-to-r from-electric-blue/5 via-blue-500/3 to-neon-purple/5 light:bg-gradient-to-r light:from-blue-500/5 light:via-purple-500/3 light:to-indigo-500/5 border-electric-blue/20 light:border-blue-200">
        <input
          ref={inputRef}
          type="text"
          className="flex-1 p-2 sm:p-3 rounded-2xl text-xs sm:text-sm outline-none transition-all duration-300 bg-slate-800/50 border border-electric-blue/30 text-white placeholder-gray-400 light:bg-white/80 light:border-blue-300 light:text-gray-900 light:placeholder-gray-500 focus:border-electric-blue focus:ring-2 focus:ring-electric-blue/20 light:focus:border-blue-500 light:focus:ring-blue-500/20 disabled:opacity-50 disabled:cursor-not-allowed"
          placeholder="Ask about Blue Carbon solutions..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          disabled={loading}
          autoComplete="off"
        />
        <button
          onClick={sendMessage}
          disabled={loading || !input.trim()}
          className="px-3 sm:px-4 py-2 sm:py-3 rounded-2xl text-xs sm:text-sm font-medium transition-all duration-300 hover:scale-105 bg-gradient-to-r from-electric-blue to-cyan-400 text-white hover:from-cyan-400 hover:to-electric-blue light:bg-gradient-to-r light:from-blue-500 light:to-indigo-600 light:text-white light:hover:from-indigo-600 light:hover:to-blue-700 shadow-lg hover:shadow-electric-blue/40 light:hover:shadow-blue-500/40 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center min-w-[60px]"
        >
          {loading ? (
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          ) : (
            "Send"
          )}
        </button>
      </div>

      {/* Purple Footer Glow */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-electric-blue via-neon-purple via-electric-blue to-neon-purple light:bg-gradient-to-r light:from-blue-500 light:via-purple-500 light:via-blue-500 light:to-purple-500 bg-[length:200%_100%] animate-gradient opacity-70 rounded-b-2xl" />
    </div>
  );
});

Chatbot.displayName = 'Chatbot';

export default Chatbot;
