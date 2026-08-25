'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { galleryItemSchema } from '../schemas/contentSchema';
import { createGalleryItem, updateGalleryItem, deleteGalleryItem } from '../services/contentService';
import { uploadMedia } from '../services/mediaService';
import { getStorageUrl } from '@/lib/supabase/client';
import { LoadingSpinner } from '@/components/ui';
import { ArrowLeft, Save, Trash, Upload, Image as ImageIcon } from 'lucide-react';
import Link from 'next/link';

interface GalleryFormProps {
  initialData?: any;
}

export function GalleryForm({ initialData }: GalleryFormProps) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const isEdit = !!initialData?.id;

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<any>({
    resolver: zodResolver(galleryItemSchema) as any,
    defaultValues: {
      title: initialData?.title || '',
      caption: initialData?.caption || '',
      media_url: initialData?.media_url || '',
      media_type: initialData?.media_type || 'image',
      tag: initialData?.tag || '',
      is_favorite: initialData?.is_favorite || false,
      taken_at: initialData?.taken_at ? new Date(initialData.taken_at).toISOString().slice(0, 16) : '',
    },
  });

  const mediaUrlValue = watch('media_url');

  const onFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setErrorMsg(null);
    try {
      const fileName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.]/g, '_')}`;
      // Since Server Actions cannot easily pass raw File objects directly,
      // we read the file to an ArrayBuffer, convert it, and transfer it.
      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);

      await uploadMedia('gallery', fileName, buffer, file.type);
      const publicUrl = getStorageUrl('gallery', fileName);

      setValue('media_url', publicUrl);
    } catch (err: any) {
      setErrorMsg(`Upload failed: ${err?.message || String(err)}`);
    } finally {
      setUploading(false);
    }
  };

  const onSubmit = async (data: any) => {
    setSubmitting(true);
    setErrorMsg(null);
    try {
      const submissionData = {
        ...data,
        taken_at: data.taken_at ? new Date(data.taken_at).toISOString() : null,
        title: data.title || null,
        caption: data.caption || null,
        tag: data.tag || null,
      };

      if (isEdit) {
        await updateGalleryItem(initialData.id, submissionData);
      } else {
        await createGalleryItem(submissionData);
      }
      router.push('/admin/gallery');
      router.refresh();
    } catch (e: any) {
      setErrorMsg(e?.message || String(e));
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this gallery item?')) return;
    setDeleting(true);
    setErrorMsg(null);
    try {
      await deleteGalleryItem(initialData.id);
      router.push('/admin/gallery');
      router.refresh();
    } catch (e: any) {
      setErrorMsg(e?.message || String(e));
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-white/10 pb-5">
        <div className="flex items-center space-x-3">
          <Link href="/admin/gallery" className="p-2 hover:bg-white/5 rounded-full transition">
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <h1 className="text-2xl font-bold tracking-tight">
            {isEdit ? 'Edit Gallery Item' : 'New Gallery Item'}
          </h1>
        </div>
        {isEdit && (
          <button
            onClick={handleDelete}
            disabled={deleting || submitting}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-red-600 hover:bg-red-700 disabled:opacity-50 text-xs font-semibold rounded transition"
          >
            {deleting ? <LoadingSpinner className="w-3 h-3 p-0" /> : <Trash className="h-3.5 w-3.5" />} Delete
          </button>
        )}
      </div>

      {errorMsg && (
        <div className="p-4 bg-red-900/20 border border-red-500/30 rounded text-red-200">{errorMsg}</div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 bg-white/5 p-6 rounded-lg border border-white/10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium mb-1.5">Title</label>
                <input
                  {...register('title')}
                  type="text"
                  className="w-full bg-transparent border border-white/10 rounded px-3 py-2 text-sm focus:border-[#7C3AED] focus:outline-none"
                  placeholder="Anniversary Dinner"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1.5">Tag / Category</label>
                <input
                  {...register('tag')}
                  type="text"
                  className="w-full bg-transparent border border-white/10 rounded px-3 py-2 text-sm focus:border-[#7C3AED] focus:outline-none"
                  placeholder="date-night"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1.5">Caption</label>
              <textarea
                {...register('caption')}
                rows={3}
                className="w-full bg-transparent border border-white/10 rounded px-3 py-2 text-sm focus:border-[#7C3AED] focus:outline-none"
                placeholder="A beautiful night under the stars..."
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium mb-1.5">Media Type *</label>
                <select
                  {...register('media_type')}
                  className="w-full bg-transparent border border-white/10 rounded px-3 py-2 text-sm focus:border-[#7C3AED] focus:outline-none"
                >
                  <option value="image" className="bg-[#18181B]">Image</option>
                  <option value="video" className="bg-[#18181B]">Video</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1.5">Taken At</label>
                <input
                  {...register('taken_at')}
                  type="datetime-local"
                  className="w-full bg-transparent border border-white/10 rounded px-3 py-2 text-sm focus:border-[#7C3AED] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1.5">Media URL *</label>
              <div className="flex gap-2">
                <input
                  {...register('media_url')}
                  type="text"
                  className="flex-1 bg-transparent border border-white/10 rounded px-3 py-2 text-sm focus:border-[#7C3AED] focus:outline-none"
                  placeholder="https://..."
                />
                <label className="flex items-center justify-center gap-1.5 px-3 py-2 bg-white/10 hover:bg-white/20 rounded text-xs font-semibold cursor-pointer transition">
                  <Upload className="h-4 w-4" />
                  Upload
                  <input type="file" className="hidden" accept="image/*,video/*" onChange={onFileUpload} disabled={uploading} />
                </label>
              </div>
              {errors.media_url && <p className="text-xs text-red-400 mt-1">{(errors.media_url as any).message}</p>}
            </div>

            <div className="flex items-center">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  {...register('is_favorite')}
                  type="checkbox"
                  className="rounded border-white/10 text-[#7C3AED] focus:ring-[#7C3AED]"
                />
                <span className="text-sm font-medium">Highlight / Add to Favorites</span>
              </label>
            </div>

            <div className="border-t border-white/10 pt-5 flex justify-end gap-3">
              <Link
                href="/admin/gallery"
                className="px-4 py-2 hover:bg-white/5 border border-white/10 rounded text-sm transition"
              >
                Cancel
              </Link>
              <button
                type="submit"
                disabled={submitting || uploading}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#7C3AED] hover:bg-[#7C3AED]/90 disabled:opacity-50 text-sm font-semibold rounded transition"
              >
                {submitting ? <LoadingSpinner className="w-4 h-4 p-0" /> : <Save className="h-4 w-4" />} Save Item
              </button>
            </div>
          </form>
        </div>

        {/* Media Preview Box */}
        <div className="bg-white/5 p-6 rounded-lg border border-white/10 flex flex-col justify-center items-center text-center space-y-4">
          <h3 className="text-sm font-semibold text-white/60 uppercase tracking-wider">Preview</h3>
          {uploading ? (
            <div className="py-12">
              <LoadingSpinner />
              <p className="text-xs text-white/40 mt-2">Uploading asset...</p>
            </div>
          ) : mediaUrlValue ? (
            <div className="w-full space-y-2">
              {watch('media_type') === 'video' ? (
                <video src={mediaUrlValue} controls className="max-h-64 mx-auto rounded border border-white/10 bg-black" />
              ) : (
                <img src={mediaUrlValue} alt="Preview" className="max-h-64 mx-auto rounded border border-white/10 object-contain bg-black/40" />
              )}
              <p className="text-xs text-white/40 break-all">{mediaUrlValue}</p>
            </div>
          ) : (
            <div className="py-12 space-y-2">
              <ImageIcon className="h-12 w-12 text-white/20 mx-auto" />
              <p className="text-sm text-white/40">No media linked or uploaded yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
