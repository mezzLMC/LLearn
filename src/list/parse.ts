import type { Op, OpName } from './types.ts';

const ARITY: Record<string, [OpName, number]> = {
  push: ['push_back', 1],
  push_back: ['push_back', 1],
  push_front: ['push_front', 1],
  pop: ['pop_back', 0],
  pop_back: ['pop_back', 0],
  pop_front: ['pop_front', 0],
  insert: ['insert', 2],
  remove: ['remove', 1],
};

export const MAX_CALLS = 30;

export type ParseError = {
  line: number;
  kind: 'syntax' | 'unknown' | 'args' | 'tooMany';
};

export function parse(source: string): { ops: Op[]; error: ParseError | null } {
  const ops: Op[] = [];
  const lines = source.split('\n');

  for (const [i, raw] of lines.entries())
  {
    for (const statement of raw.replace(/\/\/.*$/, '').split(';').map((s) => s.trim()).filter(Boolean))
    {
      const fail = (kind: ParseError['kind']) => ({ ops: [], error: { line: i + 1, kind } });
      const call = /^(?:list(?:\.|->))?([A-Za-z_]+)\s*\(([^()]*)\)$/.exec(statement);

      if (!call)
        return fail('syntax');

      const name = call[1]!.replace(/[A-Z]/g, (c) => `_${c.toLowerCase()}`);
      const spec = Object.hasOwn(ARITY, name) ? ARITY[name] : undefined;

      if (!spec)
        return fail('unknown');

      const args = call[2]!.split(',').map((s) => s.trim()).filter((s) => s && !/^&?(list|head)$/.test(s));

      if (args.length !== spec[1] || !args.every((s) => /^-?\d{1,3}$/.test(s)))
        return fail('args');
      if (name === 'insert' || name === 'remove')
        if (args[0]!.startsWith('-'))
          return fail('args');
      ops.push({ name: spec[0], args: args.map(Number) });
      if (ops.length > MAX_CALLS)
        return fail('tooMany');
    }
  }
  return { ops, error: null };
}
