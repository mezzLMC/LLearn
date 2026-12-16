import { chain } from '../list/machine.ts';
import type { Frame, ListNode } from '../list/types.ts';

export const CELL = 180;
export const CAR = 130;
export const ROW = 130;

export type Status = 'main' | 'held' | 'lost' | 'freed';

export type Placed = ListNode & {
  x: number;
  y: number;
  status: Status;
};

export function layout(frame: Frame): Placed[] {
  const main = chain(frame.nodes, frame.head);
  const held = new Set(Object.values(frame.pointers).flatMap((id) => chain(frame.nodes, id)));
  let spare = main.length;

  return frame.nodes.map((node) => {
    const index = main.indexOf(node.id);
    const status: Status = node.freed ? 'freed' : index >= 0 ? 'main' : held.has(node.id) ? 'held' : 'lost';

    // column 0 belongs to the locomotive, so nodes start at column 1
    if (index >= 0)
      return { ...node, x: (index + 1) * CELL, y: ROW, status };

    const target = main.indexOf(node.next ?? -1);
    const column = status !== 'lost' && target >= 0 ? target + 1 : ++spare;

    // held nodes wait above the track, lost and freed ones drop below it
    return { ...node, x: column * CELL, y: status === 'held' ? 0 : ROW * 2, status };
  });
}

export const address = (id: number) => `0x${(0x1000 + id * 0x10).toString(16)}`;

// coupling from the right side of one car to the left side of another, or a loop when it points to itself
export function coupling(from: { x: number; y: number }, to: { x: number; y: number } | null, self = false) {
  const x1 = from.x + CAR;
  const y1 = from.y + 40;
  const x2 = to ? to.x : x1 + 30;
  const y2 = to ? to.y + 40 : y1;
  const bend = self ? -90 : 0;
  const reach = self ? 60 : 30;

  return `M ${x1} ${y1} C ${x1 + reach} ${y1 + bend} ${x2 - reach} ${y2 + bend} ${x2} ${y2}`;
}
