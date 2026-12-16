# Patterns et Layouts Epitech

> Structures de page et bonnes pratiques UX pour les applications Epitech, exprimées en Mantine + `@epitech/ui`.
> Signatures visuelles détaillées : [visual-signatures.md](./visual-signatures.md).

## 🎯 Baseline Officielle

```
<TECH TOGETHER TOMORROW>
```

## 🎨 Les 3 Piliers

| Pilier | Couleur | Usage dans les layouts |
|--------|---------|------------------------|
| **TECH** | `#00FF97` | Sections techniques, code, innovation |
| **TOGETHER** | `#FF5F3A` | Espaces collaboratifs, communauté |
| **TOMORROW** | `#FF1EF7` | Projets futurs, créativité |

## 📏 Règle Colorimétrique 70/30

- **Bleu Epitech** `#013AFB` : minimum 70% de l'espace
- **Couleurs secondaires** : maximum 30% (vert, orange, rose)

## ✏️ Typographie dans les Layouts

- **Headings** : IBM Plex Sans 700 (`Title`)
- **Titres de section décorés** : Anton uppercase via `SectionTitle` (barre colorée + ligne + pixels)
- **Chiffres KPI** : Anton 40px via `KpiStat`
- **Labels décoratifs** `LABEL_` : Space Mono via `MonoLabel`
- **Corps** : IBM Plex Sans

## 🟦 Blocs Pixels

Éléments visuels carrés/rectangulaires superposés à **50% opacité** (`PixelBlocks`).
Utilisés en décor (hero, fin de titre, page de connexion), jamais derrière du texte courant.

## 📐 Layouts Standards

Toutes les pages vivent dans `EpitechShell` (AppShell : navbar **250px**, header **60px**, padding `md`). Voir [appshell.md](../components/appshell.md).

### 1. Layout Sidebar + Main

Le layout le plus courant pour les applications de gestion.

```
┌─────────────────────────────────────────────────────────┐
│ {EPITECH}        [Recherche]              (A) Nom   60px│  header — --epitech-surface-strong
├──────────┬──────────────────────────────────────────────┤
│          │                                              │
│ NAVBAR   │              MAIN CONTENT                    │
│  250px   │              --epitech-page                  │
│          │                                              │
│ < NAV /> │  ▌TITLE ─────────────── ▪ ▪ ▪                │
│ - Item   │  ┌────────────────────────────────────────┐  │
│ - Item   │  │ Cards / Tables / Content               │  │
│          │  └────────────────────────────────────────┘  │
│          │                                              │
└──────────┴──────────────────────────────────────────────┘
```

```tsx
<EpitechShell nav={nav} user={user} linkComponent={Link}>
  <Stack gap="xl">…</Stack>
</EpitechShell>
```

### 2. Layout Dashboard

Pour les tableaux de bord avec cartes statistiques.

