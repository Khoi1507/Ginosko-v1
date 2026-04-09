export function RelatedTopicsList({ items }: { items: string[] }) {
  return <div className="panel p-4"><h3 className="text-sm font-semibold">Related Topics</h3><ul className="mt-2 space-y-1 text-sm text-slate-300">{items.map((item) => <li key={item}>• {item}</li>)}</ul></div>;
}
