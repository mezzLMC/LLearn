# Iconographie Epitech

> Seul le **set officiel** `assets/icons/` est utilisé (23 pictogrammes « Nouvelle charte »). Pas de bibliothèque d'icônes tierce, pas d'emoji dans l'UI.
> Inventaire complet et variantes exactes : [icons-official.md](./icons-official.md).

## 🎨 Couleur selon le contexte

| Contexte | Variante |
|---|---|
| Fond sombre (défaut dark `#181818` / `#1f1f1f`) | `-blanc` ou `-blanc-<couleur>` (bicolore) |
| Fond clair (`#f4f4f2` / `#ffffff`) | `-bleu` |
| Accent TECH | `-vert` |
| Accent TOGETHER | `-orange` |
| Accent TOMORROW | `-rose` |

Toujours vérifier que la variante existe (ex. pas de `F-orange` ; `calendrier`, `download`, `enveloppe`, `pin`, `tel` n'ont que `-blanc` en blanc).

## 📏 Tailles

| Taille | Pixels | Usage |
|---|---|---|
| Small | 16px | Boutons `sm`, badges, cellules de table |
| Medium | 20–24px | Navbar, header, `ActionIcon` |
| Large | 32px | Cards, mises en avant |
| XL | 48px | États vides |

## 🔧 Utilisation

### Dans un bouton

```tsx
<Button leftSection={<img src={downloadIcon} alt="" width={16} height={16} />}>Télécharger</Button>
```

### Dans la navbar (`EpitechShell`)

```tsx
{ label: 'Planning', href: '/apps/planning', external: true,
  icon: <img src={calendrierIcon} alt="" width={20} height={20} /> }
```

### Icône seule

```tsx
<ActionIcon variant="subtle" aria-label="Fermer">
  <img src={croixIcon} alt="" width={20} height={20} />
</ActionIcon>
```

## 📝 Correspondances courantes

| Besoin | Pictogramme |
|---|---|
| Menu mobile | `burger` |
| Recherche | `search` |
| Fermer / annuler | `croix` (`croix2` pour erreur) |
| Valider / case cochée | `coche` (`coche/ON/`), case vide `coche_off` |
| Suivant / précédent | `droite` / `gauche` |
| Première / dernière page | `droite2` / `gauche2` |
| Lien, action | `fleche` |
| Fichier | `doc` ; téléchargement `download` |
| Utilisateurs | `people` |
| Date | `calendrier` |
| Lieu, campus | `pin` |
| Message, email | `bulle`, `enveloppe` |
| Téléphone | `tel` |
| Progression | `stairs` |
| Média | `frame` |

Besoin non couvert : utiliser un libellé texte, ou demander l'extension du set (ne pas importer d'icônes tierces).

## ♿ Accessibilité

- Décoratif : `alt=""` (ou `aria-hidden`).
- Icône seule interactive : `aria-label` sur le contrôle.
- Ne jamais transmettre une information par la seule couleur de l'icône.
