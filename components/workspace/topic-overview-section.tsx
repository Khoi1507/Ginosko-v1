import { TopicOverview } from '@/types/domain';

export function TopicOverviewSection({ overview }: { overview: TopicOverview | null }) {
  if (!overview) return <div className="panel p-4 text-sm text-slate-400">Generate an overview to start structured understanding.</div>;

  return (
    <section className="panel space-y-4 p-4">
      <div>
        <h2 className="text-sm font-semibold text-slate-300">What this is</h2>
        <p className="mt-1 text-sm text-slate-100">{overview.what_this_is}</p>
      </div>
      <div>
        <h2 className="text-sm font-semibold text-slate-300">Why it matters</h2>
        <p className="mt-1 text-sm text-slate-100">{overview.why_it_matters}</p>
      </div>
    </section>
  );
}
