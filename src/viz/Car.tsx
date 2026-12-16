import { address, CAR, HEIGHT } from './layout';
import { Wheel } from './Wheel';

export type View = 'train' | 'boxes';

type Props = {
  id: number;
  value: number;
  next: number | null;
  note: string;
};

export function Car({ id, value, next, note }: Props) {
  return (
    <>
      <g data-part="train">
        <rect x={10} y={-6} width={CAR - 20} height={10} rx={4} fill="var(--mantine-color-dark-3)" />
        <Wheel cx={30} />
        <Wheel cx={CAR - 30} />
      </g>
      <rect data-body width={CAR} height={HEIGHT} rx={16} fill="var(--mantine-color-blue-filled)" />
      <rect data-part="lost" width={CAR} height={HEIGHT} rx={16} fill="var(--mantine-color-orange-filled)" />
      <rect data-part="freed" width={CAR} height={HEIGHT} rx={16} fill="var(--mantine-color-pink-9)" />
      <rect x={8} y={8} width={52} height={HEIGHT - 16} rx={10} fill="var(--epitech-surface)" />
      <text x={34} y={43} textAnchor="middle" className="lead viz-value">{value}</text>
      <text x={90} y={29} textAnchor="middle" className="subtext mono viz-on-car">next</text>
      <text x={90} y={51} textAnchor="middle" className="subtext mono viz-on-car">
        {next === null ? 'NULL' : address(next)}
      </text>
      <circle cx={CAR - 8} cy={HEIGHT / 2} r={4} fill="#ffffff" />
      <text x={CAR / 2} y={112} textAnchor="middle" className="subtext mono viz-address">
        {address(id)} {note}
      </text>
    </>
  );
}
