import { Alert, Button, Group, Stack } from '@mantine/core';
import { MonoLabel, SectionTitle } from '@epitech/ui';
import { useState } from 'react';

import { listFrom, snapshot } from '../list/machine';
import { usePrefs } from '../prefs';
import { Player } from '../viz/Player';
import { CodeForm } from './CodeForm';
import { check, EXERCISES, type Exercise } from './exercises';

export function ExercisesPage() {
  const { t } = usePrefs();
  const [exercise, setExercise] = useState<Exercise>(EXERCISES[0]!);
  const [result, setResult] = useState<(ReturnType<typeof check> & { run: number }) | null>(null);

  const pick = (next: Exercise) => {
    setExercise(next);
    setResult(null);
  };

  return (
    <Stack gap="lg">
      <h1 className="title">{t.exercises.title}<span className="epi-underscore">_</span></h1>
      <p className="lead">{t.exercises.lead}</p>
      <Group gap="xs">
        {EXERCISES.map((e, i) => (
          <Button key={e.id} variant={e.id === exercise.id ? 'filled' : 'default'} onClick={() => pick(e)}>
            {i + 1}
          </Button>
        ))}
      </Group>
      <Stack gap="xs">
        <SectionTitle pillar="tomorrow">{t.exercises.one} {EXERCISES.indexOf(exercise) + 1}</SectionTitle>
        <p className="lead">{t.exercises.items[exercise.id]}</p>
        <MonoLabel underscore={false}>{t.exercises.from} [{exercise.start.join(', ')}]</MonoLabel>
        <MonoLabel underscore={false} pillar="tech">{t.exercises.goal} [{exercise.goal.join(', ')}]</MonoLabel>
      </Stack>
      <CodeForm
        key={exercise.id}
        submit={t.exercises.check}
        onRun={(ops) => setResult({ ...check(exercise, ops), run: (result?.run ?? 0) + 1 })}
      />
      {result && (
        <Alert color={result.verdict === 'success' ? 'green' : 'orange'} role="status">
          <p className="p">{t.exercises[result.verdict]} {result.detail}</p>
        </Alert>
      )}
      <Player
        key={`${exercise.id}-${result?.run ?? 0}`}
        frames={result?.frames ?? [snapshot(listFrom(exercise.start))]}
      />
    </Stack>
  );
}
