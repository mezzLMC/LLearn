import { useGSAP } from '@gsap/react';
import { Container } from '@mantine/core';
import { EpitechShell } from '@epitech/ui';
import gsap from 'gsap';
import { useEffect, useRef, useState } from 'react';

import { dictionary, type Lang } from './i18n/dictionary';
import { HashLink } from './HashLink';
import type { CodeLang } from './list/listings';
import { ExercisesPage } from './pages/ExercisesPage';
import { LearnPage } from './pages/LearnPage';
import { SandboxPage } from './pages/SandboxPage';
import { PrefsContext } from './prefs';
import { Toolbar } from './Toolbar';
import { ROUTES, useRoute } from './useRoute';
import type { View } from './viz/Car';

gsap.registerPlugin(useGSAP);

const PAGES = { learn: LearnPage, sandbox: SandboxPage, exercises: ExercisesPage };

export function App() {
  const [lang, setLang] = useState<Lang>(() => (navigator.language.startsWith('fr') ? 'fr' : 'en'));
  const [view, setView] = useState<View>('train');
  const [codeLang, setCodeLang] = useState<CodeLang>('c');
  const route = useRoute();
  const t = dictionary[lang];
  const Page = PAGES[route];
  const page = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from(page.current!.firstElementChild!.children, {
          autoAlpha: 0,
          y: 14,
          duration: 0.5,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'all',
        });
      });
    },
    { dependencies: [route], revertOnUpdate: true },
  );

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <PrefsContext value={{ lang, t, view, codeLang }}>
      <EpitechShell
        linkComponent={HashLink}
        nav={[{ label: '', items: ROUTES.map((r) => ({ label: t.nav[r], href: `#${r}`, active: r === route })) }]}
      >
        <Container size="lg">
          <Toolbar onLang={setLang} onView={setView} onCodeLang={setCodeLang} />
          <div ref={page}>
            <Page />
          </div>
        </Container>
      </EpitechShell>
    </PrefsContext>
  );
}
