import assert from 'node:assert/strict';
import { test } from 'node:test';

import { parse } from '../list/parse.ts';
import { check, EXERCISES } from './exercises.ts';

const SOLUTIONS = {
  build: 'push_front(3); push_front(2); push_front(1)',
  middle: 'insert(2, 30)',
  cleanup: 'remove(1); remove(2)',
  rotate: 'pop_front(); push(7)',
};

test('every exercise is solvable and rejects doing nothing', () => {
  for (const exercise of EXERCISES)
  {
    assert.equal(check(exercise, parse(SOLUTIONS[exercise.id]).ops).verdict, 'success', exercise.id);
    assert.equal(check(exercise, []).verdict, 'wrong', exercise.id);
  }
});
