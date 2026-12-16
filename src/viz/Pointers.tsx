import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useRef } from 'react';

import { CAR, ROW, type Placed } from './layout';

type Props = {
  names: string[];
  pointers: Record<string, number>;
  nodes: Placed[];
};

export function Pointers({ names, pointers, nodes }: Props) {
  const root = useRef<SVGGElement>(null);

  useGSAP(
    () => {
      const duration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 0.6;
      const stacked = new Map<number, number>();

      for (const name of names)
      {
        const el = root.current!.querySelector<SVGGElement>(`[data-pointer="${name}"]`)!;
        const target = nodes.find((n) => n.id === pointers[name]);

        if (!target)
        {
          gsap.to(el, {
            opacity: 0,
            duration: duration / 2,
          });
          continue;
        }

        const level = stacked.get(target.id) ?? 0;
        // below the lowest track the label goes under the address, elsewhere above the roof
        const y = target.y > ROW ? target.y + 126 + level * 26 : target.y - 20 - level * 26;
        const x = target.x + CAR / 2;

        stacked.set(target.id, level + 1);
        if (Number(gsap.getProperty(el, 'opacity')) === 0)
          gsap.set(el, { x, y });
        gsap.to(el, {
          x,
          y,
          opacity: 1,
          duration,
          ease: 'back.out(1.4)',
          overwrite: 'auto',
        });
      }
    },
    { dependencies: [pointers, nodes], scope: root },
  );

  return (
    <g ref={root}>
      {names.map((name) => (
        <g key={name} data-pointer={name} opacity={0}>
          <rect x={-30} y={-12} width={60} height={22} rx={11} fill="var(--mantine-color-green-bright-filled)" />
          <text y={3} textAnchor="middle" className="subtext mono viz-pointer">{name}</text>
        </g>
      ))}
    </g>
  );
}
