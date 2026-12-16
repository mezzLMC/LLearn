import type { MantineColor } from '@mantine/core';

export type Pillar = 'tech' | 'together' | 'tomorrow' | 'blue';

/** Mantine palette backing each Epitech pillar. */
export const PILLAR_COLOR: Record<Pillar, MantineColor> = {
  tech: 'green-bright',
  together: 'orange',
  tomorrow: 'pink',
  blue: 'blue',
};

export const PILLAR_LABEL: Record<Pillar, string> = {
  tech: 'TECH',
  together: 'TOGETHER',
  tomorrow: 'TOMORROW',
  blue: 'EPITECH',
};

/** Filled color (shade 6) of a pillar, as a CSS value. */
export function pillarFill(pillar: Pillar): string {
  return `var(--mantine-color-${PILLAR_COLOR[pillar]}-filled)`;
}

/** Readable accent text color of a pillar for the active color scheme. */
export function pillarText(pillar: Pillar): string {
  return `var(--mantine-color-${PILLAR_COLOR[pillar]}-light-color)`;
}
