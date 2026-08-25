'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { SectionLayout } from '@/components/layout/Wrappers';
import { SectionTransition } from '@/components/layout/SectionTransition';
import { MessageList } from './MessageList';
import { ChatComposer } from './ChatComposer';
import { useConversation } from '../hooks/useConversation';
import { CHAT_CONSTANTS } from '../constants/chatData';
import { MessageCircle, ArrowDown } from 'lucide-react';

export function AIChatScene() {
  const { state, sendMessage, retryLastRequest } = useConversation();

  return (
    <SectionLayout id="ai-chat" className="relative bg-[#09090B] overflow-hidden min-h-screen flex flex-col p-0 md:p-0">
      {/* Ambient background styling */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-[#09090B] via-rose-950/5 to-[#09090B]" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-rose-500/5 rounded-full blur-[120px] pointer-events-none" />
      </div>

      <div className="relative z-10 w-full h-screen flex flex-col pt-16 md:pt-24">
        {/* Chat Header */}
        <div className="w-full flex-shrink-0 px-6 py-4 flex flex-col items-center justify-center border-b border-white/5 bg-black/40 backdrop-blur-md z-20">
          <SectionTransition className="items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-rose-500/10 px-3 py-1 text-xs font-medium text-rose-300 backdrop-blur-md mb-3"
            >
              <MessageCircle className="h-3 w-3 text-rose-400" />
              <span>{CHAT_CONSTANTS.sectionLabel}</span>
            </motion.div>
            
            <h2 className="text-xl md:text-2xl font-light text-white/90 tracking-wide mb-2">
              {CHAT_CONSTANTS.sectionTitle}
            </h2>
            
            <p className="text-xs md:text-sm text-white/40 max-w-lg text-center hidden md:block leading-relaxed">
              {CHAT_CONSTANTS.sectionSubtitle}
            </p>
          </SectionTransition>
        </div>

        {/* Message Area */}
        <MessageList
          messages={state.messages}
          status={state.status}
          onRetry={retryLastRequest}
          onSuggestionClick={sendMessage}
        />

        {/* Composer Area */}
        <ChatComposer
          onSend={sendMessage}
          status={state.status}
        />
      </div>

      {/* Transition to Time Capsule (Section 15) */}
      <div className="w-full bg-[#09090B] py-32 flex justify-center items-center z-10 border-t border-white/5 relative">
        <SectionTransition className="items-center max-w-lg text-center px-6">
          <h3 className="text-2xl font-light text-white/80 mb-4">A Message for Tomorrow</h3>
          <p className="text-sm text-white/40 leading-relaxed mb-10">
            You&apos;ve reflected on everything that brought you here. Now, it&apos;s time to look forward. The Time Capsule awaits.
          </p>
          
          <a
            href="#time-capsule"
            className="inline-flex flex-col items-center justify-center gap-3 text-rose-300 hover:text-rose-200 transition-colors group"
          >
            <span className="text-sm font-medium tracking-widest uppercase">Enter Time Capsule</span>
            <motion.div 
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="w-10 h-10 rounded-full border border-rose-500/30 flex items-center justify-center bg-rose-500/10 group-hover:bg-rose-500/20 transition-colors"
            >
              <ArrowDown className="w-4 h-4" />
            </motion.div>
          </a>
        </SectionTransition>
      </div>
    </SectionLayout>
  );
}
