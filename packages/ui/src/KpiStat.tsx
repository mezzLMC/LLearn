import type { ReactNode } from 'react';
import { MonoLabel } from './MonoLabel';
import { pillarText, type Pillar } from './pillar';
import classes from './KpiStat.module.css';

export interface KpiStatProps {
  value: ReactNode;
  label: ReactNode;
  description?: ReactNode;
  pillar?: Pillar;
}

/** KPI: large Anton figure + Space Mono `LABEL_` + muted sub-text. */
export function KpiStat({ value, label, description, pillar = 'blue' }: KpiStatProps) {
  return (
    <div className={classes.root}>
      <span className={classes.value} style={{ color: pillarText(pillar) }}>
        {value}
      </span>
      <div className={classes.body}>
        <MonoLabel pillar={pillar}>{label}</MonoLabel>
        {description ? <span className={classes.description}>{description}</span> : null}
      </div>
    </div>
  );
}
