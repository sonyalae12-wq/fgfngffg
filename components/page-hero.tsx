import { ReactNode } from 'react';

export function PageHero({
  eyebrow,
  title,
  description,
  actions,
  badges,
}: {
  eyebrow: string;
  title: string;
  description: string;
  actions?: ReactNode;
  badges?: string[];
}) {
  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[radial-gradient(circle_at_top_left,_rgba(52,211,153,0.25),_transparent_35%),linear-gradient(135deg,_rgba(15,23,42,0.95),_rgba(2,6,23,0.95))] p-6 shadow-soft lg:p-8">
      <div className="absolute inset-0 bg-[linear-gradient(120deg,transparent,rgba(255,255,255,0.04),transparent)]" />
      <div className="relative flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <p className="text-xs uppercase tracking-[0.4em] text-emerald-300">{eyebrow}</p>
          <h1 className="mt-3 text-3xl font-semibold text-white lg:text-4xl">{title}</h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300 lg:text-base">{description}</p>
          {badges?.length ? (
            <div className="mt-5 flex flex-wrap gap-2">
              {badges.map((badge) => (
                <span key={badge} className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-200">
                  {badge}
                </span>
              ))}
            </div>
          ) : null}
        </div>

        {actions ? <div className="relative z-10 flex flex-wrap gap-3">{actions}</div> : null}
      </div>
    </section>
  );
}
