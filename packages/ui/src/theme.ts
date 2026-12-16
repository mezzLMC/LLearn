import {
  Card,
  createTheme,
  DEFAULT_THEME,
  Paper,
  type MantineColorsTuple,
  type DefaultMantineColor,
} from '@mantine/core';

function parseHex(hex: string): [number, number, number] {
  const n = Number.parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function toHex(rgb: [number, number, number]): string {
  return `#${rgb.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')}`;
}

function mix(hex: string, target: number, amount: number): string {
  const [r, g, b] = parseHex(hex);
  return toHex([r + (target - r) * amount, g + (target - g) * amount, b + (target - b) * amount]);
}

/** Build a 10-shade Mantine palette whose shade 6 is exactly `base` (lighter tints 0–5, darker shades 7–9). */
export function epitechPalette(base: string): MantineColorsTuple {
  const tints = [0.92, 0.82, 0.68, 0.52, 0.34, 0.16].map((a) => mix(base, 255, a));
  const shades = [0.14, 0.28, 0.42].map((a) => mix(base, 0, a));
  return [...tints, base.toLowerCase(), ...shades] as unknown as MantineColorsTuple;
}

/** Normative shade-6 values observed on my.epitech.eu. */
export const EPITECH_COLORS = {
  blue: '#013afb',
  'green-bright': '#00ff97',
  orange: '#ff5f3a',
  pink: '#ff1ef7',
  green: '#00c475',
  'blue-secondary': '#809dfd',
  'orange-secondary': '#ffb29f',
  'green-secondary': '#a6ffcc',
  'pink-secondary': '#ff98fc',
} as const;

type EpitechColorName = keyof typeof EPITECH_COLORS;

const colors = Object.fromEntries(
  Object.entries(EPITECH_COLORS).map(([name, hex]) => [name, epitechPalette(hex)]),
) as Record<EpitechColorName, MantineColorsTuple>;

export const epitechTheme = createTheme({
  primaryColor: 'blue',
  primaryShade: 6,
  colors: {
    ...colors,
    // Mantine stock dark scale (dark-7 #242424, dark-8 #1f1f1f, dark-9 #141414) matches my's surfaces.
    dark: DEFAULT_THEME.colors.dark,
    red: DEFAULT_THEME.colors.red,
  },
  white: '#ffffff',
  black: '#181818',
  fontFamily: "'IBM Plex Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  fontFamilyMonospace: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', monospace",
  headings: {
    fontFamily: "'IBM Plex Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    fontWeight: '700',
    sizes: {
      h1: { fontSize: '34px', lineHeight: '1.3' },
    },
  },
  defaultRadius: 'xs',
  radius: { xs: '2px', sm: '4px', md: '8px', lg: '16px', xl: '32px' },
  spacing: { xs: '10px', sm: '12px', md: '16px', lg: '20px', xl: '32px' },
  fontSizes: { xs: '12px', sm: '14px', md: '16px', lg: '18px', xl: '20px' },
  breakpoints: { xs: '36em', sm: '48em', md: '62em', lg: '75em', xl: '88em' },
  components: {
    Card: Card.extend({ defaultProps: { withBorder: true, radius: 'xs' } }),
    Paper: Paper.extend({ defaultProps: { radius: 'xs' } }),
  },
});

declare module '@mantine/core' {
  export interface MantineThemeColorsOverride {
    colors: Record<DefaultMantineColor | EpitechColorName, MantineColorsTuple>;
  }
}
