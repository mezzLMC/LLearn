import assert from 'node:assert/strict';
import { test } from 'node:test';

import { listFrom, run, snapshot } from '../list/machine.ts';
import { layout, layoutAll } from './layout.ts';

test('lost and freed cars leave the track, linked cars stay on it', () => {
  const lost = layout(run(listFrom([1, 2, 3]), { name: 'bug_remove', args: [1] }).frames.at(-1)!);

  assert.deepEqual(lost.map((n) => n.status), ['main', 'lost', 'lost']);

  const start = listFrom([1, 2]);
  const freed = layoutAll([snapshot(start), ...run(start, { name: 'pop_front', args: [] }).frames]).at(-1)!;

  assert.deepEqual(freed.map((n) => n.status), ['freed', 'main']);
  assert.equal(freed[0]!.x, freed[1]!.x);
});
