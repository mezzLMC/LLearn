# Assets Officiels Epitech

## 📁 Structure

```
assets/                       # racine du repo (copie identique : design-system/assets/)
├── logos/                    # 12 fichiers
└── icons/                    # 23 pictogrammes (1 dossier chacun) + planche PNG
    ├── <nom>/<nom>-<variante>.svg
    ├── coche/coche_off-*.svg + coche/ON/coche-*.svg
    └── Pictogrammes Nouvelle charte.png
```

## 🎨 Logos

| Fichier | Description | Usage |
|---------|-------------|-------|
| `epitech-black.svg` | Logo `{EPITECH}` noir | Fond clair |
| `epitech-white.svg` | Logo `{EPITECH}` blanc | Fond sombre (header dark) |
| `monogramme-black.svg` | Monogramme noir | Favicon, icône app (fond clair) |
| `monogramme-white.svg` | Monogramme blanc | Fond sombre |

Dans une app React, préférer le composant `EpitechLogo` de `@epitech/ui`.

### Logos Triptyque (Tech Together Tomorrow)

| Fichier | Contenu | Couleur |
|---------|---------|---------|
| `TECH_TT_BLUE.png` | TECH | Bleu |
| `TECH_TT_WHITE.png` | TECH | Blanc |
| `TOGETHER_TT_BLUE.png` | TOGETHER | Bleu |
| `TOGETHER_TT_WHITE.png` | TOGETHER | Blanc |
| `TOMORROW_TT_BLUE.png` | TOMORROW | Bleu |
| `TOMORROW_TT_WHITE.png` | TOMORROW | Blanc |
| `TECH_TT_FULL_BLUE.png` | Baseline complète `{<TECH TOGETHER TOMORROW>}` sur 3 lignes | Bleu |
| `TECH_TT_FULL_WHITE.png` | Baseline complète `{<TECH TOGETHER TOMORROW>}` sur 3 lignes | Blanc |

## 🎯 Pictogrammes

| Suffixe | Couleur | HEX |
|---------|---------|-----|
| `-bleu` | Bleu Epitech | `#013AFB` |
| `-vert` | Tech | `#00FF97` |
| `-orange` | Together | `#FF5F3A` |
| `-rose` | Tomorrow | `#FF1EF7` |
| `-blanc` | Blanc (mono) | `#FFFFFF` |
| `-blanc-<couleur>` | Bicolore blanc + accent | — |

### Catalogue des icônes

| Dossier | Icône | Jeu |
|---------|-------|-----|
| `_/` | Underscore | complet |
| `bulle/` | Bulle | complet |
| `burger/` | Menu hamburger | complet |
| `calendrier/` | Calendrier | mono (`-blanc`) |
| `coche/` | Case à cocher | `ON/` complet + `coche_off-bleu`, `coche_off-blanc` |
| `croix/` | Croix | complet |
| `croix2/` | Croix épaisse | complet |
| `doc/` | Document | complet |
| `download/` | Téléchargement | mono (`-blanc`) |
| `droite/` | Flèche droite | complet |
| `droite2/` | Double flèche droite | complet |
| `enveloppe/` | Email | mono (`-blanc`) |
| `F/` | Lettre F | complet **sans `-orange`** |
| `fleche/` | Flèche | complet |
| `frame/` | Cadre | complet |
| `gauche/` | Flèche gauche | complet |
| `gauche2/` | Double flèche gauche | complet |
| `M/` | Lettre M | complet |
| `people/` | Personnes | complet |
| `pin/` | Épingle | mono (`-blanc`) |
| `search/` | Loupe | complet |
| `stairs/` | Escalier | complet |
| `tel/` | Téléphone | mono (`-blanc`) |

« complet » = bleu, vert, orange, rose + `blanc-{bleu,vert,orange,rose}` ; « mono » = bleu, vert, orange, rose + `blanc`. Détail : [icons-official.md](../icons/icons-official.md).

## 💻 Utilisation

```tsx
import logo from '<chemin>/assets/logos/epitech-white.svg';

<img src={logo} alt="Epitech" height={24} />
```

## ⚠️ Règles d'usage

1. **Ne jamais déformer** les logos (conserver les proportions)
2. **Zone de protection** : laisser un espace autour du logo
3. **Contraste** : version blanche sur fond sombre, noire/bleue sur fond clair
4. **Taille minimum** : 16px pour les pictogrammes, 100px de large pour les logos
5. Ne pas déplacer ni renommer les fichiers (chemins référencés par le code)
