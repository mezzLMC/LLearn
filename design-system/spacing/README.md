# Espacement, radius, grille

> Échelles Mantine réelles du thème Epitech. Utiliser les props Mantine (`p="md"`, `gap="sm"`, `radius="sm"`) — jamais de valeurs en dur.

## Spacing

| Token | Valeur | Usage typique |
|---|---|---|
| `xs` | 10px | Gap icône/texte, badges |
| `sm` | 12px | Gap dans une card, listes denses |
| `md` | 16px | Padding card, padding AppShell |
| `lg` | 20px | Entre blocs d'une section |
| `xl` | 32px | Entre sections |

## Radius

| Token | Valeur |
|---|---|
| **défaut** (`--mantine-radius-default`) | **2px** |
| `xs` | 2px |
| `sm` | 4px |
| `md` | 8px |
| `lg` | 16px |
| `xl` | 32px |

Les coins sont **quasi carrés** : composants et cards à 2px (4px max pour les cards). `md`+ réservé aux cas ronds explicites (avatars `xl`, pastilles).

## Breakpoints (mobile-first)

| Token | Valeur |
|---|---|
| `xs` | 36em (576px) |
| `sm` | 48em (768px) |
| `md` | 62em (992px) |
| `lg` | 75em (1200px) |
| `xl` | 88em (1408px) |

```tsx
<SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="md">…</SimpleGrid>
```

## Layout applicatif

- `AppShell` : navbar **250px**, header **60px**, padding `md` ; navbar repliée sous `sm` (burger) — implémenté par `EpitechShell`, voir [components/appshell.md](../components/appshell.md).
- Contenu : `Stack gap="xl"` entre sections, `Stack gap="lg"` dans une section.
- Grilles : `SimpleGrid` / `Grid` Mantine ; cartes KPI en ligne : `SimpleGrid cols={{ base: 2, md: 4 }}`.
