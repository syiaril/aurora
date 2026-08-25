import { LucideIcon } from 'lucide-react';

export interface GameMetadata {
  id: string;
  title: string;
  description: string;
  instructions: string;
  icon: LucideIcon;
  estimatedTime: string;
}

export type GameId = 'memory' | 'decoder';

export interface MiniGamesProgress {
  completed: Record<GameId, boolean>;
}
