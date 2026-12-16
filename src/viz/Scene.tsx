import { useGSAP } from '@gsap/react';
import { Paper } from '@mantine/core';
import gsap from 'gsap';
import { useMemo, useRef } from 'react';

import type { Frame } from '../list/types';
import { Car, type View } from './Car';
import { Head } from './Head';
import { CAR, CELL, layoutAll, ROW } from './layout';
import { Pointers } from './Pointers';
import { useStage } from './useStage';

type Props = {
  frames: Frame[];
  index: number;
  view: View;
  labels: { lost: string; freed: string; scene: string };
};

export function Scene({ frames, index, view, labels }: Props) {
  const svg = useRef<SVGSVGElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const all = useMemo(() => layoutAll(frames), [frames]);
  const frame = frames[index]!;
  const nodes = all[index]!;
  // every car of the whole run stays mounted, so it can fade out instead of vanishing
  const roster = [...new Map(all.slice(0, index + 1).flat().map((n) => [n.id, n])).values()];
  const everyone = all.flat();
  const names = [...new Set(frames.flatMap((f) => Object.keys(f.pointers)))];
  // bounds cover every frame, so the stage never resizes while stepping
  const top = everyone.some((n) => n.y === 0) ? -60 : ROW - 90;
  const bottom = everyone.some((n) => n.y > ROW) ? ROW * 2 + 160 : ROW + 140;
  const width = Math.max(4 * CELL, ...everyone.map((n) => n.x + CELL));

  useStage(svg, frame, nodes, view);

  useGSAP(
    () => {
      const el = scroller.current!;
      const focus = nodes.find((n) => n.id === (frame.pointers.node ?? frame.pointers.cur));

      if (!focus)
        return;
      gsap.to(el, {
        // scroll so the active car sits in the middle of the visible stage
        scrollLeft: (focus.x + CAR / 2) * (el.scrollWidth / width) - el.clientWidth / 2,
        duration: 0.6,
        ease: 'power2.inOut',
      });
    },
    { dependencies: [frame] },
  );

  return (
    <Paper withBorder radius="md" bg="var(--epitech-surface-strong)" p="md">
      <div ref={scroller} style={{ overflowX: 'auto' }}>
        <svg
          ref={svg}
          width="100%"
          style={{ maxWidth: width, minWidth: width * 0.65, maxHeight: '38vh', display: 'block', marginInline: 'auto' }}
          viewBox={`-10 ${top} ${width + 10} ${bottom - top}`}
          role="img"
          aria-label={labels.scene}
        >
          <defs>
            <marker id="tip" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="context-stroke" />
            </marker>
            <pattern id="sleepers" width="22" height="10" patternUnits="userSpaceOnUse">
              <rect x="4" width="7" height="10" rx="2" fill="var(--mantine-color-dark-4)" />
            </pattern>
          </defs>
          <g data-part="train">
            <rect x={-10} y={ROW + 89} width={width + 10} height={10} fill="url(#sleepers)" />
            <rect x={-10} y={ROW + 90} width={width + 10} height={3} fill="var(--mantine-color-gray-6)" />
          </g>
          {roster.map((n) => {
            const live = nodes.find((m) => m.id === n.id) ?? n;

            return (
              <g key={n.id} data-body-id={n.id} opacity={0}>
                <Car id={n.id} value={live.value} next={live.next} note={live.status === 'lost' ? labels.lost : live.status === 'freed' ? labels.freed : ''} />
              </g>
            );
          })}
          <g data-body-id="head" opacity={0}>
            <Head />
          </g>
          {['head', ...roster.map((n) => `${n.id}`)].map((key) => {
            const status = nodes.find((n) => `${n.id}` === key)?.status;

            return (
              <path
                key={key}
                data-cable={key}
                fill="none"
                stroke={status === 'lost' ? 'var(--mantine-color-orange-4)' : 'var(--mantine-color-blue-3)'}
                strokeWidth={4}
                strokeLinecap="round"
                strokeDasharray={status === 'freed' ? '4 8' : undefined}
                markerEnd="url(#tip)"
              />
            );
          })}
          {frame.head === null && (
            <text x={CAR + 44} y={ROW + 41} className="subtext mono viz-address">NULL</text>
          )}
          <Pointers names={names} pointers={frame.pointers} nodes={nodes} />
        </svg>
      </div>
    </Paper>
  );
}
