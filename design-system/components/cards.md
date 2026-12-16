# Cards

> Fond `--epitech-surface`, bordure fine `--epitech-border`, radius 2px, flèche `→` à droite pour les cards cliquables. Le thème donne à `Card` **`withBorder` et `radius="xs"` par défaut** (inutile de les passer).

## Card de base

```tsx
import { Card, Text, Title } from '@mantine/core';

<Card padding="md">          {/* bordure + radius 2px par défaut ; radius="sm" (4px) max */}
  <Title order={4}>Titre</Title>
  <Text c="dimmed" size="sm">Contenu…</Text>
</Card>
```

Pas d'ombre (`shadow` non utilisé sur my), pas de radius 8px+.

## Card lien (navigation) — `CardLink`

Card entière cliquable : titre, description muted, méta optionnelle, flèche `→` à droite.

```tsx
import { CardLink } from '@epitech/ui';

<CardLink
  title="Planning"
  description="Salles et créneaux"
  href="/apps/planning"
  pillar="together"
  meta="3 nouveautés"
/>
```

Props : `title`, `description?`, `href`, `linkComponent?` (ex. `Link` react-router pour la navigation interne), `pillar?`, `icon?`, `meta?`. Grille : `SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }}`.

## Card projet

Composition Mantine : `Card` > en-tête `Group` (titre + `Badge` statut), description, pied `Group` (avatars `Avatar.Group`, dates en `Text size="xs" c="dimmed"`). Statuts : voir [badges](./badges.md).

## Card KPI (dashboard) — `KpiStat`

Chiffre Anton 40px coloré, label Space Mono `LABEL_`, sous-texte muted. Voir [visual-signatures](../patterns/visual-signatures.md).

```tsx
<Card>
  <KpiStat value={12} label="Intervenants manquants" description="sur 48 créneaux" pillar="together" />
</Card>
```

## Card profil

`Card` > `Group` : `Avatar size="lg"`, nom (`Title order={3}`), méta (`Text c="dimmed"`), badges, actions à droite.

## Variantes

| Variante | Réalisation |
|---|---|
| Default | `Card` |
| Interactive | `CardLink` (hover : fond `--epitech-accent-tint-hover`) |
| Accent pilier | `Card` + `SectionTitle pillar=…` / `KpiStat pillar=…` à l'intérieur (pas de bordure colorée pleine) |
| Compact | `Card padding="sm"` |

Source de vérité des props : `packages/ui/src/` ; vitrine : `pnpm --filter @epitech/ui preview`.
