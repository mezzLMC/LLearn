import { useSyncExternalStore } from 'react';

export const ROUTES = ['learn', 'sandbox', 'exercises'] as const;

const subscribe = (onChange: () => void) => {
  window.addEventListener('hashchange', onChange);
  return () => window.removeEventListener('hashchange', onChange);
};

export function useRoute() {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash.slice(1));

  return ROUTES.find((route) => route === hash) ?? 'learn';
}
