import { Container } from '@mantine/core';
import { EpitechShell } from '@epitech/ui';
import { useEffect, useState } from 'react';

import { dictionary, type Lang } from './i18n/dictionary';
import type { CodeLang } from './list/listings';
import { ExercisesPage } from './pages/ExercisesPage';
import { LearnPage } from './pages/LearnPage';
import { SandboxPage } from './pages/SandboxPage';
import { PrefsContext } from './prefs';
import { Toolbar } from './Toolbar';
import { ROUTES, useRoute } from './useRoute';
import type { View } from './viz/Car';

const PAGES = { learn: LearnPage, sandbox: SandboxPage, exercises: ExercisesPage };

export function App() {
  const [lang, setLang] = useState<Lang>(() => (navigator.language.startsWith('fr') ? 'fr' : 'en'));
  const [view, setView] = useState<View>('train');
  const [codeLang, setCodeLang] = useState<CodeLang>('c');
  const route = useRoute();
  const t = dictionary[lang];
  const Page = PAGES[route];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <PrefsContext value={{ lang, t, view, codeLang }}>
      <EpitechShell
        nav={[{ label: '', items: ROUTES.map((r) => ({ label: t.nav[r], href: `#${r}`, active: r === route })) }]}
      >
        <Container size="lg">
          <Toolbar onLang={setLang} onView={setView} onCodeLang={setCodeLang} />
          <Page />
        </Container>
      </EpitechShell>
    </PrefsContext>
  );
}
