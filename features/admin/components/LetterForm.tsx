'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { letterSchema, type LetterInput } from '../schemas/contentSchema';
import { createLetter, updateLetter, deleteLetter } from '../services/contentService';
import { LoadingSpinner } from '@/components/ui';
import { ArrowLeft, Save, Trash } from 'lucide-react';
import Link from 'next/link';

interface LetterFormProps {
  initialData?: any;
}

export function LetterForm({ initialData }: LetterFormProps) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const isEdit = !!initialData?.id;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<any>({
    resolver: zodResolver(letterSchema) as any,
    defaultValues: {
      title: initialData?.title || '',
      content: initialData?.content || '',
      is_locked: initialData?.is_locked || false,
      unlock_at: initialData?.unlock_at ? new Date(initialData.unlock_at).toISOString().slice(0, 16) : '',
      secret_passcode: initialData?.secret_passcode || '',
    },
  });

  const onSubmit = async (data: any) => {
    setSubmitting(true);
    setErrorMsg(null);
    try {
      const submissionData = {
        ...data,
        unlock_at: data.unlock_at ? new Date(data.unlock_at).toISOString() : null,
        secret_passcode: data.secret_passcode || null,
      };

      if (isEdit) {
        await updateLetter(initialData.id, submissionData);
      } else {
        await createLetter(submissionData);
      }
      router.push('/admin/content');
      router.refresh();
    } catch (e: any) {
      setErrorMsg(e?.message || String(e));
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this letter?')) return;
    setDeleting(true);
    setErrorMsg(null);
    try {
      await deleteLetter(initialData.id);
      router.push('/admin/content');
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
          <Link href="/admin/content" className="p-2 hover:bg-white/5 rounded-full transition">
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <h1 className="text-2xl font-bold tracking-tight">
            {isEdit ? 'Edit Letter' : 'New Letter'}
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

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 bg-white/5 p-6 rounded-lg border border-white/10">
        <div>
          <label className="block text-sm font-medium mb-1">Title *</label>
          <input
            {...register('title')}
            type="text"
            className="w-full bg-transparent border border-white/10 rounded px-3 py-2 text-sm focus:border-[#FF4D8D] focus:outline-none"
          />
          {errors.title && <p className="text-xs text-red-400 mt-1">{(errors.title as any).message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Content *</label>
          <textarea
            {...register('content')}
            rows={8}
            className="w-full bg-transparent border border-white/10 rounded px-3 py-2 text-sm focus:border-[#FF4D8D] focus:outline-none"
          />
          {errors.content && <p className="text-xs text-red-400 mt-1">{(errors.content as any).message}</p>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="flex items-center h-full pt-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                {...register('is_locked')}
                type="checkbox"
                className="rounded border-white/10 text-[#FF4D8D] focus:ring-[#FF4D8D]"
              />
              <span className="text-sm font-medium">Requires Unlock</span>
            </label>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Unlock Date & Time</label>
            <input
              {...register('unlock_at')}
              type="datetime-local"
              className="w-full bg-transparent border border-white/10 rounded px-3 py-2 text-sm focus:border-[#FF4D8D] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Secret Passcode</label>
            <input
              {...register('secret_passcode')}
              type="text"
              className="w-full bg-transparent border border-white/10 rounded px-3 py-2 text-sm focus:border-[#FF4D8D] focus:outline-none"
            />
          </div>
        </div>

        <div className="border-t border-white/10 pt-5 flex justify-end gap-3">
          <Link
            href="/admin/content"
            className="px-4 py-2 hover:bg-white/5 border border-white/10 rounded text-sm transition"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#FF4D8D] hover:bg-[#FF4D8D]/90 disabled:opacity-50 text-sm font-semibold rounded transition"
          >
            {submitting ? <LoadingSpinner className="w-4 h-4 p-0" /> : <Save className="h-4 w-4" />} Save Letter
          </button>
        </div>
      </form>
    </div>
  );
}
