import assert from 'node:assert/strict';
import { test } from 'node:test';

import { chain, listFrom, runAll, values } from './machine.ts';
import { parse } from './parse.ts';

const exec = (start: number[], code: string) => runAll(listFrom(start), parse(code).ops);

test('operations build the expected list', () => {
  const { list, failed } = exec([], 'push(2); push_front(1); list.pushBack(4); insert(2, 3); remove(0); pop();');

  assert.equal(failed, false);
  assert.deepEqual(values(list), [2, 3]);
  assert.equal(list.nodes.length, 2);
});

test('errors stop execution', () => {
  assert.equal(exec([], 'pop(); push(1)').failed, true);
  assert.equal(exec([1], 'insert(5, 2)').failed, true);
  assert.equal(exec([1], 'remove(1)').failed, true);
});

test('a bad remove loses the tail without freeing it', () => {
  const { list } = runAll(listFrom([1, 2, 3, 4]), [{ name: 'bug_remove', args: [2] }]);

  assert.deepEqual(values(list), [1, 2]);
  assert.equal(list.nodes.length, 4);
});

test('a bad insert creates a cycle', () => {
  const { list } = runAll(listFrom([1, 2, 3]), [{ name: 'bug_insert', args: [1, 9] }]);

  assert.equal(chain(list.nodes, list.head).length, 2);
  assert.equal(runAll(list, [{ name: 'push_back', args: [0] }]).failed, true);
});

test('use after free keeps the dangling car', () => {
  const { frames } = runAll(listFrom([1, 2]), [{ name: 'bug_destroy', args: [] }]);
  const end = frames.at(-1)!;

  assert.equal(end.error, true);
  assert.equal(end.head, 0);
  assert.equal(end.nodes.find((n) => n.id === 0)?.freed, true);
});

test('parser rejects what it cannot run', () => {
  assert.equal(parse('push(a)').error?.kind, 'args');
  assert.equal(parse('constructor()').error?.kind, 'unknown');
  assert.equal(parse('push(1)\nwhile (x) {}').error?.line, 2);
});
