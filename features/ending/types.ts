/**
 * Project Aurora — Ending Feature Types
 */

export type EndingStatus = 'idle' | 'entering' | 'message' | 'closing' | 'credits' | 'complete';

export interface CreditItem {
  role: string;
  name: string;
}

export interface CreditGroup {
  category: string;
  items: CreditItem[];
}

export interface EndingContent {
  finalMessages: string[];
  closingMessage: string;
  credits: CreditGroup[];
  showCredits: boolean;
}
