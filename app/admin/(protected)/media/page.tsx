'use client';

import React, { useState, useEffect, useTransition } from 'react';
import { listMedia, uploadMedia, deleteMedia } from '@/features/admin/services/mediaService';
import { STORAGE_BUCKETS, getStorageUrl } from '@/lib/supabase/client';
import { LoadingSpinner } from '@/components/ui';
import { ArrowLeft, Trash, Upload, Copy, HardDrive, ExternalLink } from 'lucide-react';
import Link from 'next/link';

export default function AdminMediaLibraryPage() {
  const [activeBucket, setActiveBucket] = useState<keyof typeof STORAGE_BUCKETS>('gallery');
  const [files, setFiles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const fetchFiles = async (bucket: keyof typeof STORAGE_BUCKETS) => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const data = await listMedia(bucket);
      setFiles(data);
    } catch (err: any) {
      setErrorMsg(`Failed to list files: ${err?.message || String(err)}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFiles(activeBucket);
  }, [activeBucket]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setErrorMsg(null);
    setSuccessMsg(null);
    try {
      const fileName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.]/g, '_')}`;
      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);

      await uploadMedia(activeBucket, fileName, buffer, file.type);
      setSuccessMsg(`File uploaded successfully as ${fileName}`);
      fetchFiles(activeBucket);
    } catch (err: any) {
      setErrorMsg(`Upload failed: ${err?.message || String(err)}`);
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteFile = async (fileName: string) => {
    if (!window.confirm(`Delete ${fileName} from ${activeBucket}?`)) return;
    setErrorMsg(null);
    setSuccessMsg(null);
    startTransition(async () => {
      try {
        await deleteMedia(activeBucket, [fileName]);
        setSuccessMsg(`Deleted ${fileName} successfully.`);
        fetchFiles(activeBucket);
      } catch (err: any) {
        setErrorMsg(`Failed to delete: ${err?.message || String(err)}`);
      }
    });
  };

  const handleCopyLink = (fileName: string) => {
    const publicUrl = getStorageUrl(activeBucket, fileName);
    navigator.clipboard.writeText(publicUrl);
    alert('Public asset URL copied to clipboard!');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-white/10 pb-5">
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-sm text-white/50">
            <Link href="/admin/dashboard" className="hover:underline flex items-center gap-1">
              <ArrowLeft className="h-3 w-3" /> Dashboard
            </Link>
          </div>
          <div className="flex items-center space-x-2.5">
            <HardDrive className="h-8 w-8 text-[#FFD166]" />
            <h1 className="text-3xl font-bold tracking-tight">Media Library</h1>
          </div>
        </div>
        <label className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-[#FFD166] hover:bg-[#FFD166]/95 text-black text-sm font-semibold rounded cursor-pointer transition">
          <Upload className="h-4 w-4" />
          {uploading ? 'Uploading...' : 'Upload File'}
          <input type="file" className="hidden" onChange={handleFileUpload} disabled={uploading} />
        </label>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-white/10 gap-2">
        {Object.keys(STORAGE_BUCKETS).map((bucket) => (
          <button
            key={bucket}
            onClick={() => setActiveBucket(bucket as any)}
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-all ${
              activeBucket === bucket
                ? 'border-[#FFD166] text-[#FFD166]'
                : 'border-transparent text-white/60 hover:text-white'
            }`}
          >
            {bucket.toUpperCase()}
          </button>
        ))}
      </div>

      {errorMsg && (
        <div className="p-4 bg-red-900/20 border border-red-500/30 rounded text-red-200">{errorMsg}</div>
      )}
      {successMsg && (
        <div className="p-4 bg-green-900/20 border border-green-500/30 rounded text-green-200">{successMsg}</div>
      )}

      {loading ? (
        <div className="flex justify-center items-center py-24">
          <LoadingSpinner />
        </div>
      ) : files.length === 0 ? (
        <div className="text-center py-16 bg-white/5 rounded-lg border border-white/10">
          <HardDrive className="mx-auto h-12 w-12 text-white/20 mb-3" />
          <h3 className="text-lg font-medium text-white/70">Bucket is empty</h3>
          <p className="text-sm text-white/40 mt-1">Upload assets to start managing files in this storage bucket.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {files.map((file) => {
            const fileUrl = getStorageUrl(activeBucket, file.name);
            const isImage = file.metadata?.mimetype?.startsWith('image/') || /\.(jpg|jpeg|png|webp|gif)$/i.test(file.name);
            return (
              <div key={file.id || file.name} className="bg-white/5 border border-white/10 rounded-lg overflow-hidden group hover:border-[#FFD166]/30 transition flex flex-col justify-between">
                <div className="aspect-square bg-black/40 flex items-center justify-center relative overflow-hidden">
                  {isImage ? (
                    <img src={fileUrl} alt={file.name} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-xs uppercase text-white/40 font-bold bg-white/5 px-2 py-1 rounded">
                      {file.metadata?.mimetype || 'file'}
                    </span>
                  )}
                </div>
                <div className="p-4 space-y-3">
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-white truncate" title={file.name}>
                      {file.name}
                    </p>
                    <p className="text-xs text-white/40">
                      {(file.metadata?.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                  <div className="flex justify-between items-center pt-2 border-t border-white/5">
                    <button
                      onClick={() => handleCopyLink(file.name)}
                      className="p-1.5 hover:bg-white/10 rounded text-white/60 hover:text-white transition"
                      title="Copy public URL"
                    >
                      <Copy className="h-4 w-4" />
                    </button>
                    <a
                      href={fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 hover:bg-white/10 rounded text-white/60 hover:text-white transition"
                      title="Open file in new tab"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                    <button
                      onClick={() => handleDeleteFile(file.name)}
                      disabled={isPending}
                      className="p-1.5 hover:bg-red-500/10 rounded text-white/60 hover:text-red-400 transition"
                      title="Delete asset"
                    >
                      <Trash className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
