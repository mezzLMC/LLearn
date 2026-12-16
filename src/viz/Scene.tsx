import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useRef } from 'react';

import type { Frame } from '../list/types';
import { Car, type View } from './Car';
import { Head } from './Head';
import { CAR, CELL, coupling, layout, ROW } from './layout';

const TOP = 30;

type Props = {
  frame: Frame;
  view: View;
  labels: { lost: string; freed: string; scene: string };
};

export function Scene({ frame, view, labels }: Props) {
  const svg = useRef<SVGSVGElement>(null);
  const nodes = layout(frame);
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const loco = { x: 0, y: ROW };
  // headroom so pointer labels and self loops above the top row are not clipped
  const links = [
    { key: 'head', d: coupling(loco, byId.get(frame.head ?? -1) ?? null), lost: false, freed: false },
    ...nodes.map((n) => ({
      key: `${n.id}`,
      d: coupling(n, byId.get(n.next ?? -1) ?? null, n.next === n.id),
      lost: n.status === 'lost',
      freed: n.status === 'freed',
    })),
  ];
  const width = Math.max(4, ...nodes.map((n) => n.x / CELL + 1)) * CELL;

  useGSAP(
    () => {
      const duration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 0.5;

      gsap.utils.toArray<SVGElement>('[data-x]').forEach((el) => {
        const vars = { x: Number(el.dataset.x), y: Number(el.dataset.y) };

        if (!el.dataset.placed)
          gsap.set(el, { x: vars.x, y: vars.y - 40, opacity: 0 });
        el.dataset.placed = 'true';
        gsap.to(el, {
          ...vars,
          opacity: 1,
          duration,
          overwrite: 'auto',
        });
      });
      gsap.utils.toArray<SVGElement>('[data-d]').forEach((el) => {
        if (!el.getAttribute('d'))
          gsap.set(el, { attr: { d: el.dataset.d! } });
        gsap.to(el, {
          attr: { d: el.dataset.d! },
          duration,
          overwrite: 'auto',
        });
      });
    },
    { dependencies: [frame, view], scope: svg },
  );

  return (
    <div style={{ overflowX: 'auto' }}>
      <svg ref={svg} width={width} height={ROW * 3 + TOP} viewBox={`0 ${-TOP} ${width} ${ROW * 3 + TOP}`} role="img" aria-label={labels.scene}>
        <defs>
          <marker id="tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--epitech-muted-strong)" />
          </marker>
        </defs>
        {view === 'train' && (
          <rect x={0} y={ROW + 86} width={width} height={3} fill="var(--epitech-muted)" />
        )}
        {nodes.map((n) => (
          <g key={n.id} data-x={n.x} data-y={n.y}>
            <Car node={n} view={view} note={n.status === 'lost' ? labels.lost : n.status === 'freed' ? labels.freed : ''} />
          </g>
        ))}
        <g data-x={loco.x} data-y={loco.y}>
          <Head view={view} />
        </g>
        {links.map((link) => (
          <path
            key={link.key}
            data-d={link.d}
            fill="none"
            stroke={link.lost ? 'var(--mantine-color-orange-filled)' : 'var(--epitech-muted-strong)'}
            strokeWidth={3}
            strokeDasharray={link.freed ? '6 6' : undefined}
            markerEnd="url(#tip)"
          />
        ))}
        {frame.head === null && (
          <text x={CAR + 36} y={ROW + 45} className="subtext mono">NULL</text>
        )}
        {Object.entries(frame.pointers).map(([name, id], i) => {
          const target = byId.get(id);

          // stack labels so two pointers on the same car stay readable
          return target && (
            <g key={name} data-x={target.x + CAR / 2} data-y={target.y < ROW * 2 ? target.y - 8 - i * 14 : target.y + 118 + i * 14}>
              <text textAnchor="middle" className="subtext mono viz-pointer">{name} {target.y < ROW * 2 ? '↓' : '↑'}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
