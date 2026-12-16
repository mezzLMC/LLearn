import '@mantine/core/styles.css';
import './fonts/fonts.css';
import './epitech.css';
import { MantineProvider, mergeThemeOverrides, type MantineThemeOverride } from '@mantine/core';
import { useMemo, type ReactNode } from 'react';
import { epitechTheme } from './theme';

export interface EpitechProviderProps {
  children: ReactNode;
  defaultColorScheme?: 'dark' | 'light' | 'auto';
  /** Extra overrides merged over the Epitech theme (e.g. module-local palettes). */
  theme?: MantineThemeOverride;
}

export function EpitechProvider({ children, defaultColorScheme = 'dark', theme }: EpitechProviderProps) {
  const merged = useMemo(() => (theme ? mergeThemeOverrides(epitechTheme, theme) : epitechTheme), [theme]);
  return (
    <MantineProvider theme={merged} defaultColorScheme={defaultColorScheme}>
      {children}
    </MantineProvider>
  );
}
