import type { CSSProperties } from 'react';
import { pillarFill, type Pillar } from './pillar';
import classes from './PixelBlocks.module.css';

export interface PixelBlocksProps {
  /** Pillar colors used for the blocks, in order. */
  pillars?: Pillar[];
  /** Base square size in px. */
  size?: number;
  className?: string;
  style?: CSSProperties;
}

// Overlapping layout in units of `size`: [x, y, width, height].
const LAYOUT: [number, number, number, number][] = [
  [0, 1, 2, 2],
  [1, 0, 1, 1],
  [2, 2, 1, 1],
  [3, 1, 1, 1],
  [1.5, 1.5, 2, 1],
];

/** Decorative overlapping squares at 50% opacity (Epitech "pixel blocks"). */
export function PixelBlocks({
  pillars = ['blue', 'tech', 'together', 'tomorrow'],
  size = 12,
  className,
  style,
}: PixelBlocksProps) {
  return (
    <div
      className={className ? `${classes.root} ${className}` : classes.root}
      style={{ width: size * 4, height: size * 3, ...style }}
      aria-hidden
    >
      {LAYOUT.map(([x, y, w, h], i) => (
        <span
          key={i}
          className={classes.block}
          style={{
            left: x * size,
            top: y * size,
            width: w * size,
            height: h * size,
            background: pillarFill(pillars[i % pillars.length] ?? 'blue'),
          }}
        />
      ))}
    </div>
  );
}
