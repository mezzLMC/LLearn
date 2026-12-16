import { chain } from '../list/machine.ts';
import type { Frame, ListNode } from '../list/types.ts';

export const CELL = 176;
export const CAR = 128;
export const HEIGHT = 72;
export const ROW = 150;

export type Status = 'main' | 'held' | 'lost' | 'freed';

export type Placed = ListNode & {
  x: number;
  y: number;
  status: Status;
};

export type Point = { x: number; y: number };

// column of a brand new car: above the place where the operation is about to couple it
function entry(frame: Frame, main: number[]) {
  if (frame.op?.endsWith('push_front'))
    return 1;

  const cur = main.indexOf(frame.pointers.cur ?? -1);

  return cur >= 0 ? cur + 2 : main.length + 1;
}

export function layout(frame: Frame, previous: Placed[] = []): Placed[] {
  const main = chain(frame.nodes, frame.head);
  const held = new Set(Object.values(frame.pointers).flatMap((id) => chain(frame.nodes, id)));
  const taken = new Set<string>();

  return frame.nodes.map((node) => {
    const index = main.indexOf(node.id);

    // column 0 belongs to the locomotive, so cars start at column 1
    if (index >= 0)
      return { ...node, x: (index + 1) * CELL, y: ROW, status: node.freed ? 'freed' : 'main' };

    const status: Status = node.freed ? 'freed' : held.has(node.id) ? 'held' : 'lost';
    const y = status === 'held' ? 0 : ROW * 2;
    const before = previous.find((n) => n.id === node.id);
    const target = main.indexOf(node.next ?? -1);
    // a detached car stays where it was, so the tail visibly drops off the track
    let x = status === 'held' && target >= 0 ? (target + 1) * CELL : before?.x ?? entry(frame, main) * CELL;

    while (taken.has(`${x}:${y}`))
      x += CELL;
    taken.add(`${x}:${y}`);
    return { ...node, x, y, status };
  });
}

export function layoutAll(frames: Frame[]) {
  const all: Placed[][] = [];

  for (const frame of frames)
    all.push(layout(frame, all.at(-1)));
  return all;
}

export const address = (id: number) => `0x${(0x1000 + id * 0x10).toString(16)}`;

// bezier from the next port of a car to another car, as [x1, y1, c1x, c1y, c2x, c2y, x2, y2]
export function coupling(from: Point, to: Point | null, self = false): number[] {
  const right = from.x + CAR - 8;
  const middle = from.y + HEIGHT / 2;

  if (self)
    return [right, middle, right + 60, from.y - 70, from.x - 50, from.y - 70, from.x + 6, from.y + 8];
  if (!to)
    return [right, middle, right + 14, middle, right + 24, middle, right + 36, middle];

  const drop = to.y - from.y;

  // different tracks: leave from the roof or floor so the cable never crosses the car text
  if (Math.abs(drop) > HEIGHT)
  {
    const x1 = from.x + CAR * 0.84;
    const y1 = drop > 0 ? from.y + HEIGHT : from.y;
    const x2 = to.x + CAR * 0.16;
    const y2 = drop > 0 ? to.y : to.y + HEIGHT;
    const bend = (y2 - y1) / 2;

    return [x1, y1, x1, y1 + bend, x2, y2 - bend, x2, y2];
  }

  const y2 = to.y + HEIGHT / 2;

  if (to.x < from.x)
    return [from.x + CAR / 2, from.y, from.x, from.y - 60, to.x + CAR, to.y - 60, to.x + CAR / 2, to.y];

  const reach = Math.max(20, (to.x - right) / 2);

  return [right, middle, right + reach, middle, to.x - reach, y2, to.x, y2];
}

export const path = (p: number[]) => `M ${p[0]} ${p[1]} C ${p[2]} ${p[3]} ${p[4]} ${p[5]} ${p[6]} ${p[7]}`;
