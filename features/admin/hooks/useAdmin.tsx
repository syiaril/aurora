"use client";

import { useState, useEffect } from 'react';
import { useSupabase } from '@/providers/SupabaseProvider';

export function useAdmin() {
  const supabase = useSupabase();
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    let mounted = true;
    async function check() {
      const { data: { session } = {} } = await supabase.auth.getSession();
      const uid = session?.user?.id;
      if (!uid) {
        if (mounted) setIsAdmin(false);
        setLoading(false);
        return;
      }
      const { data, error } = await supabase.from('profiles').select('is_admin').eq('id', uid).single();
      const profile = data as any;
      if (mounted) setIsAdmin(!!profile?.is_admin);
      setLoading(false);
    }
    check();
    return () => { mounted = false; };
  }, [supabase]);

  return { loading, isAdmin };
}
