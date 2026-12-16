# Sidebar (navbar AppShell)

> La navigation latérale est la `AppShell.Navbar` Mantine de **250px**, rendue par `EpitechShell`. Ne pas construire de sidebar maison. Layout complet : [appshell.md](./appshell.md).

## Structure

- Fond `--epitech-surface`, bordure droite `--epitech-border`.
- Contenu dans `ScrollArea` (défilement indépendant du main).
- Sections : libellé de section en Space Mono uppercase muted (style `< SECTION />`), puis items `NavLink`.
- Item actif : variante `light` bleue (fond `color-mix` `--epitech-accent-tint`), texte `blue-4` en dark.
- Badge optionnel à droite de l'item (`Badge size="xs"`), icône optionnelle à gauche (pictogramme officiel 16–20px).

## Avec `EpitechShell`

```tsx
import { EpitechShell, type ShellNavSection } from '@epitech/ui';
import { Link } from 'react-router-dom';

const nav: ShellNavSection[] = [
  { label: 'Général', items: [
    { label: 'Accueil', href: '/', active: true },
    { label: 'Profil', href: '/profile' },
  ]},
  { label: 'Outils', items: [
    { label: 'Demo', href: '/apps/demo', external: true },
  ]},
];

<EpitechShell nav={nav} user={{ displayName: 'Jeanne Dupont' }} linkComponent={Link}>
  {children}
</EpitechShell>
```

- `ShellNavItem` : `{ label, href, active?, icon?, badge?, external? }`.
- `linkComponent` : items non externes rendus en `component={linkComponent}` avec `to={href}` ; items `external` = ancres classiques (navigation pleine page portail ↔ modules).
- La nav vient de `GET /api/core/nav` (catégories + modules visibles pour l'utilisateur).

## Responsive

Sous `sm` (48em) la navbar est repliée (`collapsed: { mobile: !opened }`) et ouverte par le burger du header.

## Mode light

Aucun réglage : les tokens `--epitech-*` basculent avec `data-mantine-color-scheme`.

Source de vérité des props : `packages/ui/src/` ; vitrine : `pnpm --filter @epitech/ui preview`.
