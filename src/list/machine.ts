import type { Frame, List, ListNode, NoteKey, Op } from './types.ts';

export const MAX_NODES = 12;

export const emptyList = (): List => ({ nodes: [], head: null, nextId: 0 });

export const listFrom = (values: number[]): List => ({
  nodes: values.map((value, id) => ({ id, value, next: id + 1 < values.length ? id + 1 : null })),
  head: values.length ? 0 : null,
  nextId: values.length,
});

// ids reachable by following next from a starting node, stopping on a cycle
export function chain(nodes: ListNode[], from: number | null): number[] {
  const seen = new Set<number>();

  for (let id = from; id !== null && !seen.has(id); )
  {
    seen.add(id);
    id = nodes.find((n) => n.id === id)?.next ?? null;
  }
  return [...seen];
}

export const values = (list: List) =>
  chain(list.nodes, list.head).map((id) => list.nodes.find((n) => n.id === id)!.value);

export const snapshot = (list: List): Frame => ({
  nodes: list.nodes.map((n) => ({ ...n })),
  head: list.head,
  pointers: {},
  op: null,
  line: null,
  note: 'start',
  error: false,
});

class Halt extends Error {}

export function run(input: List, op: Op): { list: List; frames: Frame[] } {
  const list: List = { ...input, nodes: input.nodes.map((n) => ({ ...n })) };
  const frames: Frame[] = [];
  const pointers: Record<string, number> = {};
  const [a = 0, b = 0] = op.args;

  const snap = (line: string, note: NoteKey, error = false) => {
    frames.push({ ...snapshot(list), pointers: { ...pointers }, op: op.name, line, note, error });
    list.nodes = list.nodes.filter((n) => !n.freed);
  };
  const fail = (line: string, note: NoteKey): never => {
    snap(line, note, true);
    throw new Halt();
  };
  const at = (id: number) => list.nodes.find((n) => n.id === id)!;

  const create = (value: number) => {
    if (list.nodes.length >= MAX_NODES)
      fail('create', 'full');

    const node: ListNode = { id: list.nextId++, value, next: null };

    list.nodes.push(node);
    pointers.node = node.id;
    snap('create', 'create');
    return node;
  };
  const free = (id: number) => {
    at(id).freed = true;
    snap('free', 'free');
    for (const [name, target] of Object.entries(pointers))
      if (target === id)
        delete pointers[name];
  };
  const walk = (stop: (node: ListNode, index: number) => boolean) => {
    const seen = new Set<number>();
    let cur = at(list.head!);

    pointers.cur = cur.id;
    snap('start', 'walk');
    for (let i = 0; !stop(cur, i); i++)
    {
      seen.add(cur.id);
      if (cur.next === null)
        fail('walk', 'range');
      if (seen.has(cur.next!))
        fail('walk', 'cycle');
      cur = at(cur.next!);
      pointers.cur = cur.id;
      snap('walk', 'walk');
    }
    return cur;
  };

  const pushFront = (value: number) => {
    const node = create(value);

    node.next = list.head;
    snap('link', 'link');
    list.head = node.id;
    snap('head', 'head');
  };
  const popFront = () => {
    if (list.head === null)
      fail('guard', 'empty');

    const id = list.head!;

    pointers.tmp = id;
    snap('tmp', 'walk');
    list.head = at(id).next;
    snap('head', 'head');
    free(id);
  };

  const ops: Record<Op['name'], () => void> = {
    push_front: () => pushFront(a),
    push_back: () => {
      const node = create(a);

      if (list.head === null)
      {
        list.head = node.id;
        snap('head', 'head');
        return;
      }

      const last = walk((n) => n.next === null);

      last.next = node.id;
      snap('link', 'link');
    },
    pop_front: popFront,
    pop_back: () => {
      if (list.head === null)
        fail('guard', 'empty');
      if (at(list.head!).next === null)
        return popFront();

      const prev = walk((n) => n.next !== null && at(n.next).next === null);
      const last = prev.next!;

      prev.next = null;
      pointers.tmp = last;
      snap('link', 'link');
      free(last);
    },
    insert: () => {
      if (a === 0)
        return pushFront(b);
      if (list.head === null)
        fail('guard', 'range');

      const prev = walk((_, i) => i === a - 1);
      const node = create(b);

      node.next = prev.next;
      snap('link', 'link');
      prev.next = node.id;
      snap('relink', 'link');
    },
    remove: () => {
      if (a === 0)
        return popFront();
      if (list.head === null)
        fail('guard', 'range');

      const prev = walk((_, i) => i === a - 1);

      if (prev.next === null)
        fail('guard', 'range');

      const target = prev.next!;

      pointers.tmp = target;
      snap('tmp', 'walk');
      prev.next = at(target).next;
      snap('relink', 'link');
      free(target);
    },
    bug_push_front: () => {
      const node = create(a);

      list.head = node.id;
      snap('head', 'head');
      node.next = list.head;
      delete pointers.node;
      snap('link', 'selfLoop');
    },
    bug_insert: () => {
      const prev = walk((_, i) => i === a - 1);
      const node = create(b);

      prev.next = node.id;
      snap('relink', 'link');
      node.next = prev.next;
      delete pointers.cur;
      snap('link', 'selfLoop');
    },
    bug_remove: () => {
      const prev = walk((_, i) => i === a - 1);

      prev.next = null;
      delete pointers.cur;
      snap('relink', 'cut');
    },
    bug_destroy: () => {
      const cur = at(list.head!);

      pointers.cur = cur.id;
      snap('start', 'walk');
      cur.freed = true;
      snap('free', 'free');
      // head and cur now dangle, so the freed car stays on screen
      list.nodes.unshift(cur);
      fail('walk', 'useAfterFree');
    },
  };

  try
  {
    ops[op.name]();
  }
  catch (error)
  {
    if (!(error instanceof Halt))
      throw error;
  }
  return { list, frames };
}

export function runAll(initial: List, ops: Op[]) {
  let list = initial;
  const frames = [snapshot(initial)];

  for (const op of ops)
  {
    const result = run(list, op);

    list = result.list;
    frames.push(...result.frames);
    if (result.frames.at(-1)?.error)
      return { list, frames, failed: true };
  }
  return { list, frames, failed: false };
}
