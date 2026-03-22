'use client';

import { createContext, PropsWithChildren, useContext, useEffect, useMemo, useState } from 'react';
import { mockExercises, mockGoals, mockSessions, mockSettings, mockUser } from '@/lib/mock-data';
import { estimateReadiness, generateRecommendations } from '@/lib/progressive-overload';
import {
  createRemoteSession,
  ensureRemoteSeed,
  fetchRemoteBundle,
  isSupabaseConfigured,
  signInWithPassword,
  signOut as remoteSignOut,
  signUpWithPassword,
  syncGoalProgress,
  syncSettings,
} from '@/lib/supabase-rest';
import { AuthSession, Goal, Settings, WorkoutSession } from '@/lib/types';

const STORAGE_KEY = 'progressive-overload-app-state';
const AUTH_KEY = 'strength-os-auth-session';

type StoredState = {
  sessions: WorkoutSession[];
  goals: Goal[];
  settings: Settings;
};

type AppState = StoredState & {
  user: typeof mockUser;
  exercises: typeof mockExercises;
  recommendations: ReturnType<typeof generateRecommendations>;
  readiness: ReturnType<typeof estimateReadiness>;
  session: AuthSession | null;
  authLoading: boolean;
  authError: string | null;
  supabaseConfigured: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  addSession: (session: Omit<WorkoutSession, 'id'>) => void;
  updateGoalProgress: (goalId: string, progress: number) => void;
  updateSettings: (settings: Settings) => void;
};

const AppStateContext = createContext<AppState | null>(null);

export function AppStateProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState(mockUser);
  const [sessions, setSessions] = useState(mockSessions);
  const [goals, setGoals] = useState(mockGoals);
  const [settings, setSettings] = useState(mockSettings);
  const [session, setSession] = useState<AuthSession | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);
  const supabaseConfigured = isSupabaseConfigured();

  useEffect(() => {
    const rawState = window.localStorage.getItem(STORAGE_KEY);
    if (rawState) {
      try {
        const parsed = JSON.parse(rawState) as Partial<StoredState>;
        if (parsed.sessions) setSessions(parsed.sessions);
        if (parsed.goals) setGoals(parsed.goals);
        if (parsed.settings) setSettings(parsed.settings);
      } catch {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    }

    const rawSession = window.localStorage.getItem(AUTH_KEY);
    if (!rawSession) {
      setAuthLoading(false);
      return;
    }

    try {
      const parsedSession = JSON.parse(rawSession) as AuthSession;
      setSession(parsedSession);
    } catch {
      window.localStorage.removeItem(AUTH_KEY);
      setAuthLoading(false);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        sessions,
        goals,
        settings,
      }),
    );
  }, [goals, sessions, settings]);

  useEffect(() => {
    if (!session) {
      setAuthLoading(false);
      return;
    }

    let cancelled = false;

    const hydrate = async () => {
      setAuthLoading(true);
      setAuthError(null);
      try {
        await ensureRemoteSeed(session);
        const bundle = await fetchRemoteBundle(session);
        if (cancelled) return;
        setSessions(bundle.sessions);
        setGoals(bundle.goals);
        setSettings(bundle.settings);
        setUser((current) => ({
          ...current,
          name: bundle.profile?.displayName || session.user.email || current.name,
        }));
      } catch (error) {
        if (!cancelled) {
          setAuthError(error instanceof Error ? error.message : 'Unable to load cloud data.');
        }
      } finally {
        if (!cancelled) {
          setAuthLoading(false);
        }
      }
    };

    hydrate();
    return () => {
      cancelled = true;
    };
  }, [session]);

  const recommendations = useMemo(() => generateRecommendations(mockExercises, sessions), [sessions]);
  const readiness = useMemo(() => estimateReadiness(sessions), [sessions]);

  const persistAuthSession = (nextSession: AuthSession | null) => {
    setSession(nextSession);
    if (nextSession) {
      window.localStorage.setItem(AUTH_KEY, JSON.stringify(nextSession));
    } else {
      window.localStorage.removeItem(AUTH_KEY);
    }
  };

  const value = useMemo<AppState>(
    () => ({
      user,
      exercises: mockExercises,
      sessions,
      goals,
      settings,
      recommendations,
      readiness,
      session,
      authLoading,
      authError,
      supabaseConfigured,
      signIn: async (email, password) => {
        setAuthLoading(true);
        setAuthError(null);
        try {
          const nextSession = await signInWithPassword(email, password);
          persistAuthSession(nextSession);
        } catch (error) {
          setAuthError(error instanceof Error ? error.message : 'Sign in failed.');
          setAuthLoading(false);
        }
      },
      signUp: async (email, password) => {
        setAuthLoading(true);
        setAuthError(null);
        try {
          const nextSession = await signUpWithPassword(email, password);
          if (!nextSession) {
            setAuthError('Account created. If email confirmation is enabled, confirm your email first.');
            setAuthLoading(false);
            return;
          }
          persistAuthSession(nextSession);
        } catch (error) {
          setAuthError(error instanceof Error ? error.message : 'Sign up failed.');
          setAuthLoading(false);
        }
      },
      signOut: async () => {
        if (session) {
          try {
            await remoteSignOut(session.accessToken);
          } catch {
            // best effort
          }
        }
        persistAuthSession(null);
        setUser(mockUser);
        setSessions(mockSessions);
        setGoals(mockGoals);
        setSettings(mockSettings);
        setAuthLoading(false);
      },
      addSession: (newSession) => {
        const workout: WorkoutSession = {
          ...newSession,
          id: `session-${crypto.randomUUID()}`,
        };
        setSessions((current) => [...current, workout]);
        if (session) {
          createRemoteSession(session, workout).catch((error) => {
            setAuthError(error instanceof Error ? error.message : 'Unable to sync session.');
          });
        }
      },
      updateGoalProgress: (goalId, progress) => {
        setGoals((current) => current.map((goal) => (goal.id === goalId ? { ...goal, progress } : goal)));
        if (session) {
          syncGoalProgress(session, goalId, progress).catch((error) => {
            setAuthError(error instanceof Error ? error.message : 'Unable to sync goal.');
          });
        }
      },
      updateSettings: (nextSettings) => {
        setSettings(nextSettings);
        if (session) {
          syncSettings(session, nextSettings).catch((error) => {
            setAuthError(error instanceof Error ? error.message : 'Unable to sync settings.');
          });
        }
      },
    }),
    [authError, authLoading, goals, readiness, recommendations, session, sessions, settings, supabaseConfigured, user],
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const context = useContext(AppStateContext);
  if (!context) {
    throw new Error('useAppState must be used within AppStateProvider');
  }

  return context;
}
