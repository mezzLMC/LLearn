import { listFrom, runAll, values } from '../list/machine.ts';
import type { Op, OpName } from '../list/types.ts';

export type Exercise = {
  id: 'build' | 'middle' | 'cleanup' | 'rotate';
  start: number[];
  goal: number[];
  allowed?: OpName[];
  maxCalls: number;
};

export const EXERCISES: Exercise[] = [
  { id: 'build', start: [], goal: [1, 2, 3], allowed: ['push_front'], maxCalls: 3 },
  { id: 'middle', start: [10, 20, 40], goal: [10, 20, 30, 40], maxCalls: 1 },
  { id: 'cleanup', start: [1, 99, 2, 99, 3], goal: [1, 2, 3], maxCalls: 2 },
  { id: 'rotate', start: [7, 4, 5, 6], goal: [4, 5, 6, 7], maxCalls: 2 },
];

export function check(exercise: Exercise, ops: Op[]) {
  const forbidden = ops.find((op) => exercise.allowed && !exercise.allowed.includes(op.name));

  if (forbidden)
    return { verdict: 'forbidden' as const, detail: forbidden.name, frames: null };
  if (ops.length > exercise.maxCalls)
    return { verdict: 'tooLong' as const, detail: `${exercise.maxCalls}`, frames: null };

  const { list, frames, failed } = runAll(listFrom(exercise.start), ops);
  const result = values(list).join(', ');
  const verdict = failed ? 'crashed' as const : result === exercise.goal.join(', ') ? 'success' as const : 'wrong' as const;

  return { verdict, detail: verdict === 'wrong' ? `[${result}]` : '', frames };
}
