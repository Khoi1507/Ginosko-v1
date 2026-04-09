import Link from 'next/link';
import { Topic } from '@/types/domain';

export function TopicCard({ topic }: { topic: Topic }) {
  return (
    <Link href={`/workspace/${topic.id}/understand`} className="panel block p-4 hover:border-accent/60">
      <h3 className="text-sm font-semibold text-slate-100">{topic.name}</h3>
      <p className="mt-2 text-xs text-slate-400 line-clamp-3">{topic.description || 'No description yet.'}</p>
      <p className="mt-3 text-xs text-slate-500">Last active {new Date(topic.last_accessed).toLocaleDateString()}</p>
    </Link>
  );
}
