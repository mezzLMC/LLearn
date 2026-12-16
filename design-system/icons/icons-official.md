# Pictogrammes Officiels Epitech

Set officiel « Nouvelle charte » : **23 pictogrammes** SVG dans `assets/icons/<nom>/` (copie identique dans `design-system/assets/icons/`). Planche récapitulative : `assets/icons/Pictogrammes Nouvelle charte.png`.

## Déclinaisons

| Suffixe | Rendu | Contexte |
|---|---|---|
| `-bleu` | Bleu `#013AFB` | Défaut |
| `-vert` | Vert `#00FF97` | TECH |
| `-orange` | Orange `#FF5F3A` | TOGETHER |
| `-rose` | Rose `#FF1EF7` | TOMORROW |
| `-blanc` | Blanc monochrome | Fond sombre / bleu |
| `-blanc-bleu` / `-blanc-vert` / `-blanc-orange` / `-blanc-rose` | Bicolore blanc + accent | Fond sombre avec accent de pilier |

Deux familles de jeux :
- **Complet** (couleurs + 4 bicolores `-blanc-<couleur>`) : la majorité.
- **Mono** (couleurs + `-blanc`) : `calendrier`, `download`, `enveloppe`, `pin`, `tel`.

## Catalogue (inventaire disque)

| Nom | Description | Usage | Variantes disponibles |
|-----|-------------|-------|------------------------|
| `_` | Underscore | Signature Epitech, fin de titre | bleu, vert, orange, rose, blanc-{bleu,vert,orange,rose} |
| `bulle` | Bulle de dialogue | Communication, chat | bleu, vert, orange, rose, blanc-{bleu,vert,orange,rose} |
| `burger` | Menu hamburger | Navigation mobile | bleu, vert, orange, rose, blanc-{bleu,vert,orange,rose} |
| `calendrier` | Calendrier | Dates, événements | bleu, vert, orange, rose, blanc |
| `coche` | Case à cocher | Validation, formulaires | **ON** (`coche/ON/coche-*`) : bleu, vert, orange, rose, blanc-{bleu,vert,orange,rose} · **OFF** (`coche/coche_off-*`) : bleu, blanc |
| `croix` | Croix simple | Fermeture, annulation | bleu, vert, orange, rose, blanc-{bleu,vert,orange,rose} |
| `croix2` | Croix épaisse | Fermeture, erreur | bleu, vert, orange, rose, blanc-{bleu,vert,orange,rose} |
| `doc` | Document | Fichiers | bleu, vert, orange, rose, blanc-{bleu,vert,orange,rose} |
| `download` | Téléchargement | Actions download | bleu, vert, orange, rose, blanc |
| `droite` | Flèche droite | Navigation | bleu, vert, orange, rose, blanc-{bleu,vert,orange,rose} |
| `droite2` | Double flèche droite | Pagination | bleu, vert, orange, rose, blanc-{bleu,vert,orange,rose} |
| `enveloppe` | Email | Contact, messages | bleu, vert, orange, rose, blanc |
| `F` | Lettre F | Formulaires | bleu, vert, rose, blanc-{bleu,vert,orange,rose} — **pas de `F-orange`** |
| `fleche` | Flèche | Direction, action | bleu, vert, orange, rose, blanc-{bleu,vert,orange,rose} |
| `frame` | Cadre | Conteneurs, photos | bleu, vert, orange, rose, blanc-{bleu,vert,orange,rose} |
| `gauche` | Flèche gauche | Navigation retour | bleu, vert, orange, rose, blanc-{bleu,vert,orange,rose} |
| `gauche2` | Double flèche gauche | Pagination | bleu, vert, orange, rose, blanc-{bleu,vert,orange,rose} |
| `M` | Lettre M | Menu, messages | bleu, vert, orange, rose, blanc-{bleu,vert,orange,rose} |
| `people` | Personnes | Utilisateurs, équipe | bleu, vert, orange, rose, blanc-{bleu,vert,orange,rose} |
| `pin` | Épingle | Localisation, campus | bleu, vert, orange, rose, blanc |
| `search` | Loupe | Recherche | bleu, vert, orange, rose, blanc-{bleu,vert,orange,rose} |
| `stairs` | Escalier | Progression, niveaux | bleu, vert, orange, rose, blanc-{bleu,vert,orange,rose} |
| `tel` | Téléphone | Contact téléphonique | bleu, vert, orange, rose, blanc |

Chemin : `assets/icons/<nom>/<nom>-<variante>.svg` (ex. `assets/icons/search/search-bleu.svg`), sauf `coche` (voir ci-dessus).

## Utilisation (React / Mantine)

```tsx
import searchIcon from '<chemin>/assets/icons/search/search-bleu.svg';

<Button leftSection={<img src={searchIcon} alt="" width={16} height={16} />}>Rechercher</Button>
<ActionIcon variant="subtle" aria-label="Rechercher"><img src={searchIcon} alt="" width={20} /></ActionIcon>
```

Décoratif → `alt=""` ; porteur de sens sans texte → `aria-label` sur le contrôle parent.

## Règles d'Usage

1. **Fond sombre** (`--epitech-page` dark) ou bleu → `-blanc` ou bicolores `-blanc-<couleur>`
2. **Fond clair** → `-bleu` par défaut
3. **Mise en avant TECH** → `-vert`
4. **Mise en avant TOGETHER** → `-orange`
5. **Mise en avant TOMORROW** → `-rose`
6. Respecter 70/30 : bleu/blanc majoritaires, couleurs de pilier en accent

## Tailles Recommandées

- **Small** : 16px (boutons, badges, tables)
- **Medium** : 20–24px (navbar, défaut)
- **Large** : 32px
- **XL** : 48px (états vides)
