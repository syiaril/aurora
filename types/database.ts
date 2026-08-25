/**
 * Database schema TypeScript definitions for Supabase
 */

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          partner_one: string;
          partner_two: string;
          is_admin: boolean;
          anniversary_date: string;
          birthday_date: string;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['profiles']['Row'], 'id' | 'created_at' | 'updated_at'> & {
          id?: string;
        };
        Update: Partial<Database['public']['Tables']['profiles']['Row']>;
      };
      timeline: {
        Row: {
          id: string;
          title: string;
          description: string;
          event_date: string;
          category: string;
          media_url: string | null;
          order_index: number;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['timeline']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['timeline']['Row']>;
      };
      gallery: {
        Row: {
          id: string;
          title: string | null;
          caption: string | null;
          media_url: string;
          media_type: 'image' | 'video';
          thumbnail_url: string | null;
          tag: string | null;
          taken_at: string | null;
          is_favorite: boolean;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['gallery']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['gallery']['Row']>;
      };
      letters: {
        Row: {
          id: string;
          title: string;
          content: string;
          is_locked: boolean;
          unlock_at: string | null;
          secret_passcode: string | null;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['letters']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['letters']['Row']>;
      };
      reasons: {
        Row: {
          id: string;
          reason_number: number;
          content: string;
          category: string | null;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['reasons']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['reasons']['Row']>;
      };
      music: {
        Row: {
          id: string;
          title: string;
          artist: string | null;
          audio_url: string;
          is_active: boolean;
          order_index: number;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['music']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['music']['Row']>;
      };
      videos: {
        Row: {
          id: string;
          title: string;
          description: string | null;
          video_url: string;
          thumbnail_url: string | null;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['videos']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['videos']['Row']>;
      };
      locations: {
        Row: {
          id: string;
          place_name: string;
          latitude: number;
          longitude: number;
          story: string;
          photo_url: string | null;
          visited_at: string | null;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['locations']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['locations']['Row']>;
      };
      games_progress: {
        Row: {
          id: string;
          game_id: string;
          score: number;
          is_completed: boolean;
          unlocked_rewards: Json | null;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['games_progress']['Row'], 'id' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['games_progress']['Row']>;
      };
      time_capsules: {
        Row: {
          id: string;
          title: string;
          message: string;
          reveal_date: string;
          is_revealed: boolean;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['time_capsules']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['time_capsules']['Row']>;
      };
      settings: {
        Row: {
          id: string;
          key: string;
          value: Json;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['settings']['Row'], 'updated_at'>;
        Update: Partial<Database['public']['Tables']['settings']['Row']>;
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
  };
}

export type TableName = keyof Database['public']['Tables'];
