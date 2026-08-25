/**
 * AI Chat — Types
 * Defines all TypeScript types for the AI Chat feature.
 */

/** Role of a message participant */
export type MessageRole = 'user' | 'assistant';

/** Lifecycle status of an individual message */
export type MessageStatus = 'pending' | 'complete' | 'error';

/** Overall conversation generation lifecycle */
export type ConversationStatus = 'idle' | 'sending' | 'generating' | 'error';

/** A single message in the conversation */
export interface ChatMessage {
  /** Unique identifier */
  id: string;
  /** Who sent the message */
  role: MessageRole;
  /** Text content */
  content: string;
  /** ISO timestamp for ordering */
  timestamp: string;
  /** Lifecycle status */
  status: MessageStatus;
}

/** Full conversation session state */
export interface ConversationState {
  /** Ordered list of messages (chronological) */
  messages: ChatMessage[];
  /** Current lifecycle status */
  status: ConversationStatus;
  /** Last error message, if any */
  error: string | null;
}

/** Payload returned by the AI service */
export interface AIResponse {
  content: string;
  error?: string;
}

/** Narrative context passed to the AI service */
export interface NarrativeContext {
  systemPrompt: string;
  conversationHistory: Array<{ role: MessageRole; content: string }>;
}
