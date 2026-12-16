# Couleurs Epitech

> Le thème réel est un thème **Mantine** custom (palettes redéfinies + tokens sémantiques `--epitech-*`).
> Valeurs détaillées : [`../tokens.md`](../tokens.md) · CSS de référence : [`tokens.css`](./tokens.css) · implémentation : `packages/ui/src/theme.ts`.

## Les 3 piliers

```
<TECH TOGETHER TOMORROW>
```

| Pilier | Palette Mantine | HEX | Signification |
|---|---|---|---|
| **TECH** | `green-bright` | `#00FF97` | Innovation, technologie, code |
| **TOGETHER** | `orange` | `#FF5F3A` | Collaboration, communauté |
| **TOMORROW** | `pink` | `#FF1EF7` | Vision, créativité, futur |
| (marque) | `blue` — primaryColor | `#013AFB` | Bleu Epitech |

### Règle 70/30

- **Bleu `#013AFB` : minimum 70 %** de l'espace colorimétrique (actions principales, liens, accents par défaut).
- **Couleurs des piliers : maximum 30 %** — accents ponctuels (barre de titre, chiffres KPI, labels `LABEL_`, badges).
- Underscore `_` final : bleu par défaut, vert/orange/rose selon le pilier.

## Palettes Mantine

Chaque palette custom a 10 nuances ; la **nuance 6 est la valeur filled** (celle utilisée par `color="..."`).

| Palette | Nuance 6 | Usage |
|---|---|---|
| `blue` | `#013afb` | Primaire |
| `green-bright` | `#00ff97` | TECH |
| `orange` | `#ff5f3a` | TOGETHER, avertissement |
| `pink` | `#ff1ef7` | TOMORROW |
| `green` | `#00c475` | Succès (OK, actif) |
| `red` (stock) | `#fa5252` | Erreur (KO) |
| `blue-secondary` | `#809dfd` | Pastel, graphiques |
| `orange-secondary` | `#ffb29f` | Pastel |
| `green-secondary` | `#a6ffcc` | Pastel |
| `pink-secondary` | `#ff98fc` | Pastel |

```tsx
<Button>Valider</Button>                          {/* blue (primaryColor) */}
<Badge color="green-bright" variant="light">TECH</Badge>
<Text c="orange">Attention</Text>
```

Avec `@epitech/ui`, préférer le type `Pillar` et `PILLAR_COLOR[pillar]` plutôt que des noms de couleurs en dur. Valeurs brutes : `EPITECH_COLORS` ; palettes 10 nuances : `epitechPalette(hex)`.

### Règle du bleu en dark mode

Les **remplissages** bleus (boutons, badges `filled`, barres) utilisent `#013afb` ; le **texte** bleu en dark utilise **`blue-4`** (`#013afb` manque de contraste sur `#181818`). `--mantine-color-blue-light-color` vaut `var(--mantine-color-blue-4)` en dark, donc les variantes `light`/`subtle` et les composants `@epitech/ui` le font d'office ; pour du texte libre : `c="blue.4"`, jamais `c="blue"`.

## Statuts sémantiques

| Statut | Couleur | Exemple |
|---|---|---|
| Succès / OK / ACTIVE | `green` | `<Badge color="green">` |
| Info / IN PROGRESS | `blue` | `<Badge color="blue">` |
| Avertissement | `orange` | `<Alert color="orange">` |
| Erreur / KO | `red` | `<Alert color="red">` |
| Neutre / COMPLETED / N/A | `gray` | `<Badge color="gray">` |

## Neutres et schémas

Dark par défaut (`data-mantine-color-scheme="dark"`), light en option :

| Token | Dark | Light |
|---|---|---|
| `--epitech-page` | `#181818` | `#f4f4f2` |
| `--epitech-surface` | `#1f1f1f` | `#ffffff` |
| `--epitech-surface-strong` | `#141414` | `#ffffff` |
| `--epitech-border` | `rgba(255,255,255,.10)` | `rgba(24,24,24,.14)` |
| `--epitech-muted` | `rgba(255,255,255,.55)` | `rgba(24,24,24,.65)` |
| `--epitech-muted-strong` | `rgba(255,255,255,.88)` | `rgba(24,24,24,.92)` |
| `--epitech-ink` | `#141414` | `#181818` |

Texte `#c9c9c9` dark / `#181818` light (`--mantine-color-text`) ; body = `--epitech-page` ; `dimmed` = `--epitech-muted`.

## Variantes « light » et accent

Les fonds teintés (`variant="light"`) ne sont pas des nuances fixes mais un mélange :

```css
background: color-mix(in srgb, var(--mantine-color-orange-filled) var(--epitech-accent-tint), transparent);
/* --epitech-accent-tint : 14 % dark / 12 % light ; -hover : 20 % / 18 % */
```

Texte des variantes `light` (`--mantine-color-<c>-light-color`) : en dark, la couleur filled (sauf bleu → `blue-4`) ; en light, couleur assombrie en oklch : `l = min(l, .44)`, `c = c * min(l, .44) / max(l, .001)` (`--epitech-accent-label-l` / `--epitech-accent-label-c`).

## Contraste

- Texte de pilier sur `--epitech-page` dark : OK pour labels et chiffres (≥ 3:1 en grand corps) ; ne pas écrire de paragraphes en vert/rose.
- Sur fond plein `green-bright`, texte `--epitech-ink` (noir), jamais blanc.
- Viser AA (4.5:1) pour tout texte courant.
