export interface Letter {
  id: string;
  title: string;
  subtitle?: string;
  content: string;
  order: number;
}

export type LetterId = Letter['id'];
