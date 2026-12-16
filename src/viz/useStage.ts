import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useRef, type RefObject } from 'react';

import type { Frame } from '../list/types';
import type { View } from './Car';
import { CAR, coupling, path, ROW, type Placed } from './layout';

type Body = { x: number; y: number; alpha: number; tilt: number; lost: number; freed: number };
type Cable = { target: string; from: number[]; t: number };

const HIDDEN = { alpha: 0, tilt: 0, lost: 0, freed: 0 };

export function useStage(svg: RefObject<SVGSVGElement | null>, frame: Frame, nodes: Placed[], view: View) {
  const bodies = useRef(new Map<string, Body>());
  const cables = useRef(new Map<string, Cable>());
  const find = (selector: string) => svg.current?.querySelector<SVGElement>(selector);
  const ends = (key: string, cable: Cable) => {
    const from = bodies.current.get(key)!;
    const to = coupling(from, bodies.current.get(cable.target) ?? null, cable.target === key);

    // linear blend between the old and new cable shapes
    return to.map((v, i) => (cable.from[i] ?? v) + (v - (cable.from[i] ?? v)) * cable.t);
  };

  // every tick, redraw from the live positions so cables never detach from moving cars
  const draw = () => {
    for (const [key, body] of bodies.current)
    {
      const el = find(`[data-body-id="${key}"]`);

      if (!el)
        continue;
      el.setAttribute('transform', `translate(${body.x} ${body.y}) rotate(${body.tilt} ${CAR / 2} 36)`);
      el.setAttribute('opacity', `${body.alpha}`);
      el.querySelector('[data-part="lost"]')?.setAttribute('opacity', `${body.lost}`);
      el.querySelector('[data-part="freed"]')?.setAttribute('opacity', `${body.freed}`);
      // wheels roll with the distance travelled: arc length over radius, in degrees
      el.querySelectorAll('[data-wheel]').forEach((w) => w.setAttribute('transform', `rotate(${(body.x / 11) * 57.3})`));
    }
    for (const [key, cable] of cables.current)
    {
      const el = find(`[data-cable="${key}"]`);

      el?.setAttribute('d', path(ends(key, cable)));
      el?.setAttribute('opacity', `${bodies.current.get(key)!.alpha}`);
    }
  };

  useGSAP(
    () => {
      gsap.ticker.add(draw);
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '[data-smoke]',
          {
            attr: { cy: -8, r: 5 },
            opacity: 0.7,
          },
          {
            attr: { cy: -46, r: 13 },
            opacity: 0,
            duration: 2.4,
            stagger: { each: 0.8, repeat: -1 },
            ease: 'sine.out',
          },
        );
      });
      return () => gsap.ticker.remove(draw);
    },
    { scope: svg },
  );

  useGSAP(
    () => {
      const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const duration = still ? 0 : 0.8;
      const move = (key: string, vars: Partial<Body>, delay = 0) => {
        gsap.to(bodies.current.get(key)!, {
          ...vars,
          duration,
          delay: still ? 0 : delay,
          ease: 'power3.inOut',
          // true also kills a delayed intro tween that would later drag the car back
          overwrite: true,
        });
      };
      const enter = (key: string, at: { x: number; y: number }, dx: number, dy: number) => {
        if (!bodies.current.has(key))
          bodies.current.set(key, { ...HIDDEN, x: at.x + (still ? 0 : dx), y: at.y + (still ? 0 : dy) });
      };
      const first = bodies.current.size === 0;

      enter('head', { x: 0, y: ROW }, -60, 0);
      move('head', { x: 0, y: ROW, alpha: 1 });
      nodes.forEach((n, i) => {
        const key = `${n.id}`;

        enter(key, n, first ? -60 : 0, first ? 0 : -50);
        move(
          key,
          {
            x: n.x,
            y: n.y,
            alpha: n.status === 'freed' ? 0.55 : 1,
            tilt: n.status === 'lost' ? 4 : 0,
            lost: n.status === 'lost' ? 1 : 0,
            freed: n.status === 'freed' ? 1 : 0,
          },
          first ? i * 0.08 : 0,
        );
      });
      for (const [key, body] of bodies.current)
        if (key !== 'head' && !nodes.some((n) => `${n.id}` === key))
          move(key, { alpha: 0, y: body.y + 40 });

      const targets = new Map([['head', `${frame.head ?? 'null'}`], ...nodes.map((n) => [`${n.id}`, `${n.next ?? 'null'}`] as const)]);

      for (const [key, target] of targets)
      {
        const cable = cables.current.get(key);

        if (!cable)
          cables.current.set(key, { target, from: [], t: 1 });
        else if (cable.target !== target)
        {
          Object.assign(cable, { from: ends(key, cable), target, t: 0 });
          gsap.to(cable, {
            t: 1,
            duration,
            ease: 'power3.inOut',
            overwrite: 'auto',
          });
        }
      }
      gsap.to('[data-part="train"]', {
        opacity: view === 'train' ? 1 : 0,
        duration: duration / 2,
      });
      gsap.to('[data-part="boxes"]', {
        opacity: view === 'boxes' ? 1 : 0,
        duration: duration / 2,
      });
      draw();
    },
    { dependencies: [frame, view], scope: svg },
  );
}
