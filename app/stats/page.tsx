'use client';

import { AppShell } from '@/components/app-shell';
import { MiniBarChart } from '@/components/mini-bar-chart';
import { PageHero } from '@/components/page-hero';
import { SectionCard } from '@/components/section-card';
import { StatCard } from '@/components/stat-card';
import { useAppState } from '@/lib/store';
import { getDictionary } from '@/lib/translations';

export default function StatsPage() {
  const { sessions, exercises, recommendations, settings } = useAppState();
  const dictionary = getDictionary(settings.preferredLanguage);
  const totalVolume = sessions.reduce(
    (sum, session) =>
      sum + session.exercises.reduce((inner, exercise) => inner + exercise.weight * exercise.reps * exercise.sets, 0),
    0,
  );
  const averageSessionDuration = Math.round(
    sessions.reduce((sum, session) => sum + session.durationMinutes, 0) / sessions.length,
  );
  const topRecommendation = recommendations.find((item) => item.overloadType === 'weight') ?? recommendations[0];
  const sessionVolumes = sessions.map((session) =>
    session.exercises.reduce((sum, exercise) => sum + exercise.weight * exercise.reps * exercise.sets, 0),
  );
  const muscleGroupCounts = exercises.reduce<Record<string, number>>((acc, exercise) => {
    acc[exercise.muscleGroup] = (acc[exercise.muscleGroup] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <AppShell>
      <div className="space-y-6">
        <PageHero
          eyebrow={dictionary.stats.eyebrow}
          title={dictionary.stats.title}
          description={dictionary.stats.description}
          badges={['Volume tracking', 'Trend overview', 'Plan density']}
        />

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <StatCard label="Total volume" value={`${Math.round(totalVolume).toLocaleString()} kg`} helper="Accumulated across all logged sessions" />
          <StatCard label="Avg. session" value={`${averageSessionDuration} min`} helper="Mean workout duration in current mock history" />
          <StatCard label="Tracked exercises" value={`${exercises.length}`} helper="Exercises included in the active training pool" />
          <StatCard label="Top progression" value={topRecommendation.exerciseName} helper={`${topRecommendation.suggestedWeight} kg × ${topRecommendation.suggestedReps}`} />
        </div>

        <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
          <SectionCard title="Volume by session" subtitle="Session-by-session output lets you quickly spot spikes and deload opportunities.">
            <MiniBarChart values={sessionVolumes} labels={sessions.map((session) => session.date.slice(5))} />
          </SectionCard>

          <SectionCard title="Exercise distribution" subtitle="Coverage across muscle groups in the current mock plan.">
            <div className="space-y-4">
              {Object.entries(muscleGroupCounts).map(([group, count]) => (
                <div key={group} className="rounded-2xl bg-slate-950/60 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-medium text-white">{group}</span>
                    <span className="text-sm text-slate-400">{count} exercises</span>
                  </div>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-800">
                    <div className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-300" style={{ width: `${(count / exercises.length) * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>
      </div>
    </AppShell>
  );
}
