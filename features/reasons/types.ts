export interface ReasonData {
  id: string;
  number: number;
  content: string;
  category?: string;
}

export interface ReasonsCollection {
  reasons: ReasonData[];
}
