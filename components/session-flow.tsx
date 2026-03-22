'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { SectionCard } from '@/components/section-card';
import { useAppState } from '@/lib/store';
import { getDictionary } from '@/lib/translations';

export function SessionFlow() {
  const router = useRouter();
  const { exercises, recommendations, addSession, settings } = useAppState();
  const [focus, setFocus] = useState('Full Body Progression');
  const [energy, setEnergy] = useState<'Low' | 'Medium' | 'High'>('High');
  const [notes, setNotes] = useState('');
  const [selectedIds, setSelectedIds] = useState<string[]>(recommendations.slice(0, 3).map((item) => item.exerciseId));
  const dictionary = getDictionary(settings.preferredLanguage);

  const selectedRecommendations = useMemo(
    () => recommendations.filter((item) => selectedIds.includes(item.exerciseId)),
    [recommendations, selectedIds],
  );

  const totalPlannedVolume = selectedRecommendations.reduce(
    (sum, item) => sum + item.suggestedWeight * item.suggestedReps * (item.overloadType === 'volume' ? 5 : 4),
    0,
  );

  const toggleExercise = (exerciseId: string) => {
    setSelectedIds((current) =>
      current.includes(exerciseId) ? current.filter((id) => id !== exerciseId) : [...current, exerciseId],
    );
  };

  const handleSubmit = () => {
    const loggedExercises = selectedRecommendations.map((item) => ({
      exerciseId: item.exerciseId,
      exerciseName: item.exerciseName,
      muscleGroup: exercises.find((exercise) => exercise.id === item.exerciseId)?.muscleGroup ?? 'General',
      sets: item.overloadType === 'volume' ? 5 : 4,
      reps: item.suggestedReps,
      weight: item.suggestedWeight,
      perceivedEffort: energy === 'High' ? 8 : energy === 'Medium' ? 8.5 : 9,
    }));

    addSession({
      date: new Date().toISOString().slice(0, 10),
      durationMinutes: 62,
      focus,
      energy,
      notes: notes || 'Logged from the premium personal workout flow.',
      exercises: loggedExercises,
    });

    router.push('/history?created=1');
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
      <SectionCard
        title={dictionary.newSession.recommendations}
        subtitle="The app derives the next step from recent weight, reps, trend, and perceived effort. Select the lifts you want included today."
      >
        <div className="grid gap-4 md:grid-cols-2">
          {recommendations.map((recommendation) => (
            <button
              key={recommendation.exerciseId}
              type="button"
              onClick={() => toggleExercise(recommendation.exerciseId)}
              className={`rounded-[1.5rem] border p-5 text-left ${
                selectedIds.includes(recommendation.exerciseId)
                  ? 'border-emerald-400/50 bg-emerald-500/10'
                  : 'border-white/10 bg-slate-950/60'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-semibold text-white">{recommendation.exerciseName}</h3>
                <span className="rounded-full bg-slate-800 px-3 py-1 text-xs uppercase tracking-wide text-slate-300">
                  {recommendation.overloadType}
                </span>
              </div>
              <p className="mt-3 text-lg font-medium text-emerald-300">
                {recommendation.suggestedWeight} kg × {recommendation.suggestedReps} reps
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-400">{recommendation.reasoning}</p>
            </button>
          ))}
        </div>
      </SectionCard>

      <SectionCard title={dictionary.newSession.setup} subtitle="Configure the context, preview the plan, and write the session into local history or Supabase.">
        <div className="space-y-4">
          <label className="flex flex-col gap-2 text-sm text-slate-300">
            {dictionary.common.focus}
            <input value={focus} onChange={(event) => setFocus(event.target.value)} />
          </label>
          <label className="flex flex-col gap-2 text-sm text-slate-300">
            {dictionary.common.energy}
            <select value={energy} onChange={(event) => setEnergy(event.target.value as 'Low' | 'Medium' | 'High')}>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </label>
          <label className="flex flex-col gap-2 text-sm text-slate-300">
            {dictionary.common.notes}
            <textarea value={notes} onChange={(event) => setNotes(event.target.value)} rows={4} />
          </label>
        </div>

        <div className="mt-6 rounded-[1.5rem] border border-white/10 bg-slate-950/70 p-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm text-slate-400">{dictionary.common.selectedExercises}</p>
              <p className="text-lg font-semibold text-white">{selectedRecommendations.length} exercises</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-slate-400">{dictionary.common.plannedVolume}</p>
              <p className="text-lg font-semibold text-emerald-300">{Math.round(totalPlannedVolume).toLocaleString()} kg</p>
            </div>
          </div>
          <ul className="mt-4 space-y-2 text-sm text-slate-200">
            {selectedRecommendations.map((item) => (
              <li key={item.exerciseId} className="rounded-2xl bg-slate-900/80 px-4 py-3">
                {item.exerciseName}: {item.suggestedWeight} kg × {item.suggestedReps} reps
              </li>
            ))}
          </ul>
        </div>

        <button
          type="button"
          onClick={handleSubmit}
          className="mt-6 w-full rounded-2xl bg-emerald-400 px-5 py-3 font-semibold text-slate-950 hover:bg-emerald-300"
        >
          {dictionary.newSession.save}
        </button>
      </SectionCard>
    </div>
  );
}
