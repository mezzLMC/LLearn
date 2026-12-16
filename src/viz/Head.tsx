import type { View } from './Car';

export function Head({ view }: { view: View }) {
  return (
    <g>
      {view === 'train' ? (
        <>
          <path d="M 0 70 L 0 34 L 34 34 L 34 14 L 56 14 L 56 34 L 70 34 L 70 0 L 130 0 L 130 70 Z" fill="var(--mantine-color-blue-filled)" />
          {[30, 100].map((cx) => (
            <circle key={cx} cx={cx} cy={74} r={12} fill="var(--epitech-muted-strong)" />
          ))}
        </>
      ) : (
        <rect x={40} y={16} width={90} height={48} rx={2} fill="var(--mantine-color-blue-filled)" />
      )}
      <text x={100} y={44} textAnchor="middle" className="subtext mono viz-on-car">head</text>
    </g>
  );
}
