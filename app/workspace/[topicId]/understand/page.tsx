'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { TopicTree } from '@/components/workspace/topic-tree';
import { RelatedSourcesPanel } from '@/components/workspace/related-sources-panel';
import { RelatedConceptsPanel } from '@/components/workspace/related-concepts-panel';
import { NotesPanel } from '@/components/workspace/notes-panel';
import { TopicOverviewSection } from '@/components/workspace/topic-overview-section';
import { KeyConceptList } from '@/components/workspace/key-concept-list';
import { PrerequisiteList } from '@/components/workspace/prerequisite-list';
import { RelatedTopicsList } from '@/components/workspace/related-topics-list';
import { TopicOverview } from '@/types/domain';

export default function UnderstandPage({ params }: { params: { topicId: string } }) {
  const [overview, setOverview] = useState<TopicOverview | null>(null);
  const [loading, setLoading] = useState(false);

  const generateOverview = async () => {
    setLoading(true);
    const res = await fetch('/api/ai/topic-overview', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ topic: `Topic ${params.topicId.slice(0, 8)}` })
    });
    const data = await res.json();
    setOverview(data);
    setLoading(false);
  };

  return (
    <main className="grid flex-1 grid-cols-[280px_1fr_320px] gap-4 p-4">
      <TopicTree />
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-base font-semibold">Understand</h1>
          <Button onClick={generateOverview} className="border-accent text-accent">{loading ? 'Generating...' : 'Generate Overview'}</Button>
        </div>
        <TopicOverviewSection overview={overview} />
        <div className="grid grid-cols-3 gap-4">
          <KeyConceptList items={overview?.key_concepts ?? []} />
          <PrerequisiteList items={overview?.prerequisites ?? []} />
          <RelatedTopicsList items={overview?.related_topics ?? []} />
        </div>
      </section>
      <section className="space-y-4">
        <RelatedSourcesPanel />
        <RelatedConceptsPanel />
        <NotesPanel />
      </section>
    </main>
  );
}
