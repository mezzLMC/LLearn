import type { MantineColor } from '@mantine/core';
import classes from './SegmentedProgress.module.css';

export interface ProgressSegment {
  value: number;
  color: MantineColor;
  label: string;
}

export interface SegmentedProgressProps {
  segments: ProgressSegment[];
  legend?: boolean;
}

/** Multicolor segmented bar. Segment widths are proportional to their values. */
export function SegmentedProgress({ segments, legend = true }: SegmentedProgressProps) {
  const total = segments.reduce((sum, s) => sum + Math.max(0, s.value), 0);
  return (
    <div>
      <div
        className={classes.bar}
        role="img"
        aria-label={segments.map((s) => `${s.label} : ${s.value}`).join(', ')}
      >
        {total > 0
          ? segments.map((s) => (
              <span
                key={s.label}
                className={classes.segment}
                style={{
                  flexGrow: Math.max(0, s.value),
                  flexBasis: 0,
                  background: `var(--mantine-color-${s.color}-filled)`,
                }}
              />
            ))
          : null}
      </div>
      {legend ? (
        <ul className={classes.legend}>
          {segments.map((s) => (
            <li key={s.label} className={classes.item}>
              <span
                className={classes.square}
                style={{ background: `var(--mantine-color-${s.color}-filled)` }}
              />
              {s.label} ({s.value})
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
