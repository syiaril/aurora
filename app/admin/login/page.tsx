"use client";

import React, { useState } from 'react';
import { useSupabase } from '@/providers/SupabaseProvider';
import { LoadingSpinner } from '@/components/ui';

export default function AdminLoginPage() {
  const supabase = useSupabase();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function handleMagicLink(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    const form = e.currentTarget;
    const fd = new FormData(form);
    const email = fd.get('email') as string;
    if (!email) {
      setLoading(false);
      return;
    }

    try {
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: `${window.location.origin}/admin/dashboard`
        }
      });
      if (error) throw error;
      setMessage('Magic link sent if the email is registered.');
    } catch (err: any) {
      setMessage(`Error: ${err?.message || String(err)}`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#09090B] px-4">
      <div className="w-full max-w-md p-8 bg-white/5 backdrop-blur-md rounded-lg border border-white/10 space-y-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold tracking-tight text-white">Admin Sign In</h1>
          <p className="text-sm text-white/50 mt-1">Authenticate to manage Aurora V2 content</p>
        </div>

        {message && (
          <div className="p-3 text-sm text-center bg-white/5 rounded border border-white/10 text-white/80">
            {message}
          </div>
        )}

        <form onSubmit={handleMagicLink} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-white/70 mb-1.5">Email Address</label>
            <input
              name="email"
              type="email"
              required
              className="w-full p-2.5 rounded bg-transparent border border-white/10 text-white text-sm focus:border-[#FF4D8D] focus:outline-none"
              placeholder="admin@example.com"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 bg-[#FF4D8D] hover:bg-[#FF4D8D]/90 disabled:opacity-50 text-white font-semibold rounded text-sm transition flex items-center justify-center gap-2"
          >
            {loading ? <LoadingSpinner className="h-4 w-4 p-0" /> : 'Send Magic Link'}
          </button>
        </form>
      </div>
    </div>
  );
}
