import React, { useState, useRef, useEffect } from 'react';
import { SendHorizontal } from 'lucide-react';
import { ConversationStatus } from '../types';
import { CHAT_CONSTANTS } from '../constants/chatData';
import { cn } from '@/utils';

interface ChatComposerProps {
  onSend: (message: string) => void;
  status: ConversationStatus;
}

export function ChatComposer({ onSend, status }: ChatComposerProps) {
  const [inputValue, setInputValue] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  
  const isGenerating = status === 'generating';
  const isDisabled = isGenerating || !inputValue.trim();

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`;
    }
  }, [inputValue]);

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!isDisabled && inputValue.trim()) {
      onSend(inputValue.trim());
      setInputValue('');
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-[#09090B] via-[#09090B]/95 to-transparent pb-6 pt-12 px-4 md:px-6 z-20">
      <div className="max-w-3xl mx-auto">
        <form
          onSubmit={handleSubmit}
          className="relative flex items-end gap-2 bg-[#18181B]/80 border border-white/10 backdrop-blur-xl rounded-3xl p-2 shadow-2xl focus-within:border-rose-500/30 focus-within:bg-[#18181B] transition-all"
        >
          <textarea
            ref={textareaRef}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value.slice(0, CHAT_CONSTANTS.maxMessageLength))}
            onKeyDown={handleKeyDown}
            placeholder={CHAT_CONSTANTS.composerPlaceholder}
            aria-label={CHAT_CONSTANTS.composerAriaLabel}
            disabled={isGenerating}
            rows={1}
            className="flex-1 max-h-[120px] min-h-[44px] bg-transparent text-white/90 placeholder:text-white/30 resize-none outline-none py-3 px-4 text-[15px] scrollbar-hide disabled:opacity-50"
          />
          
          <button
            type="submit"
            disabled={isDisabled}
            aria-label={CHAT_CONSTANTS.sendButtonLabel}
            className={cn(
              "flex-shrink-0 h-11 w-11 rounded-full flex items-center justify-center transition-all duration-300",
              isDisabled 
                ? "bg-white/5 text-white/20 cursor-not-allowed" 
                : "bg-rose-500 text-white hover:bg-rose-400 hover:scale-105 hover:shadow-lg hover:shadow-rose-500/20 active:scale-95"
            )}
          >
            <SendHorizontal className="w-5 h-5 -ml-0.5" />
          </button>
        </form>
        
        {/* Character count / Status text */}
        <div className="flex justify-between items-center px-4 mt-2">
          <span className="text-[11px] text-white/30">
            {isGenerating ? CHAT_CONSTANTS.typingLabel : 'Press Enter to send'}
          </span>
          {inputValue.length > CHAT_CONSTANTS.maxMessageLength * 0.8 && (
            <span className="text-[11px] text-white/30">
              {inputValue.length} / {CHAT_CONSTANTS.maxMessageLength}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
