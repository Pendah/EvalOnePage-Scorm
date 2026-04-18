/**
 * Service SCORM basé sur scormdriver.js
 *
 * Enveloppe les fonctions globales de scormdriver.js dans une API moderne.
 * scormdriver.js doit être chargé en tant que <script> avant ce code.
 *
 * Modes d'entrée retournés par GetEntryMode() :
 *   1 = ENTRY_REVIEW     → déjà complété, lecture seule
 *   2 = ENTRY_FIRST_TIME → première tentative
 *   3 = ENTRY_RESUME     → reprise d'une session interrompue
 */

const ENTRY_REVIEW     = 1;
const ENTRY_FIRST_TIME = 2;
const ENTRY_RESUME     = 3;

class ScormDriverService {
  constructor() {
    this._ready = false;
  }

  // ─── Initialisation ───────────────────────────────────────────────────────

  /**
   * Initialise la connexion LMS.
   * Résout à true si un LMS est trouvé, false en mode autonome.
   */
  initialize() {
    return new Promise((resolve) => {
      if (typeof window.Start !== 'function') {
        console.warn('[SCORM] scormdriver.js non chargé – mode autonome');
        this._ready = true;
        resolve(false);
        return;
      }

      // Timeout de sécurité (5 s) au cas où le LMS ne répond pas
      const timeout = setTimeout(() => {
        if (!this._ready) {
          console.warn('[SCORM] Timeout d\'initialisation – mode autonome');
          this._ready = true;
          resolve(false);
        }
      }, 5000);

      // Override du callback appelé par scormdriver quand le LMS répond
      window.LoadContent = () => {
        clearTimeout(timeout);
        this._ready = true;
        const loaded = typeof window.IsLoaded === 'function' && window.IsLoaded();
        console.log('[SCORM] Initialisé, LMS présent :', loaded);
        resolve(loaded);
      };

      try {
        window.Start();
      } catch (e) {
        clearTimeout(timeout);
        console.warn('[SCORM] Erreur au démarrage, mode autonome:', e.message);
        this._ready = true;
        resolve(false);
      }
    });
  }

  // ─── Helpers internes ─────────────────────────────────────────────────────

  _isLoaded() {
    return typeof window.IsLoaded === 'function' && window.IsLoaded();
  }

  _call(fn, fallback, ...args) {
    if (!this._isLoaded()) return fallback;
    try {
      return window[fn](...args);
    } catch (e) {
      console.error(`[SCORM] Erreur ${fn}:`, e);
      return fallback;
    }
  }

  // ─── Informations apprenant ───────────────────────────────────────────────

  getStudentName() {
    const name = this._call('GetStudentName', '');
    return name || 'Apprenant';
  }

  // ─── Mode d'entrée ────────────────────────────────────────────────────────

  /** Retourne 1 (review), 2 (first time) ou 3 (resume). */
  getEntryMode() {
    return this._call('GetEntryMode', ENTRY_FIRST_TIME);
  }

  isReviewMode()  { return this.getEntryMode() === ENTRY_REVIEW; }
  isResumeMode()  { return this.getEntryMode() === ENTRY_RESUME; }

  // ─── Données suspendues ───────────────────────────────────────────────────

  /**
   * Charge les données sauvegardées depuis le LMS.
   * Retourne un objet JSON ou null.
   */
  loadSuspendData() {
    if (!this._isLoaded()) return null;
    try {
      const raw = window.GetDataChunk();
      if (!raw || raw === '') return null;
      return JSON.parse(raw);
    } catch (e) {
      console.error('[SCORM] Erreur lecture données:', e);
      return null;
    }
  }

  /**
   * Sauvegarde les données en cours (auto-save pendant la saisie).
   */
  saveSuspendData(data) {
    if (!this._isLoaded()) {
      console.log('[SCORM] Mode autonome – sauvegarde simulée');
      return true;
    }
    try {
      const result = window.SetDataChunk(JSON.stringify(data));
      window.CommitData();
      return result;
    } catch (e) {
      console.error('[SCORM] Erreur sauvegarde:', e);
      return false;
    }
  }

  // ─── Score ────────────────────────────────────────────────────────────────

  /**
   * Récupère le score précédemment enregistré dans le LMS.
   * Retourne un nombre ou null.
   */
  getScore() {
    if (!this._isLoaded()) return null;
    try {
      const raw = window.GetScore();
      if (raw === null || raw === undefined || raw === '') return null;
      const n = parseFloat(raw);
      return isNaN(n) ? null : n;
    } catch (e) {
      return null;
    }
  }

  // ─── Soumission finale ────────────────────────────────────────────────────

