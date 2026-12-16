# Badges

> Mantine `Badge` (radius 2px par défaut, uppercase). Couleurs exclusivement issues des palettes du thème.

## Badges de pilier — `PillarBadge`

```tsx
import { PillarBadge } from '@epitech/ui';

<PillarBadge pillar="tech" />                  {/* TECH — green-bright, variant light, Space Mono */}
<PillarBadge pillar="together" />              {/* TOGETHER — orange */}
<PillarBadge pillar="tomorrow" />              {/* TOMORROW — pink */}
<PillarBadge pillar="blue" />                  {/* EPITECH — blue */}
<PillarBadge pillar="tech">IA</PillarBadge>    {/* children remplace le libellé par défaut (PILLAR_LABEL) */}
```

## Badges de statut

| Statut | Mantine |
|---|---|
| ACTIVE | `<Badge color="green" variant="outline">` |
| IN PROGRESS | `<Badge color="blue" variant="outline">` |
| COMPLETED | `<Badge color="gray" variant="outline">` |
| FAILED | `<Badge color="red" variant="light">` |

## Badges de catégorie

| Catégorie | Mantine |
|---|---|
| SOLUTION | `<Badge color="green-bright">` |
| TECHNICAL | `<Badge color="blue">` |
| ENTREPRENEURSHIP | `<Badge color="pink">` |
| EIP | `<Badge color="blue" fw={700}>` |

## Compteur

```tsx
<Badge color="red" size="sm" circle>5</Badge>
<Indicator color="red" size={8}><ActionIcon aria-label="Notifications">…</ActionIcon></Indicator>
```

## Avec icône

```tsx
<Badge color="green" variant="light" leftSection={<img src={cocheIcon} alt="" width={12} />}>PRÊT</Badge>
```

## Badges de table (OK / KO / N/A)

| Valeur | Mantine |
|---|---|
| OK | `<Badge color="green" variant="light" miw={48}>OK</Badge>` |
| KO | `<Badge color="red" variant="light" miw={48}>KO</Badge>` |
| N/A | `<Badge color="gray" variant="light" miw={48}>N/A</Badge>` |

Les fonds `light` utilisent `--epitech-accent-tint` (color-mix), voir [tokens](../tokens.md).

## Tailles

`size="xs" | "sm" | "md" (défaut) | "lg"`.

Source de vérité des props : `packages/ui/src/` ; vitrine : `pnpm --filter @epitech/ui preview`.
