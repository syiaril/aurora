export type AdminProfile = {
  id: string;
  email?: string | null;
  is_admin: boolean;
};

// Mirror the existing `letters` table schema from `types/database.ts`
export type ContentItem = {
  id: string;
  title: string;
  content: string;
  is_locked: boolean;
  unlock_at?: string | null;
  secret_passcode?: string | null;
  created_at?: string | null;
};
