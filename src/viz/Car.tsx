import { address, CAR, type Placed } from './layout';

export type View = 'train' | 'boxes';

type Props = {
  node: Placed;
  view: View;
  note: string;
};

const COLOR = {
  main: 'var(--mantine-color-blue-filled)',
  held: 'var(--mantine-color-blue-8)',
  lost: 'var(--mantine-color-orange-filled)',
  freed: 'var(--mantine-color-pink-filled)',
};

export function Car({ node, view, note }: Props) {
  const fill = COLOR[node.status];

  return (
    <g>
      <rect
        width={CAR}
        height={70}
        rx={view === 'train' ? 10 : 2}
        fill={fill}
        fillOpacity={node.status === 'freed' ? 0.35 : 1}
      />
      <rect x={6} y={6} width={50} height={58} rx={4} fill="var(--epitech-surface)" />
      <text x={31} y={43} textAnchor="middle" className="lead" fill="var(--mantine-color-text)">
        {node.value}
      </text>
      <text x={93} y={30} textAnchor="middle" className="subtext mono viz-on-car">next</text>
      <text x={93} y={50} textAnchor="middle" className="subtext mono viz-on-car">
        {node.next === null ? 'NULL' : address(node.next)}
      </text>
      {view === 'train' && [28, CAR - 28].map((cx) => (
        <circle key={cx} cx={cx} cy={76} r={10} fill="var(--epitech-muted-strong)" />
      ))}
      <text x={CAR / 2} y={102} textAnchor="middle" className="subtext mono">
        {address(node.id)} {note}
      </text>
    </g>
  );
}
