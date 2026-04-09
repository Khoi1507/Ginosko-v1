'use client';

import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export function TopBar({ onQuickAdd }: { onQuickAdd?: () => void }) {
  return (
    <header className="flex items-center justify-between border-b border-border bg-slate-950/40 px-6 py-3">
      <div className="relative w-full max-w-md">
        <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
        <Input placeholder="Search topics, concepts, sources" className="pl-9" />
      </div>
      <Button className="ml-4 border-accent text-accent hover:bg-accent/10" onClick={onQuickAdd}>Quick Add</Button>
    </header>
  );
}
