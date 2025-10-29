/**
 * Facade principale pour l'API SCORM
 * Gère automatiquement la version SCORM à utiliser selon la configuration
 */

import Scorm12Adapter from './scorm12Adapter';
import Scorm2004Adapter from './scorm2004Adapter';

class ScormAPI {
  constructor() {
    this.adapter = null;
    this.version = null;
  }

  /**
   * Initialise l'API SCORM avec la version spécifiée
   * @param {string} version - "1.2" ou "2004"
   */
  async initialize(version = '1.2') {
    this.version = version;

    if (version === '1.2') {
      this.adapter = new Scorm12Adapter();
    } else if (version === '2004') {
      this.adapter = new Scorm2004Adapter();
    } else {
      throw new Error(`Version SCORM non supportée: ${version}`);
    }

    const result = this.adapter.initialize();
    console.log(`SCORM ${version} initialisé:`, result);
    return result;
  }

  /**
   * Récupère le nom de l'apprenant
   * @returns {string}
   */
  getStudentName() {
    if (!this.adapter) {
      return 'Utilisateur de test';
    }
    return this.adapter.getStudentName();
  }

  /**
   * Charge les données suspendues (évaluation précédente)
   * @returns {Object|null}
   */
  loadSuspendData() {
    if (!this.adapter) {
      return null;
    }
    return this.adapter.loadSuspendData();
  }

  /**
   * Sauvegarde les données de l'évaluation
   * @param {Object} data - Données à sauvegarder
   * @returns {boolean}
   */
  saveSuspendData(data) {
    if (!this.adapter) {
      console.log('Pas d\'adaptateur, sauvegarde simulée:', data);
      return true;
    }
    return this.adapter.saveSuspendData(data);
  }

  /**
   * Définit le score de l'évaluation
   * @param {number} score - Score sur 100
   * @returns {boolean}
   */
  setScore(score) {
    if (!this.adapter) {
      console.log('Pas d\'adaptateur, score simulé:', score);
      return true;
    }
    return this.adapter.setScore(score);
  }

  /**
   * Marque l'évaluation comme complétée
   * @returns {boolean}
   */
  setCompleted() {
    if (!this.adapter) {
      console.log('Pas d\'adaptateur, statut complété simulé');
      return true;
    }
    return this.adapter.setCompleted();
  }

  /**
   * Vérifie si l'évaluation est déjà complétée
   * @returns {boolean}
   */
  isCompleted() {
    if (!this.adapter) {
      return false;
    }
    return this.adapter.isCompleted();
  }

  /**
   * Termine la session SCORM
   * @returns {boolean}
   */
  terminate() {
    if (!this.adapter) {
      return true;
    }
    return this.adapter.terminate();
  }

  /**
   * Récupère les informations d'erreur
   * @returns {Object}
   */
  getError() {
    if (!this.adapter) {
      return { code: '0', message: '' };
    }
    const code = this.adapter.getLastError();
    const message = this.adapter.getErrorString(code);
    return { code, message };
  }
}

// Instance singleton
const scormAPI = new ScormAPI();

export default scormAPI;
