# Défis de l'innovation Édurénov – Les lauréats

Application web des lauréats des Défis de l'innovation Édurénov (Défis #2 puis Défis #1), avec un espace pour proposer les thèmes des prochains défis.

- **Navigation façon application** : barre d'onglets fixe en bas sur téléphone (Accueil, Palmarès, Lauréats, Proposer), onglets en haut sur ordinateur. Les fiches s'ouvrent dans un panneau glissant (on le ferme en glissant vers le bas, avec la croix ou avec le bouton retour du téléphone).
- **Proposer un thème** : formulaire ouvert à tous (onglet « Proposer »).
- **Espace admin** : `https://impulsepartners.github.io/Evenement-du-15-12-Laureat-Edurenov/#admin` — accessible avec le code administrateur, il liste les propositions, permet de les rechercher et de les exporter en CSV.

Site statique (`index.html` + `assets/`), aucune compilation.

## 1. Mettre le site à jour sur GitHub

Dans le dépôt : **Add file → Upload files**, glisser `index.html`, le dossier `assets`, le dossier `apps-script`, `.nojekyll` et ce `README.md`, puis **Commit changes**.

## 2. Brancher le stockage des propositions (une seule fois, 10 minutes)

Tant que cette étape n'est pas faite, le site fonctionne en **mode démonstration** : les propositions restent dans le navigateur de la personne qui les saisit, et le code admin de démonstration est `demo`.

1. Créer une **Google Sheet** vide, par exemple « Propositions de thèmes Édurénov ». Elle reste privée.
2. Dans la feuille : **Extensions → Apps Script**. Remplacer tout le contenu par celui de `apps-script/Code.gs`.
3. En haut du script, remplacer `changez-moi` par le **code administrateur** de votre choix.
4. **Déployer → Nouveau déploiement** → type **Application Web** :
   - Exécuter en tant que : **moi**
   - Qui a accès : **tout le monde**
   Valider, puis autoriser l'accès quand Google le demande.
5. Copier l'**URL de l'application Web** (elle se termine par `/exec`).
6. Dans `index.html`, chercher `SCRIPT_URL: ""` et coller l'URL entre les guillemets :
   `SCRIPT_URL: "https://script.google.com/macros/s/…/exec"`
7. Renvoyer `index.html` sur GitHub (étape 1).

Test : ouvrir l'URL `/exec` dans un navigateur doit afficher `{"ok":true,…}`. Puis envoyer une proposition depuis le site : une ligne apparaît dans l'onglet **Propositions** de la feuille.

Le code administrateur n'est jamais écrit dans la page publique : il est vérifié par le script Google. Pour le changer, modifier `CODE_ADMIN` dans le script puis **Déployer → Gérer les déploiements → crayon → Nouvelle version**.

La Google Sheet est aussi un espace admin à part entière : vous pouvez y trier les propositions et utiliser la colonne **Statut**.

## 3. Modifier les lauréats

Les données sont dans le `<script>` de `index.html` : `SESSIONS`, `DEFIS`, `L2` (Défis #2) et `L1` (Défis #1).
Pour changer un logo, remplacer le fichier dans `assets/` (ou `assets/s1/`) en gardant le même nom.
