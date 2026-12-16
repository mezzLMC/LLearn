# AppShell & header

> Layout réel de my.epitech.eu : Mantine `AppShell` — navbar **250px** (`15.625rem`), header **60px** (`3.75rem`), padding `md` (16px). Implémenté par `EpitechShell` (`@epitech/ui`) ; toutes les apps (portail et modules) l'utilisent.

```
┌────────────────────────────────────────────────────────────────┐
│ {EPITECH}      [ Rechercher…            ]          (A) Nom ▾   │  header 60px — --epitech-surface-strong
├────────────┬───────────────────────────────────────────────────┤
│ < GÉNÉRAL />│                                                   │
│  Accueil   │  main — --epitech-page, padding md                 │
│  Profil    │                                                   │
│ < OUTILS /> │  ▌TITRE DE SECTION ──────────── ▪ ▪ ▪             │
│  Demo      │                                                   │
│ navbar 250 │                                                   │
└────────────┴───────────────────────────────────────────────────┘
```

## Zones

| Zone | Rendu |
|---|---|
| Header | Fond `--epitech-surface-strong`, bordure basse `--epitech-border` ; à gauche burger (mobile) + `EpitechLogo` `{EPITECH}` ; au centre recherche (`TextInput`) ; à droite `headerActions` (ex. cloche notifications) puis avatar + nom (`userMenu`) |
| Navbar | Voir [sidebar.md](./sidebar.md) — 250px, `ScrollArea`, sections + `NavLink` |
| Main | Fond `--epitech-page`, padding `md` |

## Utilisation

```tsx
import { EpitechProvider, EpitechShell } from '@epitech/ui';

<EpitechProvider>                 {/* defaultColorScheme="dark" */}
  <EpitechShell
    nav={nav}
    user={{ displayName: 'Jeanne Dupont', email: 'jeanne.dupont@epitech.eu' }}
    headerActions={<NotificationBell />}
    userMenu={<><Menu.Item component={Link} to="/profile">Profil</Menu.Item><Menu.Item onClick={logout}>Déconnexion</Menu.Item></>}
    search={{ placeholder: 'Rechercher', onSubmit: (q) => navigate(`/search?q=${q}`) }}
    linkComponent={Link}
  >
    <Routes>…</Routes>
  </EpitechShell>
</EpitechProvider>
```

| Prop | Type |
|---|---|
| `nav` | `ShellNavSection[]` (`{ label, items: ShellNavItem[] }`) |
| `user` | `{ displayName; email? } \| null` |
| `headerActions` | `ReactNode` |
| `userMenu` | `ReactNode` |
| `search` | `{ placeholder?; onSubmit(q) } \| false` |
| `linkComponent` | `ElementType` (ex. `Link` react-router) |

`NotificationBell` ci-dessus est un exemple d'élément fourni par l'app, pas un export de `@epitech/ui`.

## Règles

- Un seul `EpitechShell` par SPA ; pas d'iframe ni de shell alternatif.
- Modules : nav récupérée via `GET /api/core/nav` ; liens vers le portail et les autres modules en `external: true`.
- Responsive : navbar repliée sous `sm`, burger dans le header.

Source de vérité des props : `packages/ui/src/` ; vitrine : `pnpm --filter @epitech/ui preview`.
