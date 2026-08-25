import React from 'react';
import Link from 'next/link';
import { requireAdmin } from '@/lib/supabase/admin';
import { listGalleryItems } from '@/features/admin/services/contentService';
import { Image as ImageIcon, Plus, ArrowLeft, Heart, Edit, Film } from 'lucide-react';

export default async function AdminGalleryListPage() {
  await requireAdmin();

  let items: any[] = [];
  let errorMsg: string | null = null;

  try {
    items = await listGalleryItems();
  } catch (e: any) {
    errorMsg = e?.message || String(e);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-white/10 pb-5">
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-sm text-white/50">
            <Link href="/admin/dashboard" className="hover:underline flex items-center gap-1">
              <ArrowLeft className="h-3 w-3" /> Dashboard
            </Link>
          </div>
          <h1 className="text-3xl font-bold tracking-tight">Gallery Items</h1>
        </div>
        <Link
          href="/admin/gallery/new"
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-[#7C3AED] hover:bg-[#7C3AED]/90 text-white text-sm font-semibold rounded transition"
        >
          <Plus className="h-4 w-4" /> Add Gallery Item
        </Link>
      </div>

      {errorMsg ? (
        <div className="p-4 bg-red-900/20 border border-red-500/30 rounded text-red-200">{errorMsg}</div>
      ) : items.length === 0 ? (
        <div className="text-center py-12 bg-white/5 rounded-lg border border-white/5">
          <ImageIcon className="mx-auto h-12 w-12 text-white/20 mb-3" />
          <h3 className="text-lg font-medium text-white/70">No gallery items found</h3>
          <p className="text-sm text-white/40 mt-1">Get started by adding your first photo or video memories.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item: any) => (
            <div key={item.id} className="bg-white/5 border border-white/10 rounded-lg overflow-hidden group hover:border-[#7C3AED]/50 transition flex flex-col">
              <div className="relative aspect-video bg-black/40 flex items-center justify-center overflow-hidden">
                {item.media_type === 'video' ? (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <video src={item.media_url} className="w-full h-full object-cover opacity-60" />
                    <Film className="h-10 w-10 text-white/80 absolute" />
                  </div>
                ) : (
                  <img src={item.media_url} alt={item.title || ''} className="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
                )}
                {item.is_favorite && (
                  <span className="absolute top-3 right-3 p-1.5 bg-[#FF4D8D]/25 backdrop-blur rounded-full text-[#FF4D8D]">
                    <Heart className="h-4 w-4 fill-current" />
                  </span>
                )}
                {item.tag && (
                  <span className="absolute bottom-3 left-3 px-2 py-0.5 bg-black/60 text-xs rounded text-white/80">
                    {item.tag}
                  </span>
                )}
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h3 className="font-semibold text-base line-clamp-1">{item.title || 'Untitled'}</h3>
                  <p className="text-xs text-white/40 mt-0.5">{item.taken_at ? new Date(item.taken_at).toLocaleDateString() : '-'}</p>
                  <p className="text-sm text-white/60 mt-2 line-clamp-2">{item.caption || 'No caption'}</p>
                </div>
                <div className="flex justify-end pt-3 border-t border-white/5">
                  <Link
                    href={`/admin/gallery/${item.id}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 hover:bg-white/20 text-xs font-semibold rounded transition"
                  >
                    <Edit className="h-3 w-3" /> Edit Item
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