  /**
   * Enregistre l'évaluation complète dans le LMS :
   *  1. Récupère l'historique existant et y ajoute la nouvelle entrée
   *  2. Sauvegarde le tout dans un objet unifié { responses, remarks, score, timestamp, history }
   *  3. Enregistre chaque compétence comme interaction Likert
   *  4. Enregistre le score (0–100)
   *  5. Marque le SCO comme "complété" via SetReachedEnd()
   *  6. Commit les données
   *
   * NOTE : Finish() n'est PAS appelé ici pour que l'apprenant puisse
   * consulter les résultats. Il sera appelé à la fermeture via terminate().
   *
   * @param {Object} data        – { responses, remarks, score, timestamp }
   * @param {number} score       – score sur 100
   * @param {Array}  categories  – structure des compétences (competences.json)
   * @param {Object} niveaux     – config des niveaux (config.json)
   * @returns {Object} données complètes sauvegardées (avec history)
   */
  submitEvaluation(data, score, categories, niveaux) {
    // Récupérer l'historique existant avant d'écraser les données
    const currentSaved = this.loadSuspendData() || {};
    const existingHistory = currentSaved.history || [];

    // Créer l'entrée d'historique pour cette soumission
    const historyEntry = {
      id: Date.now(),
      timestamp: data.timestamp,
      responses: data.responses,
      remarks: data.remarks,
      score,
    };

    // Objet unifié : données courantes + historique mis à jour
    const dataToSave = {
      ...data,
      score,
      history: [historyEntry, ...existingHistory].slice(0, 10),
    };

    if (!this._isLoaded()) {
      console.log('[SCORM] Mode autonome – soumission simulée', { score });
      return dataToSave;
    }
    try {
      // 1. Sauvegarder les données unifiées
      window.SetDataChunk(JSON.stringify(dataToSave));

      // 2. Enregistrer chaque compétence comme interaction Likert
      if (categories && data.responses && niveaux) {
        categories.forEach((category) => {
          category.competences.forEach((competence) => {
            const responseKey = data.responses[competence.id];
            const niveau = responseKey && niveaux[responseKey];
            if (niveau !== undefined && niveau !== null) {
              const valeur = typeof niveau === 'object' ? niveau.valeur : niveau;
              const label  = typeof niveau === 'object' ? niveau.label  : responseKey;
              try {
                window.RecordLikertInteraction(
                  competence.id,                              // strID
                  String(valeur),                             // response (valeur numérique)
                  null,                                       // blnCorrect (pas de bonne/mauvaise réponse)
                  null,                                       // correctResponse
                  `${category.titre} – ${competence.libelle}`, // strDescription
                  competence.ponderation || null,             // intWeighting
                  null,                                       // intLatency
                  category.id                                 // strLearningObjectiveID
                );
              } catch (e) {
                console.warn(`[SCORM] Interaction ignorée pour ${competence.id}:`, e.message);
              }
            }
          });
        });
      }

      // 3. Enregistrer le score
      window.SetScore(score, 100, 0);

      // 4. Marquer comme complété (SetReachedEnd → lesson_status = "completed")
      //    Cela configure aussi blnReachedEnd = true pour que Suspend()
      //    se comporte comme Finish() lors de la fermeture.
      window.SetReachedEnd();

      // 5. Commit
      window.CommitData();

      return dataToSave;
    } catch (e) {
      console.error('[SCORM] Erreur lors de la soumission:', e);
      return dataToSave; // retourner quand même pour mettre à jour l'UI
    }
  }

  // ─── Quitter proprement ───────────────────────────────────────────────────

  /**
   * Sauvegarde l'état courant et ferme proprement la session LMS,
   * puis tente de fermer la fenêtre.
   * Utile pour les LMS qui gèrent mal la fermeture d'onglets.
   *
   * @param {Object|null} currentData  – données à sauvegarder avant de quitter (null si déjà sauvé)
   * @param {boolean}     isCompleted  – true si l'évaluation a été soumise
   */
  quit(currentData, isCompleted) {
    try {
      if (this._isLoaded()) {
        // Sauvegarder l'état si des données sont fournies
        if (currentData) {
          window.SetDataChunk(JSON.stringify(currentData));
          window.CommitData();
        }
        // Finish ou Suspend selon l'état
        // (scormdriver upgrades Suspend → Finish automatiquement si SetReachedEnd a été appelé)
        if (isCompleted) {
          window.Finish();
        } else {
          window.Suspend();
        }
      }
    } catch (e) {
      console.error('[SCORM] Erreur lors du quit:', e);
    }
    // Tenter de fermer la fenêtre (certains LMS le permettent)
    try { window.close(); } catch (_) { /* ignoré */ }
  }

  // ─── Fin de session ───────────────────────────────────────────────────────

  /**
   * Termine la session SCORM.
   * Si SetReachedEnd() a été appelé, scormdriver enverra automatiquement
   * un Finish (EXIT_TYPE_FINISH) même si on appelle Suspend().
   */
  terminate() {
    if (!this._isLoaded()) return true;
    try {
      return window.Suspend();
    } catch (e) {
      console.error('[SCORM] Erreur terminate:', e);
      return false;
    }
  }
}

const scormDriverService = new ScormDriverService();
export default scormDriverService;
