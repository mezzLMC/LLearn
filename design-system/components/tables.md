# Tables

> my.epitech.eu utilise **mantine-react-table** (vars `--mrt-*`). Ici : `EpitechTable` (`@epitech/ui`) = preset Mantine `Table` reproduisant ce rendu ; mantine-react-table reste possible pour les besoins avancés (tri/filtre/pagination serveur) avec le même habillage.

## Rendu de référence

- Conteneur : fond `--epitech-surface`, bordure `--epitech-border`, radius 2px.
- En-têtes : IBM Plex Sans 600, `size="sm"`, couleur `--epitech-muted-strong`.
- Lignes : séparateurs `--epitech-border`, survol teinté (`--epitech-accent-tint`), cellules `size="sm"`.
- Valeurs techniques (ids, versions) : `<Code>` (ui-monospace).

## Table de base — `EpitechTable`

```tsx
import { Badge } from '@mantine/core';
import { EpitechTable } from '@epitech/ui';

<EpitechTable>
  <EpitechTable.Thead>
    <EpitechTable.Tr><EpitechTable.Th>Nom</EpitechTable.Th><EpitechTable.Th>Statut</EpitechTable.Th></EpitechTable.Tr>
  </EpitechTable.Thead>
  <EpitechTable.Tbody>
    <EpitechTable.Tr>
      <EpitechTable.Td>Demo</EpitechTable.Td>
      <EpitechTable.Td><Badge color="green">ACTIVE</Badge></EpitechTable.Td>
    </EpitechTable.Tr>
  </EpitechTable.Tbody>
</EpitechTable>
```

`EpitechTable` = Mantine `Table` (mêmes props, `EpitechTableProps = TableProps`) avec par défaut `withTableBorder`, `highlightOnHover`, `verticalSpacing="sm"`, `horizontalSpacing="md"`. Sous-composants : `Thead`, `Tbody`, `Tfoot`, `Tr`, `Th`, `Td`, `Caption`, `ScrollContainer` (ceux de `Table`, donc `Table.*` fonctionne aussi).

## Table de validation (OK/KO/N/A)

Cellules avec badges de table, voir [badges](./badges.md#badges-de-table-ok--ko--na).

## Actions de ligne

Dernière colonne alignée à droite : `Group gap="xs" justify="flex-end"` d'`ActionIcon variant="subtle"` (avec `aria-label`), ou un `Menu` « … » pour plus de deux actions.

## Barre d'outils

Au-dessus de la table : `Group justify="space-between"` avec `SectionTitle` (ou `Title order={3}`) à gauche ; `TextInput` de recherche + `Button` à droite. Pagination sous la table : `Pagination size="sm"`.

## mantine-react-table

Si utilisé : `mantineTableProps={{ highlightOnHover: true, withTableBorder: true }}`, `mantinePaperProps={{ withBorder: true, shadow: undefined }}`, aucune surcharge de couleur — les vars `--mrt-*` héritent du thème (`--mrt-base-background-color` = `--epitech-surface`).

## Responsive

Envelopper dans `<EpitechTable.ScrollContainer minWidth={600}>` ; sous `sm`, préférer une liste de cards.

Source de vérité des props : `packages/ui/src/` ; vitrine : `pnpm --filter @epitech/ui preview`.
