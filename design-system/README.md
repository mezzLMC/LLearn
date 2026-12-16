# Epitech Design System

> Charte graphique Epitech pour les applications Epitech. Le thème réel est celui de **my.epitech.eu** : **Mantine** avec palettes custom et tokens `--epitech-*`.
> Le thème **vit dans le code** (`packages/ui`, `@epitech/ui`) ; ces docs le décrivent. Source de vérité des props : `packages/ui/src/` · vitrine : `pnpm --filter @epitech/ui preview`.

## 🎯 Baseline Officielle

```
<TECH TOGETHER TOMORROW>
```

## 🎨 Les 3 Piliers

| Pilier | Couleur | Palette Mantine | Signification |
|--------|---------|-----------------|---------------|
| **TECH** | `#00FF97` | `green-bright` | Innovation, technologie, code |
| **TOGETHER** | `#FF5F3A` | `orange` | Collaboration, communauté, équipe |
| **TOMORROW** | `#FF1EF7` | `pink` | Vision, créativité, futur |

## 🎨 Couleurs

- **Bleu Epitech** `#013AFB` — palette `blue`, `primaryColor` ; **minimum 70 %** de l'espace colorimétrique.
- **Piliers** — **maximum 30 %**, en accents.
- Neutres (dark par défaut / light) : page `#181818` / `#f4f4f2`, surface `#1f1f1f` / `#ffffff`, bordure `rgba(255,255,255,.10)` / `rgba(24,24,24,.14)`.

Détails : [tokens.md](./tokens.md), [colors](./colors/README.md).

## ✏️ Typographie

| Police | Usage |
|--------|-------|
| **IBM Plex Sans** | Corps et headings (700) |
| **Anton** | Uniquement titres de section décorés (20px uppercase) et chiffres KPI (40px) |
| **Space Mono** | Uniquement labels décoratifs `LABEL_` |

## 📐 Géométrie

Radius par défaut **2px** · spacing xs10/sm12/md16/lg20/xl32 · AppShell navbar **250px** / header **60px**.

## 📐 Conventions Visuelles

### Underscore `_`
En fin de titre décoré / label, couleur selon contexte :
- Bleu `#013AFB` — contexte général
- Vert `#00FF97` — tech/innovation
- Orange `#FF5F3A` — together/collaboration
- Rose `#FF1EF7` — tomorrow/vision

### Balises `< ... />`
Mise en avant en Space Mono : `< SECTION_NAME />`.

### Logo avec Accolades
```
{EPITECH}
```
Composant `EpitechLogo` ou fichiers [`assets/logos/`](./assets/README.md).

### Blocs Pixels
Blocs carrés ou rectangulaires superposés à **50 % d'opacité** (`PixelBlocks`).

## 📚 Sections

| Section | Contenu |
|---|---|
| [tokens.md](./tokens.md) | Référence unique des CSS vars (dark + light) |
| [colors/](./colors/README.md) | Palettes Mantine, statuts, mécanisme d'accent ; [`tokens.css`](./colors/tokens.css) |
| [typography/](./typography/README.md) | Rôles des 3 familles, conventions `_` `< />` |
| [spacing/](./spacing/README.md) | Spacing, radius, breakpoints, layout |
| [components/](./components/README.md) | Exports `@epitech/ui` + patterns Mantine (boutons, cards, badges, avatars, tables, sidebar, AppShell) |
| [patterns/](./patterns/README.md) | Layouts de page ; [signatures visuelles](./patterns/visual-signatures.md) |
| [icons/](./icons/README.md) | Pictogrammes officiels |
| [assets/](./assets/README.md) | Inventaire logos + pictogrammes |

## Utilisation

```tsx
import { EpitechProvider, EpitechShell, SectionTitle } from '@epitech/ui';
```

Dépendance workspace `"@epitech/ui": "workspace:*"`. Pas de CSS à copier, pas de classes à apprendre : Mantine + `@epitech/ui`.
