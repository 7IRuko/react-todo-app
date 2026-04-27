interface TodoStatsProps {
  activeCount: number;
}

export function TodoStats({ activeCount }: TodoStatsProps) {
  const itemLabel = activeCount === 1 ? 'item' : 'items';
  return (
    <p className="text-sm text-slate-500 mt-4">
      {activeCount} {itemLabel} left
    </p>
  );
}
