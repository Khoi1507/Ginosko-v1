'use client';

import { FormEvent, useState } from 'react';
import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { getSupabaseClient } from '@/lib/supabase/client';

export default function SignupPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setMessage(null);
    setLoading(true);

    const supabase = getSupabaseClient();
    if (!supabase) {
      setError('Supabase is not configured. Fill .env.local using .env.example comments.');
      setLoading(false);
      return;
    }

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        // IMPORTANT: set this in Supabase Auth -> URL Configuration as an allowed redirect URL.
        emailRedirectTo: `${window.location.origin}/login`
      }
    });

    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }

    setMessage('Account created. Check your email to confirm your account, then log in.');
    setLoading(false);
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4">
      <form onSubmit={onSubmit} className="panel w-full max-w-md space-y-4 p-6">
        <div>
          <h1 className="text-xl font-semibold">Sign up</h1>
          <p className="mt-1 text-sm text-slate-400">Create an account for your private workspace.</p>
        </div>
        <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" required />
        <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password (min 6 chars)" minLength={6} required />
        {error && <p className="text-sm text-error">{error}</p>}
        {message && <p className="text-sm text-recommended">{message}</p>}
        <Button type="submit" className="w-full border-accent text-accent" disabled={loading}>{loading ? 'Creating account...' : 'Create account'}</Button>
        <p className="text-sm text-slate-400">Already have an account? <Link href="/login" className="text-accent">Log in</Link></p>
      </form>
    </main>
  );
}
