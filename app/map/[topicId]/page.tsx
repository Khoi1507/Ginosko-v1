import { AppSidebar } from '@/components/shell/app-sidebar';
import { TopBar } from '@/components/shell/top-bar';

export default function TopicMapPage({ params }: { params: { topicId: string } }) {
  return <div className="flex min-h-screen"><AppSidebar /><div className="flex-1"><TopBar /><main className="p-4"><div className="panel p-4 text-sm text-slate-300">Topic map scaffold for topic {params.topicId}.</div></main></div></div>;
}
