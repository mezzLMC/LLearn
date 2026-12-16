# Epitech Design System

> Auto-merged by epitech-init

# Epitech Design System - Instructions Claude/OMP

## Contexte

Tu développes des interfaces pour l'écosystème Epitech. Toutes les UI doivent suivre le Design System documenté dans ce repository.

## 🎯 Baseline Officielle

```
<TECH TOGETHER TOMORROW>
```

## 🎨 Les 3 Piliers

| Pilier | Couleur | Signification |
|--------|---------|---------------|
| **TECH** | `#00FF97` (vert) | Innovation, technologie, code |
| **TOGETHER** | `#FF5F3A` (orange) | Collaboration, communauté, équipe |
| **TOMORROW** | `#FF1EF7` (rose) | Vision, créativité, futur |

## Ressources Principales

```
design-system/
├── assets/               # Logos et pictogrammes officiels
├── colors/README.md      # Palette complète
├── typography/README.md  # Polices et conventions
├── spacing/README.md     # Grille et espacement
├── components/           # Composants UI
│   ├── buttons.md
│   ├── cards.md
│   ├── badges.md
│   ├── sidebar.md
│   ├── avatars.md
│   └── tables.md
└── icons/                # Documentation iconographie
```

## Règles Essentielles

### Couleurs

```css
/* Couleur principale (70% minimum) */
--epi-blue: #013AFB;        /* Bleu Epitech */

/* Couleurs secondaires (30% maximum) */
--epi-tech: #00FF97;        /* Vert - Tech/Innovation */
--epi-together: #FF5F3A;    /* Orange - Collaboration */
--epi-tomorrow: #FF1EF7;    /* Rose - Créativité/Vision */

/* Neutres */
--epi-drift: #F2F4F8;       /* Fond clair */
--epi-black: #181818;       /* Noir */

/* Pixels */
--epi-pixel-opacity: 0.5;   /* Blocs pixels à 50% opacité */
```

### Règle 70/30
> **Bleu minimum 70%** de l'espace colorimétrique
> **Couleurs secondaires maximum 30%**

### Typographie

- **Titres** : `Anton`, uppercase, avec underscore `_` final (couleur selon pilier)
- **Corps** : `IBM Plex Sans` (toutes graisses)
- **Code/Tech/Baseline** : `Space Mono`
- **Sections** : Chevrons `< SECTION />`

### Blocs Pixels

Éléments visuels carrés/rectangulaires superposés à **50% opacité**.

### Composants

Toujours consulter `design-system/components/` avant de créer un élément UI.

#### Boutons
```html
<button class="epi-btn epi-btn-primary">Primary</button>
<button class="epi-btn epi-btn-secondary">Secondary</button>
```

#### Cards
```html
<div class="epi-card">
  <h3 class="epi-card-title">Titre<span class="epi-underscore">_</span></h3>
</div>
```

#### Badges (piliers)
```html
<span class="epi-badge epi-badge-tech">TECH</span>
<span class="epi-badge epi-badge-together">TOGETHER</span>
<span class="epi-badge epi-badge-tomorrow">TOMORROW</span>
```

### Patterns

1. **Layout** : Sidebar 240px + Main content
2. **Dark mode** : Défaut, light en option
3. **Spacing** : Base 4px, utiliser tokens
4. **Border radius** : 8px cards, 4-6px boutons

## Checklist Avant Commit

- [ ] Couleurs : tokens CSS utilisés (bleu #013AFB principal)
- [ ] Règle 70/30 respectée
- [ ] Typo : Anton titres, IBM Plex Sans corps, Space Mono code
- [ ] Conventions respectées (underscore `_`, chevrons `< />`)
- [ ] Composants : documentation consultée
- [ ] Accessibilité : contrastes AA, focus visible
- [ ] Responsive : mobile-first

## Questions Fréquentes

**Q: Quelle couleur pour l'underscore ?**
R: Selon le contexte — bleu par défaut, vert pour tech, orange pour together, rose pour tomorrow.

**Q: Nouvelle couleur non documentée ?**
R: Utiliser les tokens existants ou demander extension du design system.

**Q: Composant non existant ?**
R: Créer en suivant les patterns existants, documenter dans `components/`.

**Q: Mode light vs dark ?**
R: Développer en dark mode, tester en light mode.

---

# Original Content

Le but de ce projet est de créer une app web front-end (viteJS, React, TypeScript).
L'app a pour but d'aider des étudiants en C et des étudiants en Typescript à comprendre les listes chainéees et leurs implementation en code.
l'app doit fournir des support d'explication, des examples avec de la motion, mais egalement une facon interactif d'écrire du code qui serait traduit en un support visuel
Utilise le design system EPITECH (`design-system/` et le paquet `@epitech/ui`) pour créer les composants de l'app.

## Cadrage (2026-12-16)

### Structures, par priorité
1. Liste simplement chaînée
2. Liste doublement chaînée
3. Liste circulaire

### Code interactif
- Niveau 1 : l'étudiant enchaîne des appels à des fonctions fournies (`push`, `pop`, `insert`) et observe le visuel. Ce niveau sort en premier.
- Niveau 2 : l'étudiant réécrit ces fonctions avec des briques fournies (`create_node`, `free_node`) et un sous-ensemble de C et de TypeScript, interprété dans le navigateur.

### Pratique
Des exercices vérifiés automatiquement, et un bac à sable libre.

### Langue
Interface bilingue français / anglais. Le code reste en anglais.

### Technique
- Workspace pnpm. Le paquet `@epitech/ui` est dans `packages/ui`.
- Dépôt Git local uniquement, rien n'est publié.
