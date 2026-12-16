import { useGSAP } from '@gsap/react';
import { Paper, ScrollArea } from '@mantine/core';
import gsap from 'gsap';
import { useRef } from 'react';

import { LISTINGS, type CodeLang } from '../list/listings';
import type { Frame } from '../list/types';

type Props = {
  frame: Frame;
  codeLang: CodeLang;
  explanation: string | undefined;
};

export function CodePanel({ frame, codeLang, explanation }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const lines = frame.op ? LISTINGS[codeLang][frame.op] : [];
  const tone = frame.error || frame.note === 'cut' || frame.note === 'selfLoop' ? 'danger' : 'ok';

  useGSAP(
    () => {
      // the panel renders nothing on the starting frame
      if (!root.current)
        return;

      const duration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 0.45;
      const active = root.current.querySelectorAll<HTMLElement>('[data-active]');
      const first = active[0];
      const last = active[active.length - 1];

      gsap.to(root.current.querySelector('.viz-cursor'), {
        y: first?.offsetTop ?? 0,
        height: first && last ? last.offsetTop + last.offsetHeight - first.offsetTop : 0,
        opacity: first ? 1 : 0,
        duration,
        ease: 'back.out(1.3)',
        overwrite: 'auto',
      });
      gsap.to(root.current.querySelectorAll('.viz-line:not([data-active])'), {
        opacity: 0.65,
        x: 0,
        duration,
      });
      // GSAP warns on empty target lists, and not every step has an active line
      if (active.length)
        gsap.to(active, {
          opacity: 1,
          x: 8,
          duration,
          ease: 'back.out(2)',
        });
      // a white flash draws the eye to the line that just ran
      gsap.fromTo(
        root.current.querySelector('.viz-flash'),
        { opacity: 0.55 },
        {
          opacity: 0,
          duration: duration * 2,
        },
      );
      const note = root.current.querySelector('.viz-explain');

      // long listings scroll so the running line and its sentence stay visible
      if (first && viewport.current)
        gsap.to(viewport.current, {
          scrollTop: first.offsetTop - viewport.current.clientHeight / 2,
          duration,
          ease: 'power2.inOut',
          overwrite: 'auto',
        });

      if (note)
        gsap.fromTo(
          note,
          {
            autoAlpha: 0,
            x: -12,
          },
          {
            autoAlpha: 1,
            x: 0,
            duration,
            delay: duration / 3,
          },
        );
    },
    { dependencies: [frame, codeLang] },
  );

  if (!lines.length)
    return null;

  const shown = lines.map(([tag]) => Boolean(tag) && tag === frame.line);
  const lastActive = shown.lastIndexOf(true);

  return (
    <Paper withBorder radius="md" py="sm">
      <ScrollArea.Autosize mah="max(14rem, 36vh)" viewportRef={viewport}>
        <div ref={root} className="viz-code" data-tone={tone}>
          <div className="viz-cursor">
            <div className="viz-flash" />
          </div>
          {lines.map(([, text], i) => (
            <div key={`${frame.op}-${i}`}>
              <pre className="p mono viz-line" data-active={shown[i] || undefined}>
                <span className="viz-arrow">{shown[i] ? '▶' : ''}</span>
                <span className="viz-number">{i + 1}</span>
                {text}
              </pre>
              {i === lastActive && explanation && (
                <p className="p viz-explain">{explanation}</p>
              )}
            </div>
          ))}
        </div>
      </ScrollArea.Autosize>
    </Paper>
  );
}
