import { Alert, Button, Stack, Textarea } from '@mantine/core';
import { useState } from 'react';

import { parse, type ParseError } from '../list/parse';
import type { Op } from '../list/types';
import { usePrefs } from '../prefs';

type Props = {
  initial?: string;
  submit: string;
  onRun: (ops: Op[]) => void;
};

export function CodeForm({ initial = '', submit, onRun }: Props) {
  const { t } = usePrefs();
  const [source, setSource] = useState(initial);
  const [error, setError] = useState<ParseError | null>(null);

  const run = () => {
    const result = parse(source);

    setError(result.error);
    if (!result.error)
      onRun(result.ops);
  };

  return (
    <Stack gap="sm" align="flex-start">
      <Textarea
        w="100%"
        label={t.sandbox.input}
        classNames={{ input: 'p mono' }}
        autosize
        minRows={4}
        maxRows={14}
        spellCheck={false}
        value={source}
        onChange={(e) => setSource(e.currentTarget.value)}
      />
      {error && (
        <Alert color="orange" role="alert">
          <p className="p">{t.errors.line} {error.line} : {t.errors[error.kind]}</p>
        </Alert>
      )}
      <Button onClick={run}>{submit}</Button>
    </Stack>
  );
}
