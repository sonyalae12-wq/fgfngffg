export function ReadinessGauge({ score, label }: { score: number; label: string }) {
  const circumference = 2 * Math.PI * 54;
  const progress = circumference - (score / 100) * circumference;

  return (
    <div className="relative flex h-40 w-40 items-center justify-center rounded-full border border-white/10 bg-slate-950/60">
      <svg viewBox="0 0 140 140" className="absolute inset-0 h-full w-full -rotate-90">
        <circle cx="70" cy="70" r="54" fill="none" stroke="rgba(148,163,184,0.15)" strokeWidth="10" />
        <circle
          cx="70"
          cy="70"
          r="54"
          fill="none"
          stroke="url(#readinessGradient)"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={progress}
        />
        <defs>
          <linearGradient id="readinessGradient" x1="0%" x2="100%" y1="0%" y2="100%">
            <stop offset="0%" stopColor="#34d399" />
            <stop offset="100%" stopColor="#2dd4bf" />
          </linearGradient>
        </defs>
      </svg>
      <div className="relative text-center">
        <p className="text-4xl font-semibold text-white">{score}</p>
        <p className="mt-1 text-xs uppercase tracking-[0.3em] text-slate-400">{label}</p>
      </div>
    </div>
  );
}
