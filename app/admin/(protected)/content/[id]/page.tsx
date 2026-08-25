import React from 'react';
import { requireAdmin } from '@/lib/supabase/admin';
import { getContent } from '@/features/admin/services/contentService';
import { LetterForm } from '@/features/admin/components/LetterForm';
import { notFound } from 'next/navigation';

interface EditLetterPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditLetterPage({ params }: EditLetterPageProps) {
  await requireAdmin();

  const { id } = await params;
  let initialData = null;

  try {
    initialData = await getContent(id);
  } catch (e) {
    // Fail gracefully or show not found
  }

  if (!initialData) {
    notFound();
  }

  return <LetterForm initialData={initialData} />;
}
