'use client';

import { FormEvent, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

export function QuickAddModal({ open, onClose, onCreated }: { open: boolean; onClose: () => void; onCreated?: () => void }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await fetch('/api/topics/create', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, description })
    });
    setLoading(false);
    setName('');
    setDescription('');
    onCreated?.();
    onClose();
  };

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80">
      <form onSubmit={onSubmit} className="panel w-full max-w-lg space-y-4 p-6">
        <div>
          <h2 className="text-lg font-semibold">Create Topic</h2>
          <p className="text-sm text-slate-400">Start a new structured workspace topic.</p>
        </div>
        <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Topic name" required />
        <Textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Short topic description" rows={4} />
        <div className="flex justify-end gap-2">
          <Button type="button" onClick={onClose}>Cancel</Button>
          <Button type="submit" className="border-accent text-accent" disabled={loading}>{loading ? 'Creating...' : 'Create Topic'}</Button>
        </div>
      </form>
    </div>
  );
}
