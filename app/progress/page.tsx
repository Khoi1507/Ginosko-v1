import { AppSidebar } from '@/components/shell/app-sidebar';
import { TopBar } from '@/components/shell/top-bar';

export default function ProgressPage() {
  return <div className="flex min-h-screen"><AppSidebar /><div className="flex-1"><TopBar /><main className="p-4"><div className="panel p-4 text-sm text-slate-400">Progress view scaffolded for Phase 4.</div></main></div></div>;
}
