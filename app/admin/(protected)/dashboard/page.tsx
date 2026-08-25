import React from 'react';
import Link from 'next/link';
import { requireAdmin } from '@/lib/supabase/admin';
import { listContent, listGalleryItems } from '@/features/admin/services/contentService';
import { FileText, Image, HardDrive, LayoutDashboard } from 'lucide-react';

export default async function AdminDashboardPage() {
  await requireAdmin();

  let lettersCount = 0;
  let galleryCount = 0;
  let errorMsg: string | null = null;

  try {
    const letters = await listContent();
    const galleryItems = await listGalleryItems();
    lettersCount = letters.length;
    galleryCount = galleryItems.length;
  } catch (e: any) {
    errorMsg = e?.message || String(e);
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between border-b border-white/10 pb-5">
        <div className="flex items-center space-x-3">
          <LayoutDashboard className="h-8 w-8 text-[#FF4D8D]" />
          <h1 className="text-3xl font-bold tracking-tight">CMS Dashboard</h1>
        </div>
        <div className="text-sm text-white/50">Aurora V2 Management Portal</div>
      </div>

      {errorMsg && (
        <div className="p-4 bg-red-900/20 border border-red-500/30 rounded text-red-200">
          Failed to load some metrics: {errorMsg}
        </div>
      )}

      {/* Cards Panel */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-white/5 border border-white/10 rounded-lg hover:border-[#FF4D8D]/50 transition-all space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-medium text-white/70">Letters Content</h2>
            <FileText className="h-6 w-6 text-[#FF4D8D]" />
          </div>
          <div>
            <p className="text-4xl font-extrabold">{lettersCount}</p>
            <p className="text-xs text-white/40 mt-1">Letters, unlocked stories, and passcodes</p>
          </div>
          <Link href="/admin/content" className="inline-block text-xs font-semibold text-[#FF4D8D] hover:underline">
            Manage Letters &rarr;
          </Link>
        </div>

        <div className="p-6 bg-white/5 border border-white/10 rounded-lg hover:border-[#7C3AED]/50 transition-all space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-medium text-white/70">Gallery Items</h2>
            <Image className="h-6 w-6 text-[#7C3AED]" />
          </div>
          <div>
            <p className="text-4xl font-extrabold">{galleryCount}</p>
            <p className="text-xs text-white/40 mt-1">Images, videos, annotations, and favorites</p>
          </div>
          <Link href="/admin/gallery" className="inline-block text-xs font-semibold text-[#7C3AED] hover:underline">
            Manage Gallery &rarr;
          </Link>
        </div>

        <div className="p-6 bg-white/5 border border-white/10 rounded-lg hover:border-[#FFD166]/50 transition-all space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-medium text-white/70">Media Storage</h2>
            <HardDrive className="h-6 w-6 text-[#FFD166]" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white/80">Direct Bucket Uploads</p>
            <p className="text-xs text-white/40 mt-1">Gallery, video, and music files management</p>
          </div>
          <Link href="/admin/media" className="inline-block text-xs font-semibold text-[#FFD166] hover:underline">
            Open Media Library &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}
