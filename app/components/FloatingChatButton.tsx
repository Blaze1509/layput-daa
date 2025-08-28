"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Chatbot from "./chatbot";

export default function FloatingChatButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-4 sm:bottom-8 md:bottom-14 right-4 sm:right-8 md:right-14 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 50 }}
            transition={{ duration: 0.3 }}
            className="absolute bottom-16 sm:bottom-20 right-0 w-80 sm:w-[380px] md:w-[400px] h-96 sm:h-[520px] md:h-[550px] rounded-3xl border shadow-xl flex flex-col overflow-hidden bg-gradient-to-br from-slate-900/98 via-navy/98 to-deep-blue/98 light:bg-gradient-to-br light:from-white/98 light:via-gray-50/98 light:to-blue-50/98 border-electric-blue/30 light:border-blue-200 shadow-electric-blue/20 light:shadow-blue-500/20"
          >
            <Chatbot />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Button - Responsive */}
      <motion.div
        className="relative w-12 h-12 sm:w-16 sm:h-16 rounded-full cursor-pointer shadow-2xl group overflow-hidden bg-gradient-to-br from-electric-blue via-blue-500 to-cyan-400 light:bg-gradient-to-br light:from-blue-500 light:via-purple-500 light:to-indigo-600 shadow-electric-blue/50 hover:shadow-electric-blue/80 light:shadow-blue-500/50 light:hover:shadow-blue-500/80 border-2 border-electric-blue/30 hover:border-electric-blue/60 light:border-blue-400/30 light:hover:border-blue-400/60 ring-2 ring-blue-400/20 hover:ring-blue-400/40 light:ring-blue-300/20 light:hover:ring-blue-300/40"
        onClick={() => setIsOpen((v) => !v)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 400, damping: 17 }}
      >
        {/* Icon - Responsive */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          {isOpen ? (
            <span className="text-white font-bold text-lg sm:text-2xl drop-shadow-lg">×</span>
          ) : (
            <img 
              src="/bot.svg" 
              alt="Chat Bot" 
              width={20} 
              height={20}
              className="sm:w-8 sm:h-8 filter brightness-0 invert"
            />
          )}
        </motion.div>

        {/* Pulse animation when closed - Responsive */}
        {!isOpen && (
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-electric-blue/50 light:border-blue-400/50"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.7, 0, 0.7],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        )}
      </motion.div>
    </div>
  );
}
