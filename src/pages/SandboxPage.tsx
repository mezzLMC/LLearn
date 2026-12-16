import { Stack } from '@mantine/core';
import { useState } from 'react';

import { emptyList, runAll } from '../list/machine';
import { usePrefs } from '../prefs';
import { Player } from '../viz/Player';
import { CodeForm } from './CodeForm';

const SAMPLE = 'push(3);\npush(8);\npush_front(1);\ninsert(2, 5);\nremove(1);';

export function SandboxPage() {
  const { t } = usePrefs();
  const [result, setResult] = useState({ run: 0, frames: runAll(emptyList(), []).frames });

  return (
    <Stack gap="lg">
      <h1 className="title">{t.sandbox.title}<span className="epi-underscore">_</span></h1>
      <p className="lead">{t.sandbox.lead}</p>
      <p className="subtext">{t.sandbox.help}</p>
      <CodeForm
        initial={SAMPLE}
        submit={t.sandbox.run}
        onRun={(ops) => setResult({ run: result.run + 1, frames: runAll(emptyList(), ops).frames })}
      />
      <Player key={result.run} frames={result.frames} />
    </Stack>
  );
}
