'use client';

import { AppShell } from '@/components/app-shell';
import { PageHero } from '@/components/page-hero';
import { SessionFlow } from '@/components/session-flow';
import { useAppState } from '@/lib/store';
import { getDictionary } from '@/lib/translations';

export default function NewSessionPage() {
  const { settings } = useAppState();
  const dictionary = getDictionary(settings.preferredLanguage);

  return (
    <AppShell>
      <div className="space-y-6">
        <PageHero
          eyebrow={dictionary.newSession.eyebrow}
          title={dictionary.newSession.title}
          description={dictionary.newSession.description}
          badges={['Auto recommendations', 'Cloud-ready', 'History sync']}
        />
        <SessionFlow />
      </div>
    </AppShell>
  );
}
