export function MiniBarChart({ values, labels }: { values: number[]; labels: string[] }) {
  const max = Math.max(...values, 1);

  return (
    <div className="space-y-3">
      <div className="flex h-40 items-end gap-3">
        {values.map((value, index) => (
          <div key={`${labels[index]}-${value}`} className="flex flex-1 flex-col items-center gap-3">
            <div className="flex w-full items-end rounded-t-2xl bg-slate-800/50" style={{ height: '100%' }}>
              <div
                className="w-full rounded-t-2xl bg-gradient-to-t from-emerald-500 to-teal-300"
                style={{ height: `${Math.max((value / max) * 100, 14)}%` }}
              />
            </div>
            <span className="text-xs text-slate-400">{labels[index]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
