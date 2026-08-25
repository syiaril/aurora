import React from 'react';
import Link from 'next/link';
import { requireAdmin } from '@/lib/supabase/admin';
import { listContent } from '@/features/admin/services/contentService';
import { FileText, Plus, ArrowLeft, Lock, Unlock, Edit } from 'lucide-react';

export default async function AdminContentListPage() {
  await requireAdmin();

  let items: any[] = [];
  let errorMsg: string | null = null;
  try {
    items = await listContent();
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
          <h1 className="text-3xl font-bold tracking-tight">Letters Content</h1>
        </div>
        <Link
          href="/admin/content/new"
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-[#FF4D8D] hover:bg-[#FF4D8D]/90 text-white text-sm font-semibold rounded transition"
        >
          <Plus className="h-4 w-4" /> Create Letter
        </Link>
      </div>

      {errorMsg ? (
        <div className="p-4 bg-red-900/20 border border-red-500/30 rounded text-red-200">{errorMsg}</div>
      ) : items.length === 0 ? (
        <div className="text-center py-12 bg-white/5 rounded-lg border border-white/5">
          <FileText className="mx-auto h-12 w-12 text-white/20 mb-3" />
          <h3 className="text-lg font-medium text-white/70">No letters found</h3>
          <p className="text-sm text-white/40 mt-1">Get started by creating your first letter content.</p>
        </div>
      ) : (
        <div className="overflow-x-auto bg-white/5 rounded-lg border border-white/10">
          <table className="min-w-full divide-y divide-white/10 text-left text-sm text-white/80">
            <thead className="bg-white/5 text-xs font-semibold uppercase tracking-wider text-white/60">
              <tr>
                <th className="px-6 py-4">Title</th>
                <th className="px-6 py-4">Lock Status</th>
                <th className="px-6 py-4">Unlock Date</th>
                <th className="px-6 py-4">Passcode</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {items.map((letter: any) => (
                <tr key={letter.id} className="hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4 font-medium text-white">{letter.title}</td>
                  <td className="px-6 py-4">
                    {letter.is_locked ? (
                      <span className="inline-flex items-center gap-1 text-red-400 bg-red-400/10 px-2 py-0.5 rounded text-xs">
                        <Lock className="h-3 w-3" /> Locked
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-green-400 bg-green-400/10 px-2 py-0.5 rounded text-xs">
                        <Unlock className="h-3 w-3" /> Unlocked
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-white/60">{letter.unlock_at || '-'}</td>
                  <td className="px-6 py-4 text-white/60">{letter.secret_passcode || '-'}</td>
                  <td className="px-6 py-4 text-right space-x-2">
                    <Link
                      href={`/admin/content/${letter.id}`}
                      className="inline-flex items-center gap-1 px-3 py-1 bg-white/10 hover:bg-white/20 rounded text-xs transition"
                    >
                      <Edit className="h-3 w-3" /> Edit
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
