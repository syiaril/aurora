import { useState, useCallback, useRef } from 'react';
import { ChatMessage, ConversationState } from '../types';
import { generateResponse } from '../services/aiChatService';
import { buildNarrativeContext } from '../context/conversationContext';

export function useConversation() {
  const [state, setState] = useState<ConversationState>({
    messages: [],
    status: 'idle',
    error: null,
  });

  // Keep track of the active request to prevent race conditions or duplicates
  const isGeneratingRef = useRef(false);

  const sendMessage = useCallback(
    async (content: string) => {
      if (!content.trim() || isGeneratingRef.current) return;

      isGeneratingRef.current = true;

      // 1. Optimistically add user message
      const userMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: 'user',
        content: content.trim(),
        timestamp: new Date().toISOString(),
        status: 'complete',
      };

      setState((prev) => ({
        messages: [...prev.messages, userMessage],
        status: 'generating',
        error: null,
      }));

      try {
        // 2. Build context from current history (including the new message)
        const currentHistory = state.messages.concat(userMessage).map((m) => ({
          role: m.role,
          content: m.content,
        }));
        
        const context = buildNarrativeContext(currentHistory);

        // 3. Call AI Service
        const response = await generateResponse(context);

        if (response.error) {
          throw new Error(response.error);
        }

        // 4. Add AI response
        const aiMessage: ChatMessage = {
          id: crypto.randomUUID(),
          role: 'assistant',
          content: response.content,
          timestamp: new Date().toISOString(),
          status: 'complete',
        };

        setState((prev) => ({
          messages: [...prev.messages, aiMessage],
          status: 'idle',
          error: null,
        }));
      } catch (err: unknown) {
        // Handle failure
        const errorMessage = err instanceof Error ? err.message : 'Failed to generate response.';
        setState((prev) => ({
          ...prev,
          status: 'error',
          error: errorMessage,
        }));
      } finally {
        isGeneratingRef.current = false;
      }
    },
    [state.messages]
  );

  const retryLastRequest = useCallback(() => {
    const lastUserMessage = state.messages
      .slice()
      .reverse()
      .find((m) => m.role === 'user');

    if (lastUserMessage) {
      // Clear error state before retrying
      setState((prev) => ({ ...prev, status: 'idle', error: null }));
      sendMessage(lastUserMessage.content);
    }
  }, [state.messages, sendMessage]);

  const clearError = useCallback(() => {
    setState((prev) => ({ ...prev, status: 'idle', error: null }));
  }, []);

  return {
    state,
    sendMessage,
    retryLastRequest,
    clearError,
  };
}
