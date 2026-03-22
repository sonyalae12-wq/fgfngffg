'use client';

import { AppShell } from '@/components/app-shell';
import { PageHero } from '@/components/page-hero';
import { SectionCard } from '@/components/section-card';
import { useAppState } from '@/lib/store';
import { getDictionary } from '@/lib/translations';

export default function GoalsPage() {
  const { goals, updateGoalProgress, settings } = useAppState();
  const dictionary = getDictionary(settings.preferredLanguage);

  return (
    <AppShell>
      <div className="space-y-6">
        <PageHero
          eyebrow={dictionary.goals.eyebrow}
          title={dictionary.goals.title}
          description={dictionary.goals.description}
          badges={['Progress sliders', 'Persistent state', 'Strength milestones']}
        />

        <div className="grid gap-4 xl:grid-cols-2">
          {goals.map((goal) => (
            <SectionCard key={goal.id} title={goal.title} subtitle={goal.target}>
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-sm text-slate-300">{dictionary.goals.currentProgress}</p>
                  <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-sm font-medium text-emerald-200">
                    {goal.progress}%
                  </span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-slate-800">
                  <div className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-300" style={{ width: `${goal.progress}%` }} />
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={goal.progress}
                  onChange={(event) => updateGoalProgress(goal.id, Number(event.target.value))}
                  className="w-full"
                />
              </div>
            </SectionCard>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
