/**
 * Adaptateur SCORM 2004
 */

class Scorm2004Adapter {
  constructor() {
    this.api = null;
    this.initialized = false;
  }

  /**
   * Recherche l'API SCORM dans la hiérarchie des fenêtres
   */
  findAPI(win) {
    let findAPITries = 0;
    const maxTries = 500;

    while ((win.API_1484_11 == null) && (win.parent != null) && (win.parent != win)) {
      findAPITries++;
      if (findAPITries > maxTries) {
        return null;
      }
      win = win.parent;
    }
    return win.API_1484_11;
  }

  /**
   * Initialise la connexion SCORM
   */
  initialize() {
    if (this.initialized) {
      return true;
    }

    this.api = this.findAPI(window);

    if (this.api == null) {
      console.warn('API SCORM 2004 non trouvée (mode développement)');
      return false;
    }

    const result = this.api.Initialize('');
    this.initialized = (result === 'true');

    if (this.initialized) {
      console.log('SCORM 2004 initialisé avec succès');
    }

    return this.initialized;
  }

  /**
   * Récupère le nom de l'apprenant
   */
  getStudentName() {
    if (!this.api) {
      return 'Utilisateur de test';
    }
    return this.api.GetValue('cmi.learner_name') || 'Apprenant';
  }

  /**
   * Récupère les données suspendues
   */
  loadSuspendData() {
    if (!this.api) {
      return null;
    }
    const data = this.api.GetValue('cmi.suspend_data');
    if (!data || data === '') {
      return null;
    }
    try {
      return JSON.parse(data);
    } catch (e) {
      console.error('Erreur lors du parsing des données suspend:', e);
      return null;
    }
  }

  /**
   * Sauvegarde les données suspendues
   */
  saveSuspendData(data) {
    if (!this.api) {
      console.log('Sauvegarde simulée:', data);
      return true;
    }
    const jsonData = JSON.stringify(data);
    const result = this.api.SetValue('cmi.suspend_data', jsonData);
    this.api.Commit('');
    return result === 'true';
  }

  /**
   * Définit le score
   */
  setScore(score) {
    if (!this.api) {
      console.log('Score simulé:', score);
      return true;
    }
    this.api.SetValue('cmi.score.raw', score.toString());
    this.api.SetValue('cmi.score.min', '0');
    this.api.SetValue('cmi.score.max', '100');
    this.api.SetValue('cmi.score.scaled', (score / 100).toFixed(2));
    this.api.Commit('');
    return true;
  }

  /**
   * Définit le statut comme complété
   */
  setCompleted() {
    if (!this.api) {
      console.log('Statut complété simulé');
      return true;
    }
    this.api.SetValue('cmi.completion_status', 'completed');
    this.api.SetValue('cmi.success_status', 'passed');
    this.api.Commit('');
    return true;
  }

  /**
   * Vérifie si l'évaluation est déjà complétée
   */
  isCompleted() {
    if (!this.api) {
      return false;
    }
    const status = this.api.GetValue('cmi.completion_status');
    return status === 'completed';
  }

  /**
   * Termine la session SCORM
   */
  terminate() {
    if (!this.api || !this.initialized) {
      return true;
    }
    const result = this.api.Terminate('');
    this.initialized = false;
    console.log('SCORM 2004 terminé');
    return result === 'true';
  }

  /**
   * Récupère le dernier code d'erreur
   */
  getLastError() {
    if (!this.api) {
      return '0';
    }
    return this.api.GetLastError();
  }

  /**
   * Récupère la description de l'erreur
   */
  getErrorString(errorCode) {
    if (!this.api) {
      return '';
    }
    return this.api.GetErrorString(errorCode);
  }
}

export default Scorm2004Adapter;
