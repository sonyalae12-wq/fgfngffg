'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getDictionary } from '@/lib/translations';
import { Language } from '@/lib/types';
import { useAppState } from '@/lib/store';

export default function LoginPage() {
  const router = useRouter();
  const { signIn, signUp, authLoading, authError, session, supabaseConfigured } = useAppState();
  const [language, setLanguage] = useState<Language>('ar');
  const [mode, setMode] = useState<'sign-in' | 'sign-up'>('sign-in');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dictionary = getDictionary(language);
  const dir = language === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    if (session) {
      router.push('/dashboard');
    }
  }, [router, session]);

  const handleSubmit = async () => {
    if (mode === 'sign-in') {
      await signIn(email, password);
      return;
    }

    await signUp(email, password);
  };

  return (
    <main dir={dir} className="flex min-h-screen items-center justify-center px-4 py-8">
      <div className="grid w-full max-w-7xl overflow-hidden rounded-[2.5rem] border border-white/10 bg-slate-900/70 shadow-soft backdrop-blur lg:grid-cols-[1.15fr_0.85fr]">
        <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(52,211,153,0.35),_transparent_35%),linear-gradient(135deg,_rgba(16,185,129,0.95),_rgba(15,23,42,0.95))] p-8 lg:p-12">
          <div className="relative z-10">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm uppercase tracking-[0.4em] text-slate-950/80">{dictionary.login.eyebrow}</p>
              <div className="flex gap-2 rounded-full bg-slate-950/20 p-1">
                <button
                  type="button"
                  onClick={() => setLanguage('ar')}
                  className={`rounded-full px-4 py-2 text-sm ${language === 'ar' ? 'bg-white text-slate-950' : 'text-white'}`}
                >
                  عربي
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  className={`rounded-full px-4 py-2 text-sm ${language === 'en' ? 'bg-white text-slate-950' : 'text-white'}`}
                >
                  EN
                </button>
              </div>
            </div>

            <h1 className="mt-6 max-w-2xl text-4xl font-semibold text-white lg:text-6xl">{dictionary.login.title}</h1>
            <p className="mt-5 max-w-xl text-base leading-8 text-emerald-50/90">{dictionary.login.description}</p>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <div className="rounded-3xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm text-white">
                <p className="text-sm font-medium">Supabase Auth</p>
                <p className="mt-1 text-xs text-emerald-50/80">Email + password for your personal account</p>
              </div>
              <div className="rounded-3xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm text-white">
                <p className="text-sm font-medium">Bilingual UI</p>
                <p className="mt-1 text-xs text-emerald-50/80">Arabic and English in the same interface</p>
              </div>
            </div>
          </div>
        </section>

        <section className="p-8 lg:p-12">
          <div className="mx-auto max-w-md">
            <div className="rounded-[2rem] border border-white/10 bg-slate-950/60 p-6">
              <div className="mb-6 flex rounded-full bg-slate-900/80 p-1">
                <button
                  type="button"
                  onClick={() => setMode('sign-in')}
                  className={`flex-1 rounded-full px-4 py-2 text-sm ${mode === 'sign-in' ? 'bg-emerald-400 text-slate-950' : 'text-slate-300'}`}
                >
                  {dictionary.login.signIn}
                </button>
                <button
                  type="button"
                  onClick={() => setMode('sign-up')}
                  className={`flex-1 rounded-full px-4 py-2 text-sm ${mode === 'sign-up' ? 'bg-emerald-400 text-slate-950' : 'text-slate-300'}`}
                >
                  {dictionary.login.signUp}
                </button>
              </div>

              <div className="space-y-4">
                <label className="flex flex-col gap-2 text-sm text-slate-300">
                  {dictionary.login.email}
                  <input value={email} onChange={(event) => setEmail(event.target.value)} type="email" />
                </label>
                <label className="flex flex-col gap-2 text-sm text-slate-300">
                  {dictionary.login.password}
                  <input value={password} onChange={(event) => setPassword(event.target.value)} type="password" />
                </label>
              </div>

              <button
                type="button"
                onClick={handleSubmit}
                disabled={authLoading || !email || !password}
                className="mt-8 w-full rounded-2xl bg-emerald-400 px-5 py-3 font-semibold text-slate-950 hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {authLoading
                  ? dictionary.common.loading
                  : mode === 'sign-in'
                    ? dictionary.login.submitSignIn
                    : dictionary.login.submitSignUp}
              </button>

              <div className="mt-5 rounded-2xl border border-white/10 bg-slate-900/70 p-4 text-sm text-slate-300">
                {dictionary.login.hint}
              </div>

              {!supabaseConfigured ? (
                <div className="mt-4 rounded-2xl border border-amber-400/20 bg-amber-400/10 p-4 text-sm text-amber-100">
                  Supabase environment variables are missing.
                </div>
              ) : null}

              {authError ? (
                <div className="mt-4 rounded-2xl border border-rose-400/20 bg-rose-400/10 p-4 text-sm text-rose-100">
                  {authError}
                </div>
              ) : null}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
