import { ReactNode } from 'react';

export function StatCard({
  label,
  value,
  helper,
  accent,
}: {
  label: string;
  value: string;
  helper: string;
  accent?: ReactNode;
}) {
  return (
    <div className="rounded-[1.75rem] border border-white/10 bg-slate-900/70 p-5 shadow-soft backdrop-blur">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-slate-400">{label}</p>
          <h3 className="mt-3 text-3xl font-semibold text-white">{value}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-400">{helper}</p>
        </div>
        {accent ? <div className="rounded-2xl bg-slate-950/60 p-3">{accent}</div> : null}
      </div>
    </div>
  );
}
