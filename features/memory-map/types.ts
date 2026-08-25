export interface MemoryLocation {
  id: string;
  title: string;
  date?: string;
  description: string;
  story: string;
  image: string;
  coordinates: {
    x: number; // percentage (0-100) from left
    y: number; // percentage (0-100) from top
  };
}
