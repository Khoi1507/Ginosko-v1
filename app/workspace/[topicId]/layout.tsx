import { AppSidebar } from '@/components/shell/app-sidebar';
import { TopBar } from '@/components/shell/top-bar';
import { WorkspaceModeTabs } from '@/components/workspace/workspace-mode-tabs';

export default function WorkspaceLayout({ children, params }: { children: React.ReactNode; params: { topicId: string } }) {
  return (
    <div className="flex min-h-screen">
      <AppSidebar />
      <div className="flex flex-1 flex-col">
        <TopBar />
        <WorkspaceModeTabs topicId={params.topicId} />
        {children}
      </div>
    </div>
  );
}
