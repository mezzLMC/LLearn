# Signatures visuelles

> Les motifs qui rendent une page « Epitech », observés sur my.epitech.eu et implémentés dans `@epitech/ui`.
> Source de vérité des props : `packages/ui/src/` · vitrine : `pnpm --filter @epitech/ui preview`.

## 1. Titre de section décoré — `SectionTitle`

```
▌ACTIONS PRIORITAIRES ─────────────────────────────── ▪ ▪ ▪ ▪
```

- Barre verticale colorée à gauche (couleur du pilier, bleu par défaut).
- Texte **Anton 20px / 400 / uppercase / letter-spacing 0.8px**.
- Ligne horizontale fine (`--epitech-border`) jusqu'au bord, puis pointillés « pixels » décoratifs.
- Contenu optionnel à droite (`rightSection` : filtre, lien « Voir tout »).

```tsx
<SectionTitle pillar="together" order={2} rightSection={<Button variant="subtle" size="xs">Voir tout</Button>}>
  Actions prioritaires
</SectionTitle>
```

Seul usage d'Anton avec les KPI ; les autres titres sont des `Title` IBM Plex Sans 700.

## 2. KPI — `KpiStat`

```
12          INTERVENANTS MANQUANTS_
            sur 48 créneaux
```

- Chiffre **Anton 40px / 400**, coloré (pilier).
- Label **Space Mono** uppercase coloré avec `_` final (`MonoLabel`).
- Sous-texte `--epitech-muted`.

```tsx
<SimpleGrid cols={{ base: 2, md: 4 }}>
  <Card><KpiStat value={12} label="Intervenants manquants" description="sur 48 créneaux" pillar="together" /></Card>
  <Card><KpiStat value="87 %" label="Présence" pillar="tech" /></Card>
</SimpleGrid>
```

## 3. Progression segmentée — `SegmentedProgress`

```
████████████▌██████████████████▌█████
■ KO 12   ■ EN COURS 30   ■ OK 58
```

Barre multicolore (segments rouge/bleu/vert…) + légende à carrés colorés en Space Mono.

```tsx
<SegmentedProgress segments={[
  { value: 12, color: 'red', label: 'KO' },
  { value: 30, color: 'blue', label: 'En cours' },
  { value: 58, color: 'green', label: 'OK' },
]} />
```

## 4. Card avec flèche — `CardLink`

Fond `--epitech-surface`, bordure `--epitech-border`, radius 2–4px, flèche `→` à droite ; card entière cliquable. Voir [cards.md](../components/cards.md).

## 5. Blocs pixels — `PixelBlocks`

Carrés/rectangles superposés à **50 % d'opacité** (`--epitech-pixel-opacity`), couleurs de marque, décoratifs (`aria-hidden` déjà posé). Usage : coin de hero, fin de titre, fond de page de connexion. Jamais derrière du texte courant.

```tsx
<PixelBlocks />                                        {/* pillars = ['blue','tech','together','tomorrow'], size = 12 */}
<PixelBlocks pillars={['blue', 'tomorrow']} size={8} />  {/* couleurs cycliques, taille de base en px */}
```

Props : `pillars?: Pillar[]`, `size?: number` (px, défaut 12), `className?`, `style?` (positionnement par l'appelant).

## 6. Conventions textuelles

- Underscore `_` final coloré (titres décorés, labels).
- Chevrons `< SECTION />` en Space Mono pour nommer une zone.
- Logo `{EPITECH}` via `<EpitechLogo height={24} />` (SVG, `aria-label="Epitech"`, accepte les props SVG).
- Baseline `<TECH TOGETHER TOMORROW>`.
