# Boutons

> Mantine `Button` / `ActionIcon` avec le thème `epitechTheme` (radius 2px par défaut, primaryColor `blue`). Aucun composant maison : le thème suffit.

## Variantes

| Rôle | Mantine | Usage |
|---|---|---|
| **Primary** | `<Button>` (`variant="filled"`, bleu) | Action principale — une par écran/section |
| **Secondary** | `<Button variant="outline">` | Action secondaire |
| **Light** | `<Button variant="light">` | Action contextuelle (fond teinté `--epitech-accent-tint`) |
| **Ghost** | `<Button variant="subtle">` | Action discrète, barres d'outils |
| **Danger** | `<Button color="red">` (ou `variant="light" color="red"`) | Destructif — confirmer par modal |
| **Success** | `<Button color="green">` | Validation explicite |
| **Pilier** | `<Button variant="light" color={PILLAR_COLOR.tech}>` | Accent ponctuel (règle 70/30) |

```tsx
import { Button, ActionIcon, Group } from '@mantine/core';

<Group>
  <Button>Enregistrer</Button>
  <Button variant="outline">Annuler</Button>
  <Button variant="subtle">Plus d'options</Button>
  <Button color="red" variant="light">Supprimer</Button>
</Group>
```

`green-bright` (`#00ff97`) en `filled` : passer `c="var(--epitech-ink)"` (texte noir) ou utiliser `variant="light"` — le thème n'active pas `autoContrast`.

Texte bleu en dark : les variantes `light`/`subtle`/`outline` utilisent `blue-4` pour le texte, le remplissage `filled` reste `#013afb` (voir [tokens](../tokens.md#mécanisme-daccent)).

## Tailles

`size="xs" | "sm" | "md" (défaut) | "lg" | "xl"` — échelles Mantine. Privilégier `sm` dans les tables et barres d'outils.

## États

```tsx
<Button loading>Envoi…</Button>
<Button disabled>Indisponible</Button>
<Button leftSection={<img src={searchIcon} alt="" width={16} />}>Rechercher</Button>
<ActionIcon variant="subtle" aria-label="Options">…</ActionIcon>
```

Icônes : pictogrammes officiels `assets/icons/` (voir [icons](../icons/README.md)).

## Liens

Bouton de navigation : `<Button component={Link} to="/apps/demo">` (ou `component="a" href=…` pour une navigation pleine page vers un autre SPA).

## Accessibilité

- `<Button>` pour une action, `component="a"`/`Link` pour une navigation.
- `ActionIcon` icône seule : `aria-label` obligatoire.
- Focus visible : ring Mantine conservé (ne pas le supprimer).

Source de vérité des props : `packages/ui/src/` ; vitrine : `pnpm --filter @epitech/ui preview`.
