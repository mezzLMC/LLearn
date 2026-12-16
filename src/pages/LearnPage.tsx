import { Button, Group, Stack } from '@mantine/core';
import { SectionTitle, type Pillar } from '@epitech/ui';
import { useMemo, useRef, useState } from 'react';

import { listFrom, runAll } from '../list/machine';
import type { Op } from '../list/types';
import { usePrefs } from '../prefs';
import { Player } from '../viz/Player';

const BASICS = [
  { name: 'push_front', args: [7] },
  { name: 'push_back', args: [7] },
  { name: 'insert', args: [2, 7] },
  { name: 'remove', args: [2] },
] satisfies Op[];

const PITFALLS = [
  { name: 'bug_remove', args: [2] },
  { name: 'bug_insert', args: [2, 7] },
  { name: 'bug_push_front', args: [7] },
  { name: 'bug_destroy', args: [] },
] satisfies Op[];

const START = [3, 8, 5, 1];

export function LearnPage() {
  const { t, codeLang } = usePrefs();
  const [demo, setDemo] = useState<(typeof BASICS | typeof PITFALLS)[number]>(BASICS[0]!);
  // use-after-free cannot happen with a garbage collector
  const pitfalls = PITFALLS.filter((p) => codeLang === 'c' || p.name !== 'bug_destroy');
  const active = codeLang === 'ts' && demo.name === 'bug_destroy' ? BASICS[0]! : demo;
  const stage = useRef<HTMLDivElement>(null);
  const frames = useMemo(() => runAll(listFrom(START), [active]).frames, [active]);

  const group = (title: string, pillar: Pillar, demos: typeof BASICS | typeof PITFALLS) => (
    <Stack gap={0}>
      <SectionTitle pillar={pillar}>{title}</SectionTitle>
      <Group gap="xs">
        {demos.map((d) => (
          <Button
            key={d.name}
            variant={d.name === active.name ? 'filled' : 'default'}
            aria-pressed={d.name === active.name}
            onClick={() => {
              setDemo(d);
              // bring the train and its code into view together
              stage.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
          >
            {t.learn.demos[d.name]}
          </Button>
        ))}
      </Group>
    </Stack>
  );

  return (
    <Stack gap="lg">
      <h1 className="title">{t.learn.title}<span className="epi-underscore">_</span></h1>
      <p className="lead">{t.learn.lead}</p>
      <p className="p">{t.learn.body}</p>
      {group(t.learn.basics, 'tech', BASICS)}
      {group(t.learn.pitfalls, 'together', pitfalls)}
      <p className="subtext">{t.learn.pick}</p>
      <div ref={stage} className="viz-stage">
        <Player key={active.name} frames={frames} />
      </div>
    </Stack>
  );
}
