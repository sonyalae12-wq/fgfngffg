'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { PropsWithChildren } from 'react';
import { useAppState } from '@/lib/store';
import { getDictionary } from '@/lib/translations';

const navKeys = [
  { href: '/dashboard', key: 'dashboard' },
  { href: '/new-session', key: 'newSession' },
  { href: '/history', key: 'history' },
  { href: '/stats', key: 'stats' },
  { href: '/goals', key: 'goals' },
  { href: '/settings', key: 'settings' },
] as const;

export function AppShell({ children }: PropsWithChildren) {
  const pathname = usePathname();
  const { user, readiness, settings, signOut, session } = useAppState();
  const dictionary = getDictionary(settings.preferredLanguage);
  const dir = settings.preferredLanguage === 'ar' ? 'rtl' : 'ltr';

  return (
    <div dir={dir} className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.08),_transparent_30%),linear-gradient(180deg,_#020617,_#020617)]">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col gap-6 px-4 py-6 lg:flex-row lg:px-6">
        <aside className="w-full rounded-[2rem] border border-white/10 bg-slate-900/70 p-5 shadow-soft backdrop-blur lg:sticky lg:top-6 lg:h-[calc(100vh-3rem)] lg:w-80 lg:overflow-y-auto">
          <div className="mb-8 rounded-[1.5rem] border border-emerald-400/20 bg-gradient-to-br from-emerald-400/20 to-cyan-400/5 p-5">
            <p className="text-xs uppercase tracking-[0.3em] text-emerald-300">{dictionary.appName}</p>
            <h1 className="mt-3 text-2xl font-semibold text-white">Elite progressive training cockpit</h1>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              Web experience built around session flow, progression logic, recovery signals, and personal sync.
            </p>
          </div>

          <div className="mb-6 rounded-[1.5rem] border border-white/10 bg-slate-950/60 p-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm text-slate-400">{dictionary.common.athlete}</p>
                <h2 className="text-lg font-semibold text-white">{session?.user.email || user.name}</h2>
              </div>
              <div className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-200">
                {readiness.score}/100 {dictionary.common.readiness}
              </div>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <div className="rounded-2xl bg-slate-900/80 p-3 text-sm text-slate-300">
                <span className="text-slate-500">{dictionary.common.gym}</span>
                <p className="mt-1 font-medium text-white">{user.gym}</p>
              </div>
              <div className="rounded-2xl bg-slate-900/80 p-3 text-sm text-slate-300">
                <span className="text-slate-500">{dictionary.common.split}</span>
                <p className="mt-1 font-medium text-white">{settings.preferredSplit}</p>
              </div>
            </div>
          </div>

          <nav className="space-y-2">
            {navKeys.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium ${
                    active
                      ? 'bg-emerald-400 text-slate-950'
                      : 'bg-slate-800/60 text-slate-200 hover:bg-slate-800'
                  }`}
                >
                  <span>{dictionary.nav[item.key]}</span>
                  <span className="text-xs opacity-70">→</span>
                </Link>
              );
            })}
          </nav>
        </aside>

        <main className="flex-1 space-y-6">
          <header className="flex flex-col gap-4 rounded-[2rem] border border-white/10 bg-slate-900/60 px-5 py-4 backdrop-blur md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm text-slate-400">Current focus</p>
              <h2 className="text-xl font-semibold text-white">{readiness.label}</h2>
            </div>
            <div className="flex flex-wrap gap-3 text-sm">
              <div className="rounded-full border border-white/10 bg-slate-950/60 px-4 py-2 text-slate-300">
                Deload mode: <span className="font-medium text-white">{settings.deloadSensitivity}</span>
              </div>
              <div className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-emerald-200">
                Auto progression {settings.autoProgression ? 'enabled' : 'disabled'}
              </div>
              <button
                type="button"
                onClick={() => signOut()}
                className="rounded-full border border-white/10 bg-slate-950/60 px-4 py-2 text-slate-300 hover:border-emerald-400/40"
              >
                {dictionary.common.signOut}
              </button>
            </div>
          </header>
          {children}
        </main>
      </div>
    </div>
  );
}
