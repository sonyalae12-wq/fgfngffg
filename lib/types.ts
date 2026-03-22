export type Language = 'ar' | 'en';

export type Goal = {
  id: string;
  title: string;
  target: string;
  progress: number;
};

export type ExercisePerformance = {
  exerciseId: string;
  exerciseName: string;
  muscleGroup: string;
  sets: number;
  reps: number;
  weight: number;
  perceivedEffort: number;
};

export type WorkoutSession = {
  id: string;
  date: string;
  durationMinutes: number;
  focus: string;
  energy: 'Low' | 'Medium' | 'High';
  notes: string;
  exercises: ExercisePerformance[];
};

export type Exercise = {
  id: string;
  name: string;
  muscleGroup: string;
  lastWeight: number;
  lastReps: number;
  oneRepMaxEstimate: number;
  recentTrend: 'up' | 'steady' | 'down';
  techniqueCue: string;
};

export type Recommendation = {
  exerciseId: string;
  exerciseName: string;
  suggestedWeight: number;
  suggestedReps: number;
  reasoning: string;
  overloadType: 'weight' | 'reps' | 'volume' | 'deload';
};

export type Settings = {
  preferredSplit: string;
  restTimerSeconds: number;
  autoProgression: boolean;
  deloadSensitivity: 'Conservative' | 'Balanced' | 'Aggressive';
  preferredLanguage: Language;
};

export type AuthSession = {
  accessToken: string;
  refreshToken: string;
  user: {
    id: string;
    email: string;
  };
};

export type RemoteBundle = {
  goals: Goal[];
  settings: Settings;
  sessions: WorkoutSession[];
  profile?: {
    displayName?: string;
  };
};
