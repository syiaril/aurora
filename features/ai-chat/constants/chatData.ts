/**
 * AI Chat — Chat Data Constants
 * Static content for the chat section (section label, initial UI state).
 */

export const CHAT_CONSTANTS = {
  sectionLabel: 'Section 14',
  sectionTitle: 'AI Chat',
  sectionSubtitle:
    'Your memories are alive here. Talk with your AI companion — ask anything, share what you feel, or simply reflect on the journey together.',
  emptyStateTitle: 'Start the conversation',
  emptyStateBody:
    'Say hello, ask a question, or share what you felt most during this experience.',
  composerPlaceholder: 'Write something...',
  composerAriaLabel: 'Type a message to your AI companion',
  sendButtonLabel: 'Send message',
  typingLabel: 'Aurora is composing a response…',
  errorRetryLabel: 'Try again',
  maxMessageLength: 500,
} as const;

/** Suggested opening prompts shown when conversation is empty */
export const CHAT_SUGGESTIONS = [
  'How are you feeling right now?',
  'Which memory stood out to you most?',
  'Tell me about the gallery…',
  'What are you hoping for, going forward?',
] as const;
