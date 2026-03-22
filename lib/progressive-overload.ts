import { Exercise, Recommendation, WorkoutSession } from '@/lib/types';

const roundWeight = (value: number) => Math.round(value * 2) / 2;

export function generateRecommendations(
  exercises: Exercise[],
  sessions: WorkoutSession[],
): Recommendation[] {
  return exercises.map((exercise) => {
    const history = sessions
      .flatMap((session) => session.exercises)
      .filter((entry) => entry.exerciseId === exercise.id)
      .slice(-3);

    const averageEffort = history.length
      ? history.reduce((sum, item) => sum + item.perceivedEffort, 0) / history.length
      : 7;

    const latest = history.at(-1);
    let suggestedReps = latest ? latest.reps : exercise.lastReps;
    let suggestedWeight = latest ? latest.weight : exercise.lastWeight;
    let overloadType: Recommendation['overloadType'] = 'reps';
    let reasoning = 'No recent data found, keep the same load and aim for crisp execution.';

    if (averageEffort <= 7.5 && exercise.recentTrend !== 'down') {
      suggestedWeight = roundWeight(suggestedWeight + (suggestedWeight >= 100 ? 5 : 2.5));
      overloadType = 'weight';
      reasoning = 'Recent sets were controlled, so the app suggests a small load increase.';
    } else if (averageEffort <= 8.5) {
      suggestedReps = suggestedReps + 1;
      overloadType = 'reps';
      reasoning = 'Effort is productive but manageable, so add a rep before adding more load.';
    } else if (exercise.recentTrend === 'down') {
      suggestedWeight = roundWeight(suggestedWeight * 0.95);
      overloadType = 'deload';
      reasoning = 'Fatigue is building up, so the app recommends a short deload to recover.';
    } else {
      overloadType = 'volume';
      reasoning = 'Performance is near the limit, keep the weight and add one extra set only if recovery stays good.';
    }

    return {
      exerciseId: exercise.id,
      exerciseName: exercise.name,
      suggestedWeight,
      suggestedReps,
      reasoning,
      overloadType,
    };
  });
}

export function estimateReadiness(sessions: WorkoutSession[]) {
  const recent = sessions.slice(-3);
  const averageEffort = recent.length
    ? recent
        .flatMap((session) => session.exercises)
        .reduce((sum, exercise) => sum + exercise.perceivedEffort, 0) /
      recent.flatMap((session) => session.exercises).length
    : 7.5;

  if (averageEffort < 8) {
    return {
      score: 86,
      label: 'Ready to push',
      description: 'Recovery markers look good enough for a progressive session today.',
    };
  }

  if (averageEffort < 8.8) {
    return {
      score: 72,
      label: 'Moderate readiness',
      description: 'Proceed, but keep 1–2 reps in reserve on the final sets.',
    };
  }

  return {
    score: 58,
    label: 'Recovery first',
    description: 'Use easier accessories or a light deload session to preserve momentum.',
  };
}
