declare const process: { env: Record<string, string | undefined> };

import { AuthSession, Goal, RemoteBundle, Settings, WorkoutSession } from '@/lib/types';
import { mockGoals, mockSettings, mockSessions, mockUser } from '@/lib/mock-data';

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_PUBLISHABLE_KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

const hasSupabaseConfig = Boolean(SUPABASE_URL && SUPABASE_PUBLISHABLE_KEY);

function getHeaders(accessToken?: string) {
  return {
    apikey: SUPABASE_PUBLISHABLE_KEY ?? '',
    Authorization: accessToken ? `Bearer ${accessToken}` : `Bearer ${SUPABASE_PUBLISHABLE_KEY ?? ''}`,
    'Content-Type': 'application/json',
  };
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(path, init);
  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || 'Supabase request failed');
  }
  return (await response.json()) as T;
}

export function isSupabaseConfigured() {
  return hasSupabaseConfig;
}

export async function signUpWithPassword(email: string, password: string): Promise<AuthSession | null> {
  if (!hasSupabaseConfig) throw new Error('Supabase env vars are missing.');

  const data = await request<any>(`${SUPABASE_URL}/auth/v1/signup`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify({ email, password }),
  });

  if (!data.session || !data.user) return null;

  return {
    accessToken: data.session.access_token,
    refreshToken: data.session.refresh_token,
    user: {
      id: data.user.id,
      email: data.user.email,
    },
  };
}

export async function signInWithPassword(email: string, password: string): Promise<AuthSession> {
  if (!hasSupabaseConfig) throw new Error('Supabase env vars are missing.');

  const data = await request<any>(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify({ email, password }),
  });

  return {
    accessToken: data.access_token,
    refreshToken: data.refresh_token,
    user: {
      id: data.user.id,
      email: data.user.email,
    },
  };
}

export async function signOut(accessToken: string) {
  if (!hasSupabaseConfig) return;
  await fetch(`${SUPABASE_URL}/auth/v1/logout`, {
    method: 'POST',
    headers: getHeaders(accessToken),
  });
}

export async function ensureRemoteSeed(session: AuthSession) {
  if (!hasSupabaseConfig) return;

  const userId = session.user.id;
  await fetch(`${SUPABASE_URL}/rest/v1/profiles`, {
    method: 'POST',
    headers: {
      ...getHeaders(session.accessToken),
      Prefer: 'resolution=merge-duplicates',
    },
    body: JSON.stringify([
      {
        id: userId,
        display_name: mockUser.name,
      },
    ]),
  });

  await fetch(`${SUPABASE_URL}/rest/v1/app_settings?on_conflict=user_id`, {
    method: 'POST',
    headers: {
      ...getHeaders(session.accessToken),
      Prefer: 'resolution=merge-duplicates',
    },
    body: JSON.stringify([
      {
        user_id: userId,
        preferred_split: mockSettings.preferredSplit,
        rest_timer_seconds: mockSettings.restTimerSeconds,
        auto_progression: mockSettings.autoProgression,
        deload_sensitivity: mockSettings.deloadSensitivity,
        preferred_language: mockSettings.preferredLanguage,
      },
    ]),
  });

  const goals = await request<any[]>(`${SUPABASE_URL}/rest/v1/goals?user_id=eq.${userId}&select=id`, {
    headers: getHeaders(session.accessToken),
  });

  if (!goals.length) {
    await fetch(`${SUPABASE_URL}/rest/v1/goals`, {
      method: 'POST',
      headers: getHeaders(session.accessToken),
      body: JSON.stringify(
        mockGoals.map((goal) => ({
          id: goal.id,
          user_id: userId,
          title: goal.title,
          target: goal.target,
          progress: goal.progress,
        })),
      ),
    });
  }

  const sessions = await request<any[]>(`${SUPABASE_URL}/rest/v1/workout_sessions?user_id=eq.${userId}&select=id`, {
    headers: getHeaders(session.accessToken),
  });

  if (!sessions.length) {
    await fetch(`${SUPABASE_URL}/rest/v1/workout_sessions`, {
      method: 'POST',
      headers: getHeaders(session.accessToken),
      body: JSON.stringify(
        mockSessions.map((workout) => ({
          id: workout.id,
          user_id: userId,
          date: workout.date,
          duration_minutes: workout.durationMinutes,
          focus: workout.focus,
          energy: workout.energy,
          notes: workout.notes,
          exercises: workout.exercises,
        })),
      ),
    });
  }
}

