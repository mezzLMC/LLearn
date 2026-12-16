# Avatars

> Mantine `Avatar` / `Avatar.Group`. Couleurs de marque uniquement — **aucun gradient**.

## Variantes

```tsx
import { Avatar } from '@mantine/core';

<Avatar src={photoUrl} alt="Jeanne Dupont" />            {/* image */}
<Avatar name="Jeanne Dupont" color="initials" />         {/* initiales */}
<Avatar color="blue" />                                  {/* placeholder */}
```

`color="initials"` choisit une couleur déterministe ; pour rester dans la charte, restreindre via `allowedInitialsColors={['blue', 'green-bright', 'orange', 'pink', 'blue-secondary']}`.

## Tailles

`size="xs" (16) | "sm" (26) | "md" (38, défaut) | "lg" (56) | "xl" (84)` ou valeur numérique. Header `EpitechShell` : `size={32}`, `color="blue"`, `variant="filled"`, rond, initiales de `user.displayName`.

## Forme

- Personnes : `radius="xl"` (rond).
- Projets / modules (logo) : radius par défaut 2px (carré).

## Groupe

```tsx
<Avatar.Group>
  <Avatar name="A B" color="initials" />
  <Avatar name="C D" color="initials" />
  <Avatar>+5</Avatar>
</Avatar.Group>
```

## Avec statut

```tsx
<Indicator color="green" position="bottom-end" size={10} offset={4} withBorder>
  <Avatar name="Jeanne Dupont" color="initials" />
</Indicator>
```

## Accessibilité

- `alt` descriptif sur les images ; initiales : `name` fournit le libellé.
- Groupe : `aria-label` sur le conteneur décrivant le nombre de personnes.

Source de vérité des props : `packages/ui/src/` ; vitrine : `pnpm --filter @epitech/ui preview`.
