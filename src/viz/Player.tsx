import { useGSAP } from '@gsap/react';
import { Alert, Button, Group, Stack } from '@mantine/core';
import gsap from 'gsap';
import { useState } from 'react';

import { explain } from '../i18n/explain';
import type { Frame } from '../list/types';
import { usePrefs } from '../prefs';
import { CodePanel } from './CodePanel';
import { Scene } from './Scene';

export function Player({ frames }: { frames: Frame[] }) {
  const { t, lang, view, codeLang } = usePrefs();
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const last = frames.length - 1;
  const at = Math.min(index, last);
  const frame = frames[at]!;

  useGSAP(
    () => {
      if (!playing)
        return;
      if (at >= last)
      {
        setPlaying(false);
        return;
      }

      const call = gsap.delayedCall(1.5, () => setIndex(at + 1));

      return () => call.kill();
    },
    { dependencies: [playing, at, last], revertOnUpdate: true },
  );

  const go = (next: number) => {
    setPlaying(false);
    setIndex(next);
  };
  const toggle = () => {
    if (!playing && at >= last)
      setIndex(0);
    setPlaying(!playing);
  };
  const note = codeLang === 'ts' && frame.note === 'free' ? t.notes.collected : t.notes[frame.note];

  // errors and lost cars deserve a banner, ordinary steps are explained next to the code
  const alarming = frame.error || frame.note === 'cut' || frame.note === 'selfLoop';

  return (
    <Stack gap="sm">
      <Scene frames={frames} index={at} view={view} labels={{ lost: t.lost, freed: codeLang === 'c' ? t.freed : t.collected, scene: note }} />
      <Group gap="xs">
        <Button variant="default" onClick={() => go(0)} disabled={at === 0}>{t.restart}</Button>
        <Button variant="default" onClick={() => go(at - 1)} disabled={at === 0}>{t.previous}</Button>
        <Button onClick={toggle} disabled={last === 0}>{playing ? t.pause : t.play}</Button>
        <Button variant="default" onClick={() => go(at + 1)} disabled={at === last}>{t.next}</Button>
        <Button variant="default" onClick={() => go(last)} disabled={at === last}>{t.end}</Button>
        <p className="subtext">{t.step} {at + 1} / {last + 1}</p>
      </Group>
      {(alarming || !frame.op) && (
        <Alert color={alarming ? 'orange' : 'blue'} aria-live="polite">
          <p className="p">{note}</p>
        </Alert>
      )}
      <CodePanel frame={frame} codeLang={codeLang} explanation={alarming ? undefined : explain(lang, codeLang, frame)} />
    </Stack>
  );
}
