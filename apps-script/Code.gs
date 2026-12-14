/**
 * Propositions de thèmes — Défis de l'innovation Édurénov
 *
 * Enregistre dans une Google Sheet les thèmes proposés depuis le site des
 * lauréats, et les restitue à l'espace admin protégé par un code.
 *
 * INSTALLATION (une seule fois)
 *  1. Créer une Google Sheet vide (ex. « Propositions de thèmes Édurénov »).
 *  2. Extensions → Apps Script → remplacer tout le contenu par ce fichier.
 *  3. Modifier CODE_ADMIN ci-dessous (code que vous donnerez aux admins).
 *  4. Déployer → Nouveau déploiement → type « Application Web »
 *       - Exécuter en tant que : moi
 *       - Qui a accès         : tout le monde
 *     Autoriser l'accès quand Google le demande.
 *  5. Copier l'URL qui se termine par /exec et la coller dans index.html :
 *       const CONFIG = { SCRIPT_URL: "https://script.google.com/macros/s/…/exec" };
 *
 * Après toute modification de ce fichier : Déployer → Gérer les déploiements
 * → crayon → Version : « Nouvelle version » → Déployer (l'URL ne change pas).
 *
 * Le code admin n'apparaît jamais dans la page publique : il est vérifié ici,
 * côté Google. La feuille elle-même reste privée (ne pas la publier sur le web).
 */

// ─── À MODIFIER ────────────────────────────────────────────────────────
const CODE_ADMIN = 'changez-moi';          // code d'accès à l'espace admin
const ONGLET = 'Propositions';             // onglet créé automatiquement
const MAX_PAR_MINUTE = 30;                 // garde-fou contre les envois en rafale
// ───────────────────────────────────────────────────────────────────────

const ENTETES = ['Horodatage', 'Thème proposé', 'Enjeu', 'Profil', 'Nom',
                 'Organisation', 'E-mail', 'Accepte d\'être recontacté', 'Statut'];
const PROFILS = ['Collectivité', 'Entreprise / start-up', 'Partenaire / financeur', 'Autre'];

function feuille_() {
  const classeur = SpreadsheetApp.getActiveSpreadsheet();
  let f = classeur.getSheetByName(ONGLET);
  if (!f) {
    f = classeur.insertSheet(ONGLET);
    f.appendRow(ENTETES);
    f.setFrozenRows(1);
    f.getRange(1, 1, 1, ENTETES.length).setFontWeight('bold');
    f.setColumnWidth(2, 260); f.setColumnWidth(3, 420);
  }
  return f;
}

function reponse_(objet) {
  return ContentService.createTextOutput(JSON.stringify(objet))
    .setMimeType(ContentService.MimeType.JSON);
}

/** Nettoie un texte : longueur bornée, pas de formule interprétée par Sheets. */
function texte_(v, max) {
  let s = String(v == null ? '' : v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim();
  if (s.length > max) s = s.slice(0, max);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function codeValide_(code) {
  return CODE_ADMIN && CODE_ADMIN !== 'changez-moi' && String(code || '') === CODE_ADMIN;
}

function doPost(e) {
  try {
    const corps = JSON.parse((e.postData && e.postData.contents) || '{}');

    if (corps.action === 'submit') {
      const p = corps.proposition || {};
      if (p.website) return reponse_({ ok: true });            // pot de miel anti-robots
      const titre = texte_(p.titre, 150), enjeu = texte_(p.enjeu, 2000);
      if (titre.length < 3 || enjeu.length < 10) return reponse_({ ok: false, error: 'Champs obligatoires manquants' });
      let email = texte_(p.email, 160);
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) email = '';
      const profil = PROFILS.indexOf(String(p.profil)) >= 0 ? String(p.profil) : '';

      // Limite de débit globale (toutes sources confondues)
      const cache = CacheService.getScriptCache();
      const cle = 'n' + Math.floor(Date.now() / 60000);
      const n = Number(cache.get(cle) || 0);
      if (n >= MAX_PAR_MINUTE) return reponse_({ ok: false, error: 'Trop de propositions, réessayez dans une minute' });
      cache.put(cle, String(n + 1), 120);

      const verrou = LockService.getScriptLock();
      verrou.waitLock(15000);
      try {
        feuille_().appendRow([
          new Date(), titre, enjeu, profil, texte_(p.nom, 100), texte_(p.organisation, 120),
          email, (email && p.recontact) ? 'oui' : 'non', 'Nouveau'
        ]);
      } finally { verrou.releaseLock(); }
      return reponse_({ ok: true });
    }

    if (corps.action === 'list') {
      if (!codeValide_(corps.code)) {
        Utilities.sleep(800);                                    // ralentit les essais au hasard
        return reponse_({ ok: false, error: 'Code incorrect' });
      }
      const lignes = feuille_().getDataRange().getValues().slice(1);
      const propositions = lignes.filter(function (l) { return l[1]; }).map(function (l) {
        const nettoie = function (s) { s = String(s || ''); return s.charAt(0) === "'" ? s.slice(1) : s; };
        return {
          horodatage: l[0] instanceof Date ? l[0].toISOString() : String(l[0]),
          titre: nettoie(l[1]), enjeu: nettoie(l[2]), profil: String(l[3] || ''),
          nom: nettoie(l[4]), organisation: nettoie(l[5]), email: String(l[6] || ''),
          recontact: String(l[7]) === 'oui', statut: String(l[8] || '')
        };
      });
      return reponse_({ ok: true, propositions: propositions });
    }

    return reponse_({ ok: false, error: 'Action inconnue' });
  } catch (err) {
    return reponse_({ ok: false, error: String(err) });
  }
}

/** Test rapide : ouvrir l'URL /exec dans un navigateur doit afficher {"ok":true}. */
function doGet() {
  return reponse_({ ok: true, service: 'Propositions de thèmes Édurénov' });
}
