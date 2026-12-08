# Défis de l'innovation Édurénov #2 – Lauréats 2026

Page de présentation des 15 lauréats et des 8 trophées des Défis de l'innovation Édurénov (saison 2), pour la remise des prix du 15 décembre 2026 au Hub des Territoires.

Site statique : un seul fichier `index.html` et un dossier `assets/` (logos). Aucune installation ni compilation.
La page s'adapte au téléphone, à la tablette et à l'ordinateur, en thème clair comme sombre.

## Mise en ligne avec GitHub Pages

1. Sur github.com, créer un dépôt **public** (par exemple `edurenov-laureats`).
2. Sur la page du dépôt, cliquer **Add file → Upload files** et glisser le **contenu** de ce dossier : `index.html`, le dossier `assets/`, `.nojekyll` et ce `README.md`. Valider avec **Commit changes**.
3. Aller dans **Settings → Pages**. Dans *Build and deployment*, choisir **Source : Deploy from a branch**, puis la branche **main** et le dossier **/ (root)**. Cliquer **Save**.
4. Après une à deux minutes, le site est en ligne à l'adresse :
   `https://<votre-compte>.github.io/edurenov-laureats/`

> Le fichier `.nojekyll` peut être masqué par votre ordinateur (il commence par un point). S'il n'est pas envoyé, le site fonctionne quand même.

## Modifier le contenu

Toutes les données sont en bas de `index.html`, dans le tableau `const L = [ ... ]` :
une entrée par lauréat (`co` société, `sol` solution, `s` description de la solution, `c` description de l'entreprise, `who` contact, `mail`, `site`, `trophy`).
Les valeurs possibles de `trophy` sont `"impact"`, `"deploy"`, `"innov"`, `"coeur"` ou `null`.

Pour changer un logo, remplacer le fichier correspondant dans `assets/` en gardant le même nom.

Pour rendre la page invisible des moteurs de recherche, ajouter dans le `<head>` :
`<meta name="robots" content="noindex">`
