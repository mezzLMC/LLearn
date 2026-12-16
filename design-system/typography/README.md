# Typographie Epitech

> Trois familles, trois rôles **distincts**. Fonts auto-hébergées dans `@epitech/ui` (woff2, aucun appel Google Fonts) et chargées par `<EpitechProvider>`.

## Rôles

| Police | Rôle | Spécification |
|---|---|---|
| **IBM Plex Sans** | Corps **et** headings Mantine (`Title`, `Text`) | headings weight **700**, H1 34px ; corps 14–16px |
| **Anton** | **Uniquement** titres de section décorés et chiffres KPI | Section : 20px / 400 / uppercase / letter-spacing 0.8px · KPI : 40px / 400, coloré |
| **Space Mono** | **Uniquement** labels décoratifs `LABEL_` | uppercase, coloré selon le pilier, `_` final |
| `ui-monospace` stack | Code, identifiants, valeurs techniques | `--mantine-font-family-monospace` (`<Code>`) |

Erreurs à ne pas reproduire : Anton sur tous les titres ; Space Mono comme police de code.

## Échelle

| Taille Mantine | Valeur |
|---|---|
| `xs` | 12px |
| `sm` | 14px |
| `md` | 16px |
| `lg` | 18px |
| `xl` | 20px |

Line-height 1.4–1.65. Headings : `Title order={1}` = 34px/700, ordres suivants selon l'échelle Mantine.

## Composants `@epitech/ui`

| Besoin | Composant |
|---|---|
| Titre de section décoré (Anton + barre colorée + ligne + pixels) | `SectionTitle` (`pillar`, `order`, `rightSection`) |
| Chiffre KPI Anton + label | `KpiStat` (`value`, `label`, `description`, `pillar`) |
| Label `LABEL_` Space Mono coloré | `MonoLabel` (`pillar`, `underscore`) |

```tsx
<Title order={1}>Tableau de bord</Title>                {/* IBM Plex Sans 700 */}
<SectionTitle pillar="together">Actions prioritaires</SectionTitle>
<KpiStat value={12} label="Intervenants manquants" pillar="together" />
<MonoLabel pillar="tech">Statut</MonoLabel>              {/* STATUT_ */}
```

Source de vérité des props : `packages/ui/src/` ; vitrine : `pnpm --filter @epitech/ui preview`.

## Conventions de marque

### Underscore `_`
Termine les titres décorés et labels Space Mono. Couleur : bleu par défaut, vert (tech), orange (together), rose (tomorrow).

### Chevrons `< />`
Délimitent un nom de section ou une mise en avant, en Space Mono : `< OVERVIEW />`.

### Accolades logo
`{EPITECH}` — utiliser `EpitechLogo` ou les fichiers de `assets/logos/`, ne pas recomposer le logo en texte.

### Baseline
```
<TECH TOGETHER TOMORROW>
```
En Space Mono, chaque mot éventuellement coloré de son pilier.
