# Composants UI

> Toute UI Epitech = **Mantine** + thème et composants signature de **`@epitech/ui`** (workspace pnpm, `packages/ui`). Aucune classe CSS maison à recopier.
> Source de vérité des props : `packages/ui/src/` · vitrine : `pnpm --filter @epitech/ui preview`.

## Mise en place

```tsx
import { EpitechProvider } from '@epitech/ui';   // importe déjà @mantine/core/styles.css, les fonts vendorées et epitech.css

<EpitechProvider defaultColorScheme="dark">
  <App />
</EpitechProvider>
```

Dépendance : `"@epitech/ui": "workspace:*"` (+ `@mantine/core`, `@mantine/hooks`). Ne rien importer d'autre (ni CSS Mantine, ni fonts, ni `tokens.css`) ; aucune config PostCSS requise.

## Exports `@epitech/ui`

| Export | Rôle | Doc |
|---|---|---|
| `epitechTheme`, `EpitechProvider` | Thème Mantine Epitech ; provider (`defaultColorScheme?` = `'dark'`) | [tokens](../tokens.md) |
| `EPITECH_COLORS`, `epitechPalette` | Nuances 6 de marque ; générateur de palette 10 nuances | [tokens](../tokens.md) |
| `Pillar`, `PILLAR_COLOR`, `PILLAR_LABEL` | `'tech' \| 'together' \| 'tomorrow' \| 'blue'` → palette / libellé | [colors](../colors/README.md) |
| `EpitechShell` | AppShell 250/60 + header + nav | [appshell](./appshell.md), [sidebar](./sidebar.md) |
| `EpitechLogo` | Logo `{EPITECH}` SVG (`height?` = 24, + props SVG) | [assets](../assets/README.md) |
| `SectionTitle` | Titre de section décoré Anton | [visual-signatures](../patterns/visual-signatures.md) |
| `KpiStat` | Chiffre KPI + label | [visual-signatures](../patterns/visual-signatures.md) |
| `MonoLabel` | Label `LABEL_` Space Mono | [typography](../typography/README.md) |
| `SegmentedProgress` | Barre segmentée + légende | [visual-signatures](../patterns/visual-signatures.md) |
| `CardLink` | Card cliquable avec `→` | [cards](./cards.md) |
| `PixelBlocks` | Blocs pixels décoratifs 50 % (`pillars?`, `size?` = 12) | [visual-signatures](../patterns/visual-signatures.md) |
| `PillarBadge` | Badge de pilier (`pillar`, `children?`) | [badges](./badges.md) |
| `EpitechTable` | Table façon mantine-react-table | [tables](./tables.md) |

## Patterns Mantine documentés

| Fichier | Contenu |
|---|---|
| [buttons.md](./buttons.md) | `Button` / `ActionIcon` variants |
| [cards.md](./cards.md) | `Card` (bordure par défaut), `CardLink`, KPI, profil |
| [badges.md](./badges.md) | `Badge` statut / catégorie / pilier / OK-KO |
| [avatars.md](./avatars.md) | `Avatar`, `Avatar.Group` |
| [tables.md](./tables.md) | `EpitechTable`, mantine-react-table |
| [sidebar.md](./sidebar.md) | Navbar AppShell 250px |
| [appshell.md](./appshell.md) | Layout complet + header |

Formulaires, onglets, modales, notifications, etc. : composants Mantine standard (`TextInput`, `Tabs`, `Modal`, `Notification`…) sans surcharge — le thème suffit.

## Principes

1. **Mantine d'abord** : jamais de composant maison si Mantine ou `@epitech/ui` le couvre.
2. **Pas de styles en dur** : props Mantine (`c`, `bg`, `p`, `radius`) et vars `--epitech-*` / `--mantine-*`.
3. **70/30** : bleu par défaut, piliers en accent via `Pillar`.
4. **Accessibilité** : contrastes AA, focus visible, `aria-label` sur icônes seules.
5. **Composant manquant** : le créer dans `packages/ui` selon ces patterns et le documenter ici.
