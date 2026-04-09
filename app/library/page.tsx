import { AppSidebar } from '@/components/shell/app-sidebar';
import { TopBar } from '@/components/shell/top-bar';

export default function LibraryPage() {
  return <div className="flex min-h-screen"><AppSidebar /><div className="flex-1"><TopBar /><main className="p-4"><div className="panel p-4 text-sm text-slate-400">Library upload flow begins in Phase 2.</div></main></div></div>;
}