export async function fetchRemoteBundle(session: AuthSession): Promise<RemoteBundle> {
  if (!hasSupabaseConfig) {
    return {
      goals: mockGoals,
      settings: mockSettings,
      sessions: mockSessions,
      profile: { displayName: mockUser.name },
    };
  }

  const userId = session.user.id;
  const [profiles, settingsRows, goalsRows, workoutRows] = await Promise.all([
    request<any[]>(`${SUPABASE_URL}/rest/v1/profiles?id=eq.${userId}&select=*`, {
      headers: getHeaders(session.accessToken),
    }),
    request<any[]>(`${SUPABASE_URL}/rest/v1/app_settings?user_id=eq.${userId}&select=*`, {
      headers: getHeaders(session.accessToken),
    }),
    request<any[]>(`${SUPABASE_URL}/rest/v1/goals?user_id=eq.${userId}&select=*&order=title.asc`, {
      headers: getHeaders(session.accessToken),
    }),
    request<any[]>(`${SUPABASE_URL}/rest/v1/workout_sessions?user_id=eq.${userId}&select=*&order=date.asc`, {
      headers: getHeaders(session.accessToken),
    }),
  ]);

  return {
    profile: {
      displayName: profiles[0]?.display_name,
    },
    settings: settingsRows[0]
      ? {
          preferredSplit: settingsRows[0].preferred_split,
          restTimerSeconds: settingsRows[0].rest_timer_seconds,
          autoProgression: settingsRows[0].auto_progression,
          deloadSensitivity: settingsRows[0].deload_sensitivity,
          preferredLanguage: settingsRows[0].preferred_language ?? 'en',
        }
      : mockSettings,
    goals: goalsRows.length
      ? goalsRows.map((goal) => ({
          id: goal.id,
          title: goal.title,
          target: goal.target,
          progress: goal.progress,
        }))
      : mockGoals,
    sessions: workoutRows.length
      ? workoutRows.map((row) => ({
          id: row.id,
          date: row.date,
          durationMinutes: row.duration_minutes,
          focus: row.focus,
          energy: row.energy,
          notes: row.notes,
          exercises: row.exercises,
        }))
      : mockSessions,
  };
}

export async function syncSettings(session: AuthSession, settings: Settings) {
  if (!hasSupabaseConfig) return;
  await fetch(`${SUPABASE_URL}/rest/v1/app_settings?on_conflict=user_id`, {
    method: 'POST',
    headers: {
      ...getHeaders(session.accessToken),
      Prefer: 'resolution=merge-duplicates',
    },
    body: JSON.stringify([
      {
        user_id: session.user.id,
        preferred_split: settings.preferredSplit,
        rest_timer_seconds: settings.restTimerSeconds,
        auto_progression: settings.autoProgression,
        deload_sensitivity: settings.deloadSensitivity,
        preferred_language: settings.preferredLanguage,
      },
    ]),
  });
}

export async function syncGoalProgress(session: AuthSession, goalId: string, progress: number) {
  if (!hasSupabaseConfig) return;
  await fetch(`${SUPABASE_URL}/rest/v1/goals?id=eq.${goalId}`, {
    method: 'PATCH',
    headers: getHeaders(session.accessToken),
    body: JSON.stringify({ progress }),
  });
}

export async function createRemoteSession(session: AuthSession, workout: WorkoutSession) {
  if (!hasSupabaseConfig) return;
  await fetch(`${SUPABASE_URL}/rest/v1/workout_sessions`, {
    method: 'POST',
    headers: getHeaders(session.accessToken),
    body: JSON.stringify([
      {
        id: workout.id,
        user_id: session.user.id,
        date: workout.date,
        duration_minutes: workout.durationMinutes,
        focus: workout.focus,
        energy: workout.energy,
        notes: workout.notes,
        exercises: workout.exercises,
      },
    ]),
  });
}
