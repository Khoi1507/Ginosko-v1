'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils/cn';

const modes = ['understand', 'compare', 'ground', 'challenge', 'notes'];

export function WorkspaceModeTabs({ topicId }: { topicId: string }) {
  const pathname = usePathname();
  return (
    <div className="flex gap-2 border-b border-border px-4 py-2">
      {modes.map((mode) => (
        <Link key={mode} href={`/workspace/${topicId}/${mode}`} className={cn('rounded-md px-3 py-1 text-sm capitalize text-slate-400', pathname.endsWith(`/${mode}`) && 'bg-slate-800 text-slate-100')}>
          {mode}
        </Link>
      ))}
    </div>
  );
}
