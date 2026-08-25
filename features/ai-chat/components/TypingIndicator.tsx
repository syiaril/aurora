import React from 'react';
import { motion } from 'framer-motion';
import { typingIndicatorVariants, dotVariants } from '../animations/chatVariants';
import { Sparkles } from 'lucide-react';
import { CHAT_CONSTANTS } from '../constants/chatData';

export function TypingIndicator() {
  return (
    <motion.div
      variants={typingIndicatorVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="flex items-start gap-4 mb-6"
    >
      {/* Avatar */}
      <div className="flex-shrink-0 mt-1">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-rose-500/20 to-purple-600/20 flex items-center justify-center border border-rose-500/30 shadow-lg shadow-rose-500/10 backdrop-blur-sm">
          <Sparkles className="w-4 h-4 text-rose-300" />
        </div>
      </div>

      {/* Typing Bubble */}
      <div className="relative group max-w-[85%] md:max-w-[75%] rounded-2xl rounded-tl-sm px-5 py-4 bg-white/5 border border-white/10 backdrop-blur-md">
        <div className="flex items-center gap-1.5 h-4">
          <span className="sr-only">{CHAT_CONSTANTS.typingLabel}</span>
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              custom={i}
              variants={dotVariants}
              animate="bounce"
              className="w-1.5 h-1.5 rounded-full bg-rose-400/70"
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
