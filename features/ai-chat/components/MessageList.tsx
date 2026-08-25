import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChatMessage, ConversationStatus } from '../types';
import { MessageBubble } from './MessageBubble';
import { TypingIndicator } from './TypingIndicator';
import { messageListVariants } from '../animations/chatVariants';
import { CHAT_CONSTANTS, CHAT_SUGGESTIONS } from '../constants/chatData';

interface MessageListProps {
  messages: ChatMessage[];
  status: ConversationStatus;
  onRetry: () => void;
  onSuggestionClick: (suggestion: string) => void;
}

export function MessageList({
  messages,
  status,
  onRetry,
  onSuggestionClick,
}: MessageListProps) {
  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when messages or status change
  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length, status]);

  if (messages.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
        <h3 className="text-xl font-medium text-white/90 mb-2">
          {CHAT_CONSTANTS.emptyStateTitle}
        </h3>
        <p className="text-white/50 text-sm max-w-sm mb-8">
          {CHAT_CONSTANTS.emptyStateBody}
        </p>

        <div className="flex flex-col gap-3 w-full max-w-xs">
          {CHAT_SUGGESTIONS.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => onSuggestionClick(suggestion)}
              className="text-sm py-3 px-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-all text-left"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto scrollbar-hide w-full p-4 md:p-6 pb-32">
      <motion.div
        variants={messageListVariants}
        initial="hidden"
        animate="visible"
        className="w-full max-w-3xl mx-auto flex flex-col"
      >
        <AnimatePresence initial={false}>
          {messages.map((message) => (
            <MessageBubble
              key={message.id}
              message={message}
              onRetry={onRetry}
            />
          ))}
        </AnimatePresence>

        <AnimatePresence>
          {status === 'generating' && (
            <TypingIndicator key="typing-indicator" />
          )}
        </AnimatePresence>

        <div ref={endOfMessagesRef} className="h-4" />
      </motion.div>
    </div>
  );
}
