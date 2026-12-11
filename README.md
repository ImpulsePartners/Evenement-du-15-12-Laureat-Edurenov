# Défis de l'innovation Édurénov – Les lauréats

Site des lauréats des Défis de l'innovation Édurénov : Défis #2 (gestion de l'eau, outils d'aide à la décision) puis Défis #1 (rénovation responsable, confort d'été), avec les 16 trophées.

Site statique : `index.html` + dossier `assets/` (logos). Aucune installation, aucune compilation.
Compatible téléphone, tablette et ordinateur, en thème clair comme sombre.

En ligne : https://impulsepartners.github.io/EduRenov-Laureats/

## Mettre à jour le dépôt GitHub

1. Ouvrir le dépôt `EduRenov-Laureats` sur github.com.
2. **Add file → Upload files**, puis glisser le **contenu** de ce dossier : `index.html`, le dossier `assets`, `.nojekyll` et `README.md`.
   L'ancien `index.html` est remplacé automatiquement.
3. **Commit changes**. Le site se met à jour en une à deux minutes (Settings → Pages doit rester sur la branche `main`, dossier `/ (root)`).

## Modifier le contenu

Tout est dans le `<script>` en bas de `index.html` :

- `SESSIONS` : l'ordre des sessions affichées (la plus récente en premier).
- `DEFIS` : nom et couleur de chaque défi.
- `L2` (Défis #2) et `L1` (Défis #1) : une entrée par lauréat —
  `co` société, `sol` solution, `s` description de la solution, `c` description de l'entreprise,
  `rex` retour d'expérience (facultatif), `who` contact, `mail` (une ou plusieurs adresses), `site`, `logo`,
  `trophy` : `"impact"`, `"deploy"`, `"innov"`, `"coeur"` ou `null`.

Pour ajouter une session 3 : ajouter une ligne dans `SESSIONS` (en premier), ses défis dans `DEFIS`, un tableau `L3`, puis `const ALL = [...L3, ...L2, ...L1];`.

Pour changer un logo, remplacer le fichier dans `assets/` (ou `assets/s1/`) en gardant le même nom.
