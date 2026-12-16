import type { ReactNode } from 'react';
import { pillarFill, type Pillar } from './pillar';
import classes from './SectionTitle.module.css';

export interface SectionTitleProps {
  children: ReactNode;
  pillar?: Pillar;
  order?: 1 | 2 | 3 | 4 | 5 | 6;
  rightSection?: ReactNode;
}

/** Decorated section heading: colored bar + Anton uppercase + thin line + pixel dots. */
export function SectionTitle({ children, pillar = 'blue', order = 2, rightSection }: SectionTitleProps) {
  const Heading = `h${order}` as const;
  const fill = pillarFill(pillar);
  return (
    <div className={classes.root}>
      <span className={classes.bar} style={{ background: fill }} aria-hidden />
      <Heading className={classes.title}>{children}</Heading>
      <span className={classes.line} aria-hidden />
      <span className={classes.pixels} aria-hidden>
        {[0, 1, 2].map((i) => (
          <span key={i} className={classes.pixel} style={{ background: fill }} />
        ))}
      </span>
      {rightSection ? <div className={classes.right}>{rightSection}</div> : null}
    </div>
  );
}
