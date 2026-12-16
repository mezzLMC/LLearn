import type { AnchorHTMLAttributes } from 'react';

// the shell's logo points to "/", which leaves the app when it is served under a sub-path
export function HashLink({ to: _to, href, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { to?: string }) {
  return <a {...props} href={href === '/' ? '#learn' : href} />;
}
