import { Badge } from '@mantine/core';
import type { ReactNode } from 'react';
import { PILLAR_COLOR, PILLAR_LABEL, type Pillar } from './pillar';

export interface PillarBadgeProps {
  pillar: Pillar;
  /** Overrides the default pillar label (TECH / TOGETHER / TOMORROW / EPITECH). */
  children?: ReactNode;
}

export function PillarBadge({ pillar, children }: PillarBadgeProps) {
  return (
    <Badge color={PILLAR_COLOR[pillar]} variant="light" ff="var(--epitech-font-label)" radius="xs">
      {children ?? PILLAR_LABEL[pillar]}
    </Badge>
  );
}
