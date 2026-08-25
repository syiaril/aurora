import React from 'react';
import { requireAdmin } from '@/lib/supabase/admin';
import { redirect } from 'next/navigation';

export default async function ProtectedAdminLayout({ children }: { children: React.ReactNode }) {
  try {
    await requireAdmin();
  } catch (e) {
    // Not authorized — redirect to login
    redirect('/admin/login');
  }

  return <>{children}</>;
}
