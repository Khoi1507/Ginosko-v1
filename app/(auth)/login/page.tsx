'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { getSupabaseClient } from '@/lib/supabase/client';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const supabase = getSupabaseClient();
    if (!supabase) {
      setError('Supabase is not configured. Fill .env.local using .env.example comments.');
      setLoading(false);
      return;
    }

    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }

    router.push('/home');
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4">
      <form onSubmit={onSubmit} className="panel w-full max-w-md space-y-4 p-6">
        <div>
          <h1 className="text-xl font-semibold">Login</h1>
          <p className="mt-1 text-sm text-slate-400">Access your structured understanding workspace.</p>
        </div>
        <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" required />
        <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" required />
        {error && <p className="text-sm text-error">{error}</p>}
        <Button type="submit" className="w-full border-accent text-accent" disabled={loading}>{loading ? 'Signing in...' : 'Sign in'}</Button>
        <p className="text-sm text-slate-400">Need an account? <Link href="/signup" className="text-accent">Create one</Link></p>
      </form>
    </main>
  );
}
