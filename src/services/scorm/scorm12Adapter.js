/**
 * Adaptateur SCORM 1.2
 */

class Scorm12Adapter {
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

    while ((win.API == null) && (win.parent != null) && (win.parent != win)) {
      findAPITries++;
      if (findAPITries > maxTries) {
        return null;
      }
      win = win.parent;
    }
    return win.API;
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
      console.warn('API SCORM 1.2 non trouvée (mode développement)');
      return false;
    }

    const result = this.api.LMSInitialize('');
    this.initialized = (result === 'true');

    if (this.initialized) {
      console.log('SCORM 1.2 initialisé avec succès');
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
    return this.api.LMSGetValue('cmi.core.student_name') || 'Apprenant';
  }

  /**
   * Récupère les données suspendues
   */
  loadSuspendData() {
    if (!this.api) {
      return null;
    }
    const data = this.api.LMSGetValue('cmi.suspend_data');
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
    const result = this.api.LMSSetValue('cmi.suspend_data', jsonData);
    this.api.LMSCommit('');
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
    this.api.LMSSetValue('cmi.core.score.raw', score.toString());
    this.api.LMSSetValue('cmi.core.score.min', '0');
    this.api.LMSSetValue('cmi.core.score.max', '100');
    this.api.LMSCommit('');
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
    this.api.LMSSetValue('cmi.core.lesson_status', 'completed');
    this.api.LMSCommit('');
    return true;
  }

  /**
   * Vérifie si l'évaluation est déjà complétée
   */
  isCompleted() {
    if (!this.api) {
      return false;
    }
    const status = this.api.LMSGetValue('cmi.core.lesson_status');
    return status === 'completed' || status === 'passed';
  }

  /**
   * Termine la session SCORM
   */
  terminate() {
    if (!this.api || !this.initialized) {
      return true;
    }
    const result = this.api.LMSFinish('');
    this.initialized = false;
    console.log('SCORM 1.2 terminé');
    return result === 'true';
  }

  /**
   * Récupère le dernier code d'erreur
   */
  getLastError() {
    if (!this.api) {
      return '0';
    }
    return this.api.LMSGetLastError();
  }

  /**
   * Récupère la description de l'erreur
   */
  getErrorString(errorCode) {
    if (!this.api) {
      return '';
    }
    return this.api.LMSGetErrorString(errorCode);
  }
}

export default Scorm12Adapter;
