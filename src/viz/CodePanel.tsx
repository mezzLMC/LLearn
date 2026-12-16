import { Paper, ScrollArea } from '@mantine/core';

import { LISTINGS, type CodeLang } from '../list/listings';
import type { Frame } from '../list/types';

export function CodePanel({ frame, codeLang }: { frame: Frame; codeLang: CodeLang }) {
  const lines = frame.op ? LISTINGS[codeLang][frame.op] : [];

  if (!lines.length)
    return null;

  return (
    <Paper withBorder p="sm">
      <ScrollArea>
        {lines.map(([tag, text], i) => (
          <pre key={i} className={`subtext mono viz-line${tag && tag === frame.line ? ' viz-line-active' : ''}`}>
            {text}
          </pre>
        ))}
      </ScrollArea>
    </Paper>
  );
}
