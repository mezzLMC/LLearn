export type ListNode = {
  id: number;
  value: number;
  next: number | null;
  freed?: boolean;
};

export type List = {
  nodes: ListNode[];
  head: number | null;
  nextId: number;
};

export type OpName =
  | 'push_front'
  | 'push_back'
  | 'pop_front'
  | 'pop_back'
  | 'insert'
  | 'remove'
  | 'bug_push_front'
  | 'bug_insert'
  | 'bug_remove'
  | 'bug_destroy';

export type Op = {
  name: OpName;
  args: number[];
};

export type NoteKey =
  | 'start'
  | 'create'
  | 'link'
  | 'head'
  | 'walk'
  | 'free'
  | 'empty'
  | 'range'
  | 'cycle'
  | 'full'
  | 'cut'
  | 'selfLoop'
  | 'useAfterFree';

export type Frame = {
  nodes: ListNode[];
  head: number | null;
  pointers: Record<string, number>;
  op: OpName | null;
  line: string | null;
  note: NoteKey;
  error: boolean;
};
