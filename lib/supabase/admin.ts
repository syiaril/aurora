import { createServerSupabaseClient } from '@/lib/supabase/server';

/**
 * Server-side helper: returns true when the current authenticated session
 * belongs to a profile with `is_admin = true`.
 */
export async function getServerIsAdmin(): Promise<boolean> {
  const supabase = await createServerSupabaseClient();

  const { data: sessionData } = await supabase.auth.getSession();
  const uid = sessionData?.session?.user?.id;
  if (!uid) return false;

  const { data, error } = await supabase
    .from('profiles')
    .select('is_admin')
    .eq('id', uid)
    .single();

  if (error) {
    console.warn('[getServerIsAdmin] Failed to read profile:', error.message);
    return false;
  }

  const profile = data as any;
  return !!profile?.is_admin;
}

/**
 * Server-side guard for Route Handlers or Server Actions.
 * Throws a `Response` with 401 when the current session is not an admin.
 */
export async function requireAdmin() {
  const isAdmin = await getServerIsAdmin();
  if (!isAdmin) {
    throw new Response('Unauthorized', { status: 401 });
  }
}