```
┌─────────────────────────────────────────────────────────┐
│ ▌DASHBOARD ────────────────────────────────── [Filters] │
├───────────┬───────────┬───────────┬───────────┬─────────┤
│ 12        │ 87 %      │ 3         │ 41        │ 5       │  KpiStat (Anton 40px)
│ LABEL_    │ LABEL_    │ LABEL_    │ LABEL_    │ LABEL_  │
├───────────┴───────────┴───────────┴───────────┴─────────┤
│                                                         │
│  ┌─────────────────────┐  ┌─────────────────────────┐   │
│  │ SegmentedProgress   │  │ Activity / CardLink →    │   │
│  │                     │  │                          │   │
│  └─────────────────────┘  └─────────────────────────┘   │
│                                                         │
│  ┌───────────────────────────────────────────────────┐  │
│  │ EpitechTable                                      │  │
│  └───────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

`SectionTitle` + `SimpleGrid cols={{ base: 2, md: 5 }}` de `Card` > `KpiStat`, puis `Grid` (8/4) et `EpitechTable`.

### 3. Layout Liste / Détail

Pour la navigation liste → détail (projets, profils).

```
┌─────────────────────────────────────────────────────────┐
│ ▌PROJECTS ─────────────────────────────── [Search] [+]  │
├─────────────────────────────────────────────────────────┤
│ ┌────────────┐ ┌────────────┐ ┌────────────┐            │
│ │ Card 1   → │ │ Card 2   → │ │ Card 3   → │ ...        │
│ └────────────┘ └────────────┘ └────────────┘            │
│ ┌────────────┐ ┌────────────┐ ┌────────────┐            │
│ │ Card 4   → │ │ Card 5   → │ │ Card 6   → │            │
│ └────────────┘ └────────────┘ └────────────┘            │
│                                                         │
│                    [ Load More ]                        │
└─────────────────────────────────────────────────────────┘
```

`SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }}` de `CardLink` ; `Button variant="outline"` pour « Charger plus » ou `Pagination`.

### 4. Layout Profil

Pour les pages de détail utilisateur/projet.

```
┌─────────────────────────────────────────────────────────┐
│ ┌───────────────────────────────────────────────────┐   │
│ │ [Avatar] Nom Prénom            [Badge] [Actions]  │   │
│ │          Meta info                                │   │
│ └───────────────────────────────────────────────────┘   │
│                                                         │
│ ┌───────────────────────────────┐ ┌─────────────────┐   │
│ │ ▌SECTION 1 ─────────          │ │ Notes           │   │
│ │ Content...                    │ │ Stats           │   │
│ ├───────────────────────────────┤ │ Actions         │   │
│ │ ▌SECTION 2 ─────────          │ └─────────────────┘   │
│ │ Content...                    │                       │
│ └───────────────────────────────┘                       │
└─────────────────────────────────────────────────────────┘
```

`Card` d'en-tête (`Avatar size="lg"`, `Title order={2}`, `Badge`), puis `Grid` (`span={{ base: 12, md: 8 }}` / `4`).

## 🔄 Patterns de Navigation

| Besoin | Mantine / `@epitech/ui` |
|---|---|
| Navigation principale | `EpitechShell` (`nav`) — voir [sidebar.md](../components/sidebar.md) |
| Fil d'Ariane | `Breadcrumbs` (séparateur `/`, dernier élément non lien) |
| Onglets | `Tabs` (variant par défaut, couleur `blue`) |
| Navigation portail ↔ module | items `external: true` (rechargement pleine page) |

```tsx
<Breadcrumbs>
  <Anchor component={Link} to="/">Accueil</Anchor>
  <Anchor component={Link} to="/projects">Projets</Anchor>
  <Text>Projet Alpha</Text>
</Breadcrumbs>
```

## 📋 Patterns de Formulaire

```tsx
<form onSubmit={form.onSubmit(save)}>
  <Stack gap="lg">
    <SectionTitle>Informations</SectionTitle>
    <SimpleGrid cols={{ base: 1, sm: 2 }}>
      <TextInput label="Prénom" {...form.getInputProps('firstName')} />
      <TextInput label="Nom" {...form.getInputProps('lastName')} />
    </SimpleGrid>
    <Group justify="flex-end">
      <Button variant="outline">Annuler</Button>
      <Button type="submit">Enregistrer</Button>
    </Group>
  </Stack>
</form>
```

Validation : `@mantine/form` ; erreurs sous le champ (`error`), jamais en alerte globale seule.

## 🔔 Patterns de Feedback

| État | Rendu |
|---|---|
| Vide | `Stack align="center"` : pictogramme officiel (ex. `doc-bleu.svg`), `Title order={4}`, `Text c="dimmed"`, `Button` d'action |
| Chargement | `Loader` centré ou `Skeleton` à la forme du contenu |
| Erreur | `Alert color="red"` avec titre + `Button variant="light"` « Réessayer » |
| Succès ponctuel | `notifications.show({ color: 'green', … })` (`@mantine/notifications`) |

Pas d'emoji dans l'UI : pictogrammes de `assets/icons/`.

## 📱 Responsive

Mobile-first, breakpoints Mantine : `xs` 36em · `sm` 48em · `md` 62em · `lg` 75em · `xl` 88em.

- Navbar repliée sous `sm`, ouverte par le burger du header (géré par `EpitechShell`).
- Grilles : props responsives (`cols={{ base: 1, sm: 2, lg: 3 }}`).
- Tables : `EpitechTable.ScrollContainer` ou bascule en cards sous `sm`.

## ♿ Accessibilité

- Ordre de tabulation logique ; focus visible (ring Mantine conservé).
- `aria-label` sur toute `ActionIcon` ; `aria-hidden` sur les pictogrammes décoratifs (`PixelBlocks` l'applique déjà).
- Navigation : `EpitechShell` expose une `nav` étiquetée.
- Contraste : texte normal 4.5:1, texte large (18px+) 3:1, éléments UI 3:1.
