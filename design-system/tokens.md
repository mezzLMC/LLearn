# Tokens — référence unique

> Valeurs extraites en direct de `my.epitech.eu` (Mantine, thème custom). Elles sont **normatives**.
> Implémentation : `packages/ui/src/` (`theme.ts` + `epitech.css`), chargée par `<EpitechProvider>`.
> Copie de référence CSS : [`colors/tokens.css`](./colors/tokens.css).

Le schéma de couleurs est piloté par Mantine via `data-mantine-color-scheme` sur `<html>` : **dark par défaut**, light en option.

## Tokens sémantiques `--epitech-*`

| Token | Dark (défaut) | Light | Usage |
|---|---|---|---|
| `--epitech-page` | `#181818` | `#f4f4f2` | Fond de page |
| `--epitech-surface` | `#1f1f1f` | `#ffffff` | Cards, panneaux, navbar |
| `--epitech-surface-strong` | `#141414` | `#ffffff` | Header, zones contrastées |
| `--epitech-border` | `rgba(255,255,255,.10)` | `rgba(24,24,24,.14)` | Bordures fines |
| `--epitech-muted` | `rgba(255,255,255,.55)` | `rgba(24,24,24,.65)` | Texte secondaire |
| `--epitech-muted-strong` | `rgba(255,255,255,.88)` | `rgba(24,24,24,.92)` | Texte appuyé |
| `--epitech-ink` | `#141414` | `#181818` | Texte sur fond clair/accent |
| `--epitech-accent-tint` | `14%` | `12%` | Dosage des variantes `light` |
| `--epitech-accent-tint-hover` | `20%` | `18%` | Idem au survol |

Vars Mantine surchargées par `epitech.css` :

| Var | Dark | Light |
|---|---|---|
| `--mantine-color-body` | `var(--epitech-page)` | `var(--epitech-page)` |
| `--mantine-color-text` | `#c9c9c9` | `#181818` |
| `--mantine-color-dimmed` / `-placeholder` | `var(--epitech-muted)` | `var(--epitech-muted)` |
| `--mantine-color-default` | `var(--epitech-surface)` | `var(--epitech-surface)` |
| `--mantine-color-default-hover` | `#262626` | `#f0f0ee` |
| `--mantine-color-default-color` | `var(--epitech-muted-strong)` | idem |
| `--mantine-color-default-border` | `var(--epitech-border)` | idem |

`Paper` et `Card` ont pour fond `--epitech-surface` et bordure `--epitech-border`.

## Mécanisme d'accent

- Variantes `light` Mantine (toutes palettes) : `color-mix(in srgb, <filled> var(--epitech-accent-tint), transparent)` (`-hover` au survol).
- Texte des variantes `light` (`--mantine-color-<c>-light-color`) :
  - **dark** : la couleur filled, **sauf le bleu qui utilise `blue-4`** — `#013afb` est trop sombre sur `#181818`. Règle : **remplissages bleus = `#013afb`, texte bleu en dark = `blue-4`** (utiliser `c="blue.4"` ou une variante `light`, jamais `c="blue"` pour du texte en dark).
  - **light** : couleur assombrie en oklch via `--epitech-accent-label-l: min(l, .44)` et `--epitech-accent-label-c: calc(c * min(l, .44) / max(l, .001))` (rend lisibles `green-bright`, `pink`…).
- Les composants `@epitech/ui` appliquent ces règles d'office (`pillarText` = `-light-color`, `pillarFill` = `-filled`).

## Palettes Mantine (nuance 6 = filled)

| Palette | Nuance 6 | Rôle |
|---|---|---|
| `blue` (**primaryColor**) | `#013afb` | Bleu Epitech — ≥ 70 % de l'espace coloré |
| `green-bright` | `#00ff97` | Pilier **TECH** |
| `orange` | `#ff5f3a` | Pilier **TOGETHER** |
| `pink` | `#ff1ef7` | Pilier **TOMORROW** |
| `green` | `#00c475` | Succès |
| `blue-secondary` | `#809dfd` | Pastel bleu |
| `orange-secondary` | `#ffb29f` | Pastel orange |
| `green-secondary` | `#a6ffcc` | Pastel vert |
| `pink-secondary` | `#ff98fc` | Pastel rose |
| `red` (stock) | `#fa5252` | Erreur |

Les autres palettes (`gray`, `dark`, `red`…) sont celles de Mantine. Valeurs exportées par `@epitech/ui` : `EPITECH_COLORS` (nuances 6 ci-dessus) ; les 10 nuances sont générées par `epitechPalette(base)` (teintes 0–5 vers le blanc, nuance 6 = `base`, 7–9 vers le noir).

Mapping piliers (`PILLAR_COLOR`) : `tech → green-bright`, `together → orange`, `tomorrow → pink`, `blue → blue` ; libellés (`PILLAR_LABEL`) : `TECH`, `TOGETHER`, `TOMORROW`, `EPITECH`.

## Typographie

| Var | Valeur |
|---|---|
| `--mantine-font-family` / `-headings` | `IBM Plex Sans` |
| `--mantine-heading-font-weight` | `700` (H1 34px) |
| `--mantine-font-family-monospace` | stack `ui-monospace` (**pas** Space Mono) |
| `--epitech-font-display` | `'Anton', 'Impact', sans-serif` — titres de section décorés + KPI uniquement |
| `--epitech-font-label` | `'Space Mono', ui-monospace, …` — labels décoratifs uniquement |
| Font sizes | xs 12px · sm 14px · md 16px · lg 18px · xl 20px |

Voir [typography](./typography/README.md).

## Géométrie

| Échelle | xs | sm | md | lg | xl |
|---|---|---|---|---|---|
| Radius (`--mantine-radius-*`) | 2px | 4px | 8px | 16px | 32px |
| Spacing (`--mantine-spacing-*`) | 10px | 12px | 16px | 20px | 32px |
| Breakpoints | 36em | 48em | 62em | 75em | 88em |

- `--mantine-radius-default: 2px` (`defaultRadius: 'xs'`) — coins quasi carrés partout par défaut.
- AppShell : `--epitech-navbar-width: 250px`, `--epitech-header-height: 60px`, padding `md` (16px).
- Blocs pixels : `--epitech-pixel-opacity: 0.5`.
