'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookOpen, House, Library, Map, Settings, Trophy } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

const links = [
  { href: '/home', label: 'Home', icon: House },
  { href: '/library', label: 'Library', icon: Library },
  { href: '/map', label: 'Map', icon: Map },
  { href: '/progress', label: 'Progress', icon: Trophy },
  { href: '/settings', label: 'Settings', icon: Settings }
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-screen w-64 flex-col border-r border-border bg-slate-950/70 p-4">
      <div className="mb-6 flex items-center gap-2 text-accent">
        <BookOpen className="h-4 w-4" />
        <span className="text-sm font-semibold uppercase tracking-[0.16em]">Ginosko</span>
      </div>
      <nav className="space-y-1">
        {links.map((link) => {
          const Icon = link.icon;
          return (
            <Link key={link.href} href={link.href} className={cn('flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-slate-900', pathname.startsWith(link.href) && 'bg-slate-900 text-slate-100')}>
              <Icon className="h-4 w-4" />
              {link.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
