import { Exercise, Goal, Settings, WorkoutSession } from '@/lib/types';

export const mockUser = {
  name: 'Omar Hassan',
  gym: 'Downtown Strength Lab',
  level: 'Intermediate',
  streakDays: 12,
};

export const mockExercises: Exercise[] = [
  {
    id: 'barbell-squat',
    name: 'Barbell Squat',
    muscleGroup: 'Legs',
    lastWeight: 110,
    lastReps: 5,
    oneRepMaxEstimate: 128,
    recentTrend: 'up',
    techniqueCue: 'Keep the chest tall and drive evenly through mid-foot.',
  },
  {
    id: 'bench-press',
    name: 'Bench Press',
    muscleGroup: 'Chest',
    lastWeight: 82.5,
    lastReps: 6,
    oneRepMaxEstimate: 99,
    recentTrend: 'steady',
    techniqueCue: 'Squeeze the upper back and keep wrists stacked over elbows.',
  },
  {
    id: 'deadlift',
    name: 'Deadlift',
    muscleGroup: 'Posterior Chain',
    lastWeight: 145,
    lastReps: 4,
    oneRepMaxEstimate: 164,
    recentTrend: 'up',
    techniqueCue: 'Push the floor away and keep the bar close to the legs.',
  },
  {
    id: 'lat-pulldown',
    name: 'Lat Pulldown',
    muscleGroup: 'Back',
    lastWeight: 60,
    lastReps: 10,
    oneRepMaxEstimate: 80,
    recentTrend: 'down',
    techniqueCue: 'Lead with elbows and avoid shrugging at the bottom.',
  },
];

export const mockSessions: WorkoutSession[] = [
  {
    id: 'session-001',
    date: '2026-03-18',
    durationMinutes: 68,
    focus: 'Lower Strength',
    energy: 'High',
    notes: 'Felt strong after extra sleep. Squats moved well.',
    exercises: [
      {
        exerciseId: 'barbell-squat',
        exerciseName: 'Barbell Squat',
        muscleGroup: 'Legs',
        sets: 4,
        reps: 5,
        weight: 110,
        perceivedEffort: 8,
      },
      {
        exerciseId: 'deadlift',
        exerciseName: 'Deadlift',
        muscleGroup: 'Posterior Chain',
        sets: 3,
        reps: 4,
        weight: 145,
        perceivedEffort: 9,
      },
    ],
  },
  {
    id: 'session-002',
    date: '2026-03-20',
    durationMinutes: 55,
    focus: 'Upper Hypertrophy',
    energy: 'Medium',
    notes: 'Bench was stable, pulldowns felt heavier than usual.',
    exercises: [
      {
        exerciseId: 'bench-press',
        exerciseName: 'Bench Press',
        muscleGroup: 'Chest',
        sets: 4,
        reps: 6,
        weight: 82.5,
        perceivedEffort: 8,
      },
      {
        exerciseId: 'lat-pulldown',
        exerciseName: 'Lat Pulldown',
        muscleGroup: 'Back',
        sets: 3,
        reps: 10,
        weight: 60,
        perceivedEffort: 9,
      },
    ],
  },
];

export const mockGoals: Goal[] = [
  {
    id: 'goal-squat',
    title: 'Squat 125 kg x 5',
    target: 'Before May 2026',
    progress: 88,
  },
  {
    id: 'goal-bench',
    title: 'Bench 90 kg x 5',
    target: 'Before June 2026',
    progress: 74,
  },
  {
    id: 'goal-consistency',
    title: 'Complete 16 sessions this month',
    target: 'March 2026',
    progress: 62,
  },
];

export const mockSettings: Settings = {
  preferredSplit: 'Upper / Lower',
  restTimerSeconds: 120,
  autoProgression: true,
  deloadSensitivity: 'Balanced',
  preferredLanguage: 'en',
};
