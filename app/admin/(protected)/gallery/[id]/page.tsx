import React from 'react';
import { requireAdmin } from '@/lib/supabase/admin';
import { getGalleryItem } from '@/features/admin/services/contentService';
import { GalleryForm } from '@/features/admin/components/GalleryForm';
import { notFound } from 'next/navigation';

interface EditGalleryPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditGalleryPage({ params }: EditGalleryPageProps) {
  await requireAdmin();

  const { id } = await params;
  let initialData = null;

  try {
    initialData = await getGalleryItem(id);
  } catch (e) {
    // Fail gracefully
  }

  if (!initialData) {
    notFound();
  }

  return <GalleryForm initialData={initialData} />;
}
