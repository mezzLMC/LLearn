import type { CSSProperties, ReactNode } from 'react';
import { pillarText, type Pillar } from './pillar';
import classes from './MonoLabel.module.css';

export interface MonoLabelProps {
  children: ReactNode;
  pillar?: Pillar;
  underscore?: boolean;
  className?: string;
  style?: CSSProperties;
}

/** Decorative Space Mono label (`LABEL_`), uppercase and colored by pillar. */
export function MonoLabel({
  children,
  pillar = 'blue',
  underscore = true,
  className,
  style,
}: MonoLabelProps) {
  return (
    <span
      className={className ? `${classes.root} ${className}` : classes.root}
      style={{ color: pillarText(pillar), ...style }}
    >
      {children}
      {underscore ? '_' : null}
    </span>
  );
}
