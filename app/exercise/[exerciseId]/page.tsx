'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { AppShell } from '@/components/app-shell';
import { PageHero } from '@/components/page-hero';
import { SectionCard } from '@/components/section-card';
import { useAppState } from '@/lib/store';
import { getDictionary } from '@/lib/translations';

export default function ExerciseDetailsPage() {
  const params = useParams<{ exerciseId: string }>();
  const exerciseId = params.exerciseId;
  const { exercises, recommendations, sessions, settings } = useAppState();
  const dictionary = getDictionary(settings.preferredLanguage);
  const exercise = exercises.find((item) => item.id === exerciseId);
  const recommendation = recommendations.find((item) => item.exerciseId === exerciseId);
  const history = sessions.flatMap((session) =>
    session.exercises
      .filter((entry) => entry.exerciseId === exerciseId)
      .map((entry) => ({ ...entry, date: session.date, focus: session.focus })),
  );

  if (!exercise || !recommendation) {
    return (
      <AppShell>
        <SectionCard title="Exercise not found">
          <p className="text-sm text-slate-400">The requested mock exercise does not exist.</p>
        </SectionCard>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="space-y-6">
        <PageHero
          eyebrow={dictionary.exercise.eyebrow}
          title={exercise.name}
          description={exercise.techniqueCue}
          badges={[exercise.muscleGroup, `${exercise.oneRepMaxEstimate} kg est. 1RM`, exercise.recentTrend]}
          actions={
            <Link href="/new-session" className="rounded-2xl bg-emerald-400 px-5 py-3 font-semibold text-slate-950 hover:bg-emerald-300">
              {dictionary.exercise.useInSession}
            </Link>
          }
        />

        <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
          <SectionCard title={dictionary.exercise.profile} subtitle="Latest signals from the mock training dataset.">
            <dl className="grid gap-4 text-sm text-slate-300 sm:grid-cols-2">
              <div className="rounded-2xl bg-slate-950/60 p-4">
                <dt className="text-slate-500">Muscle group</dt>
                <dd className="mt-2 text-lg text-white">{exercise.muscleGroup}</dd>
              </div>
              <div className="rounded-2xl bg-slate-950/60 p-4">
                <dt className="text-slate-500">Last working set</dt>
                <dd className="mt-2 text-lg text-white">{exercise.lastWeight} kg × {exercise.lastReps}</dd>
              </div>
              <div className="rounded-2xl bg-slate-950/60 p-4">
                <dt className="text-slate-500">Estimated 1RM</dt>
                <dd className="mt-2 text-lg text-white">{exercise.oneRepMaxEstimate} kg</dd>
              </div>
              <div className="rounded-2xl bg-slate-950/60 p-4">
                <dt className="text-slate-500">Trend</dt>
                <dd className="mt-2 text-lg capitalize text-white">{exercise.recentTrend}</dd>
              </div>
            </dl>
          </SectionCard>

          <SectionCard title={dictionary.exercise.recommendation} subtitle="Auto-generated from local history and perceived effort.">
            <div className="rounded-3xl border border-emerald-500/30 bg-emerald-500/10 p-5">
              <p className="text-xs uppercase tracking-[0.35em] text-emerald-300">{dictionary.exercise.nextPrescription}</p>
              <h3 className="mt-3 text-3xl font-semibold text-white">
                {recommendation.suggestedWeight} kg × {recommendation.suggestedReps} reps
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">{recommendation.reasoning}</p>
            </div>

            <div className="mt-5 space-y-3">
              {history.map((entry, index) => (
                <div key={`${entry.date}-${index}`} className="rounded-2xl bg-slate-950/60 p-4 text-sm text-slate-300">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-medium text-white">{entry.date}</span>
                    <span>{entry.focus}</span>
                  </div>
                  <p className="mt-2">
                    {entry.weight} kg × {entry.reps} reps for {entry.sets} sets • RPE {entry.perceivedEffort}
                  </p>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>
      </div>
    </AppShell>
  );
}
