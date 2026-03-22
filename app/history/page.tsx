'use client';

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { AppShell } from '@/components/app-shell';
import { PageHero } from '@/components/page-hero';
import { SectionCard } from '@/components/section-card';
import { useAppState } from '@/lib/store';
import { getDictionary } from '@/lib/translations';

export default function HistoryPage() {
  const { sessions, settings } = useAppState();
  const dictionary = getDictionary(settings.preferredLanguage);
  const searchParams = useSearchParams();
  const created = searchParams.get('created') === '1';

  return (
    <AppShell>
      <div className="space-y-6">
        <PageHero
          eyebrow={dictionary.history.eyebrow}
          title={dictionary.history.title}
          description={dictionary.history.description}
          badges={[`${sessions.length} sessions logged`, 'Local persistence']}
        />

        {created ? (
          <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-5 py-4 text-sm text-emerald-200">
            {dictionary.history.success} The latest entry below should now be visible in both History and Stats.
          </div>
        ) : null}

        <div className="space-y-4">
          {[...sessions].reverse().map((session, sessionIndex) => (
            <SectionCard key={session.id} title={`${session.focus} • ${session.date}`} subtitle={`${session.durationMinutes} min • Energy: ${session.energy}`}>
              <div className="space-y-3">
                {session.exercises.map((exercise) => (
                  <div key={`${session.id}-${exercise.exerciseId}`} className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
                    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                      <div className="flex items-start gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-400/10 text-sm font-semibold text-emerald-200">
                          {sessionIndex + 1}
                        </div>
                        <div>
                          <h3 className="font-semibold text-white">{exercise.exerciseName}</h3>
                          <p className="mt-1 text-sm text-slate-400">{exercise.muscleGroup}</p>
                          <p className="mt-2 text-sm text-slate-300">
                            {exercise.weight} kg × {exercise.reps} reps × {exercise.sets} sets • RPE {exercise.perceivedEffort}
                          </p>
                        </div>
                      </div>
                      <Link href={`/exercise/${exercise.exerciseId}`} className="text-sm font-medium text-emerald-300">
                        {dictionary.history.details} →
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </SectionCard>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
