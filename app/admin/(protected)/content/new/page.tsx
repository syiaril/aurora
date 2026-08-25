import React from 'react';
import { requireAdmin } from '@/lib/supabase/admin';
import { LetterForm } from '@/features/admin/components/LetterForm';

export default async function NewLetterPage() {
  await requireAdmin();
  return <LetterForm />;
}
