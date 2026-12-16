import { Wheel } from './Wheel';

export function Head() {
  return (
    <>
      <g data-part="train">
        {[0, 1, 2].map((i) => (
          <circle key={i} data-smoke cx={32} cy={-8} r={7} fill="var(--epitech-muted)" opacity={0} />
        ))}
        <rect x={22} y={0} width={20} height={26} rx={3} fill="var(--mantine-color-blue-8)" />
        <rect x={18} y={-4} width={28} height={8} rx={3} fill="var(--mantine-color-blue-9)" />
        <path d="M 4 72 L 14 46 L 14 72 Z" fill="var(--mantine-color-green-bright-filled)" />
        <rect x={14} y={22} width={76} height={50} rx={18} fill="var(--mantine-color-blue-filled)" />
        <rect x={70} y={4} width={54} height={68} rx={8} fill="var(--mantine-color-blue-filled)" />
        <rect x={64} y={-2} width={66} height={10} rx={4} fill="var(--mantine-color-blue-9)" />
        <rect x={82} y={16} width={30} height={20} rx={4} fill="var(--mantine-color-blue-1)" />
        <Wheel cx={34} />
        <Wheel cx={66} />
        <Wheel cx={104} />
      </g>
      <rect data-part="boxes" x={36} y={14} width={94} height={46} rx={12} fill="var(--mantine-color-blue-filled)" />
      <text x={90} y={52} textAnchor="middle" className="subtext mono viz-on-car">head</text>
    </>
  );
}
