import React from 'react';
import { requireAdmin } from '@/lib/supabase/admin';
import { GalleryForm } from '@/features/admin/components/GalleryForm';

export default async function NewGalleryPage() {
  await requireAdmin();
  return <GalleryForm />;
}
