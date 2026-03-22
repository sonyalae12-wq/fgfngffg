'use client';

import { useEffect, useState } from 'react';
import { AppShell } from '@/components/app-shell';
import { PageHero } from '@/components/page-hero';
import { SectionCard } from '@/components/section-card';
import { useAppState } from '@/lib/store';
import { getDictionary } from '@/lib/translations';
import { Language } from '@/lib/types';

export default function SettingsPage() {
  const { settings, updateSettings, session, supabaseConfigured } = useAppState();
  const [localSettings, setLocalSettings] = useState(settings);
  const [saved, setSaved] = useState(false);
  const dictionary = getDictionary(settings.preferredLanguage);

  useEffect(() => {
    setLocalSettings(settings);
  }, [settings]);

  const handleSave = () => {
    updateSettings(localSettings);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <AppShell>
      <div className="space-y-6">
        <PageHero
          eyebrow={dictionary.settings.eyebrow}
          title={dictionary.settings.title}
          description={dictionary.settings.description}
          badges={['Saved locally', 'Supabase ready', session ? session.user.email : 'Offline mode']}
        />

        <SectionCard title="Training defaults" subtitle="Adjust the progression environment and save preferences to localStorage or Supabase.">
          <div className="grid gap-4 md:grid-cols-2">
            <label className="flex flex-col gap-2 text-sm text-slate-300">
              {dictionary.settings.preferredLanguage}
              <select
                value={localSettings.preferredLanguage}
                onChange={(event) =>
                  setLocalSettings({
                    ...localSettings,
                    preferredLanguage: event.target.value as Language,
                  })
                }
              >
                <option value="ar">العربية</option>
                <option value="en">English</option>
              </select>
            </label>
            <label className="flex flex-col gap-2 text-sm text-slate-300">
              {dictionary.settings.preferredSplit}
              <select
                value={localSettings.preferredSplit}
                onChange={(event) => setLocalSettings({ ...localSettings, preferredSplit: event.target.value })}
              >
                <option>Upper / Lower</option>
                <option>Push / Pull / Legs</option>
                <option>Full Body</option>
              </select>
            </label>
            <label className="flex flex-col gap-2 text-sm text-slate-300">
              {dictionary.settings.restTimer}
              <input
                type="number"
                value={localSettings.restTimerSeconds}
                onChange={(event) => setLocalSettings({ ...localSettings, restTimerSeconds: Number(event.target.value) })}
              />
            </label>
            <label className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-slate-300 md:col-span-2">
              {dictionary.settings.autoProgression}
              <input
                type="checkbox"
                checked={localSettings.autoProgression}
                onChange={(event) => setLocalSettings({ ...localSettings, autoProgression: event.target.checked })}
                className="h-5 w-5"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm text-slate-300 md:col-span-2">
              {dictionary.settings.deloadSensitivity}
              <select
                value={localSettings.deloadSensitivity}
                onChange={(event) =>
                  setLocalSettings({
                    ...localSettings,
                    deloadSensitivity: event.target.value as 'Conservative' | 'Balanced' | 'Aggressive',
                  })
                }
              >
                <option value="Conservative">Conservative</option>
                <option value="Balanced">Balanced</option>
                <option value="Aggressive">Aggressive</option>
              </select>
            </label>
          </div>

          <div className="mt-6 flex items-center gap-4">
            <button
              type="button"
              onClick={handleSave}
              className="rounded-2xl bg-emerald-400 px-5 py-3 font-semibold text-slate-950 hover:bg-emerald-300"
            >
              {dictionary.common.save}
            </button>
            {saved ? <span className="text-sm text-emerald-300">{dictionary.settings.saved}</span> : null}
          </div>

          <div className="mt-6 rounded-2xl border border-white/10 bg-slate-950/60 p-4 text-sm text-slate-300">
            Supabase: {supabaseConfigured ? 'configured' : 'missing env vars'} • Session: {session ? 'authenticated' : 'guest'}
          </div>
        </SectionCard>
      </div>
    </AppShell>
  );
}
