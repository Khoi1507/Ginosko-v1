'use client';

import { useEffect, useState } from 'react';
import { AppSidebar } from '@/components/shell/app-sidebar';
import { TopBar } from '@/components/shell/top-bar';
import { QuickAddModal } from '@/components/shell/quick-add-modal';
import { TopicCard } from '@/components/home/topic-card';
import { ResumeCard } from '@/components/home/resume-card';
import { RecommendationCard } from '@/components/home/recommendation-card';
import { ReviewAlertCard } from '@/components/home/review-alert-card';
import { ProgressMiniWidget } from '@/components/home/progress-mini-widget';
import { OpenQuestionList } from '@/components/home/open-question-list';
import { Topic } from '@/types/domain';

export default function HomePage() {
  const [topics, setTopics] = useState<Topic[]>([]);
  const [quickAddOpen, setQuickAddOpen] = useState(false);

  const loadTopics = async () => {
    const res = await fetch('/api/topics/list');
    const data = await res.json();
    setTopics(Array.isArray(data) ? data : []);
  };

  useEffect(() => {
    loadTopics();
  }, []);

  return (
    <div className="flex min-h-screen">
      <AppSidebar />
      <div className="flex min-h-screen flex-1 flex-col">
        <TopBar onQuickAdd={() => setQuickAddOpen(true)} />
        <main className="grid grid-cols-12 gap-4 p-6">
          <section className="col-span-7 space-y-4">
            <h1 className="text-lg font-semibold">Active Topics</h1>
            <div className="grid grid-cols-2 gap-4">
              {topics.length ? topics.map((topic) => <TopicCard key={topic.id} topic={topic} />) : <div className="panel col-span-2 p-4 text-sm text-slate-400">No topics yet. Use Quick Add to create your first topic.</div>}
            </div>
          </section>
          <section className="col-span-5 space-y-4">
            <ResumeCard />
            <RecommendationCard />
            <ReviewAlertCard />
            <ProgressMiniWidget />
            <OpenQuestionList />
          </section>
        </main>
      </div>
      <QuickAddModal open={quickAddOpen} onClose={() => setQuickAddOpen(false)} onCreated={loadTopics} />
    </div>
  );
}
