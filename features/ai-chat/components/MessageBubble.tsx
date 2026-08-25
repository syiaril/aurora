import React from 'react';
import { motion } from 'framer-motion';
import { ChatMessage } from '../types';
import { messageBubbleVariants } from '../animations/chatVariants';
import { Sparkles, User, AlertCircle } from 'lucide-react';
import { cn } from '@/utils';

interface MessageBubbleProps {
  message: ChatMessage;
  onRetry?: () => void;
}

export function MessageBubble({ message, onRetry }: MessageBubbleProps) {
  const isUser = message.role === 'user';
  const isError = message.status === 'error';

  return (
    <motion.div
      variants={messageBubbleVariants}
      className={cn(
        'flex items-start gap-4 mb-6',
        isUser ? 'flex-row-reverse' : 'flex-row'
      )}
    >
      {/* Avatar */}
      <div className="flex-shrink-0 mt-1">
        <div
          className={cn(
            'w-8 h-8 rounded-full flex items-center justify-center border shadow-lg backdrop-blur-sm',
            isUser
              ? 'bg-white/10 border-white/20 shadow-black/20'
              : 'bg-gradient-to-br from-rose-500/20 to-purple-600/20 border-rose-500/30 shadow-rose-500/10'
          )}
        >
          {isUser ? (
            <User className="w-4 h-4 text-white/70" />
          ) : (
            <Sparkles className="w-4 h-4 text-rose-300" />
          )}
        </div>
      </div>

      {/* Bubble content */}
      <div
        className={cn(
          'relative max-w-[85%] md:max-w-[75%] rounded-2xl px-5 py-4 backdrop-blur-md shadow-xl',
          isUser
            ? 'rounded-tr-sm bg-white/10 border border-white/10 text-white shadow-black/20'
            : isError
            ? 'rounded-tl-sm bg-red-950/40 border border-red-500/30 text-red-200'
            : 'rounded-tl-sm bg-gradient-to-br from-rose-950/40 to-black/60 border border-rose-500/20 text-white/90 shadow-rose-950/20'
        )}
      >
        {isError && (
          <div className="flex items-center gap-2 mb-2 text-red-400">
            <AlertCircle className="w-4 h-4" />
            <span className="text-xs font-semibold uppercase tracking-wider">
              Connection lost
            </span>
          </div>
        )}

        <div className="text-[15px] leading-relaxed font-light whitespace-pre-wrap">
          {message.content}
        </div>

        {isError && onRetry && (
          <button
            onClick={onRetry}
            className="mt-4 text-xs font-medium text-rose-400 hover:text-rose-300 transition-colors underline underline-offset-4"
          >
            Try again
          </button>
        )}
      </div>
    </motion.div>
  );
}
