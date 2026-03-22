'use client';

import Link from 'next/link';
import { AppShell } from '@/components/app-shell';
import { MiniBarChart } from '@/components/mini-bar-chart';
import { PageHero } from '@/components/page-hero';
import { ReadinessGauge } from '@/components/readiness-gauge';
import { SectionCard } from '@/components/section-card';
import { StatCard } from '@/components/stat-card';
import { useAppState } from '@/lib/store';
import { getDictionary } from '@/lib/translations';

export default function DashboardPage() {
  const { user, readiness, sessions, goals, recommendations, settings } = useAppState();
  const latestSession = sessions.at(-1);
  const weeklyVolumes = sessions.map((session) =>
    session.exercises.reduce((sum, exercise) => sum + exercise.weight * exercise.reps * exercise.sets, 0),
  );
  const dictionary = getDictionary(settings.preferredLanguage);

  return (
    <AppShell>
      <div className="space-y-6">
        <PageHero
          eyebrow={dictionary.dashboard.eyebrow}
          title={`${dictionary.dashboard.title}, ${user.name}`}
          description={dictionary.dashboard.description}
          badges={[`${user.streakDays} day streak`, user.level, readiness.label]}
          actions={
            <>
              <Link href="/new-session" className="rounded-2xl bg-emerald-400 px-5 py-3 font-semibold text-slate-950 hover:bg-emerald-300">
                {dictionary.dashboard.startSession}
              </Link>
              <Link href="/history" className="rounded-2xl border border-white/10 bg-slate-950/60 px-5 py-3 font-semibold text-white hover:border-emerald-400/40">
                {dictionary.dashboard.viewHistory}
              </Link>
            </>
          }
        />

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <StatCard label="Streak" value={`${user.streakDays} days`} helper="Consistency momentum across the current training cycle" />
          <StatCard label="Sessions logged" value={`${sessions.length}`} helper="Mock sessions persisted locally and can sync to Supabase" />
          <StatCard label="Active goals" value={`${goals.length}`} helper="Live goals you can adjust from the Goals page" />
          <StatCard label="Latest focus" value={latestSession?.focus ?? 'No sessions'} helper={latestSession?.date ?? 'Create your first session'} />
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
          <SectionCard title="Readiness & weekly output" subtitle={readiness.description}>
            <div className="grid gap-6 lg:grid-cols-[0.55fr_1fr] lg:items-center">
              <div className="flex justify-center">
                <ReadinessGauge score={readiness.score} label={dictionary.common.readiness} />
              </div>
              <div>
                <div className="mb-4 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm text-slate-400">Weekly volume trend</p>
                    <h3 className="text-xl font-semibold text-white">Training density at a glance</h3>
                  </div>
                  <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-200">
                    Recovery-aware
                  </span>
                </div>
                <MiniBarChart values={weeklyVolumes} labels={sessions.map((session) => session.date.slice(5))} />
              </div>
            </div>
          </SectionCard>

          <SectionCard title={dictionary.dashboard.goalsSnapshot} subtitle="Stay aligned with strength, physique, and consistency targets.">
            <div className="space-y-4">
              {goals.map((goal) => (
                <div key={goal.id} className="rounded-2xl bg-slate-950/60 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-semibold text-white">{goal.title}</h3>
                      <p className="mt-1 text-sm text-slate-400">{goal.target}</p>
                    </div>
                    <span className="text-sm font-medium text-emerald-300">{goal.progress}%</span>
                  </div>
                  <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-800">
                    <div className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-teal-300" style={{ width: `${goal.progress}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <SectionCard title={dictionary.dashboard.recommendations} subtitle="Tap any exercise to inspect its rationale, recent history, and next prescription.">
            <div className="space-y-3">
              {recommendations.map((recommendation) => (
                <Link
                  key={recommendation.exerciseId}
                  href={`/exercise/${recommendation.exerciseId}`}
                  className="group flex flex-col gap-3 rounded-2xl border border-white/10 bg-slate-950/60 p-4 hover:border-emerald-400/40"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <h3 className="font-semibold text-white">{recommendation.exerciseName}</h3>
                      <p className="text-sm text-slate-400">{recommendation.reasoning}</p>
                    </div>
                    <span className="rounded-full bg-slate-800 px-3 py-1 text-xs uppercase tracking-wide text-slate-300">
                      {recommendation.overloadType}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm text-emerald-300">
                      Next target: {recommendation.suggestedWeight} kg × {recommendation.suggestedReps} reps
                    </p>
                    <span className="text-sm text-slate-500 transition group-hover:text-emerald-300">Inspect →</span>
                  </div>
                </Link>
              ))}
            </div>
          </SectionCard>

          <SectionCard title={dictionary.dashboard.flow} subtitle="Use this exact path to validate the personal app manually after setup.">
            <ol className="space-y-4 text-sm text-slate-300">
              <li className="rounded-2xl bg-slate-950/60 p-4">1. Sign in with your email and password.</li>
              <li className="rounded-2xl bg-slate-950/60 p-4">2. Review readiness, goals, and recommendations on Dashboard.</li>
              <li className="rounded-2xl bg-slate-950/60 p-4">3. Open New Session and save the recommended plan.</li>
              <li className="rounded-2xl bg-slate-950/60 p-4">4. Confirm the entry appears in History and Stats.</li>
              <li className="rounded-2xl bg-slate-950/60 p-4">5. Tweak Goals and Settings to verify local/cloud persistence.</li>
            </ol>
          </SectionCard>
        </div>
      </div>
    </AppShell>
  );
}
