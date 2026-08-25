/**
 * Project Aurora — Loading Screen Types
 */

export type LoadingStatus = 'idle' | 'loading' | 'completing' | 'ready' | 'error';

export interface LoadingStage {
  id: string;
  name: string;
  weight: number; // 0 to 1, how much this stage contributes to total progress
  order: number;
}

export interface LoadingTask {
  id: string;
  stageId: string;
  name: string;
  action: () => Promise<void>;
  status: 'pending' | 'running' | 'completed' | 'failed';
  error?: Error;
}

export interface LoadingMessage {
  minProgress: number; // 0 to 100
  maxProgress: number; // 0 to 100
  text: string;
}

export interface LoadingContextState {
  status: LoadingStatus;
  progress: number;
  currentMessage: string;
  start: () => void;
  finish: () => void;
  skip: () => void;
}
