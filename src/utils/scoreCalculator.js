/**
 * Utilitaires pour le calcul du score de l'évaluation
 */

/**
 * Calcule le score total basé sur les réponses et pondérations
 * @param {Array} categories - Liste des catégories avec compétences
 * @param {Object} responses - Objet contenant les réponses {competenceId: niveauValeur}
 * @returns {number} Score normalisé sur 100
 */
export function calculateScore(categories, responses) {
  let scoreTotal = 0;
  let ponderationTotale = 0;

  // Parcourir toutes les catégories et compétences
  categories.forEach(category => {
    category.competences.forEach(competence => {
      const reponse = responses[competence.id];

      if (reponse !== undefined && reponse !== null) {
        // Ajouter le score pondéré
        scoreTotal += reponse * competence.ponderation;
      }

      // Le score maximum par compétence est 2 (Maîtrise) × pondération
      ponderationTotale += 2 * competence.ponderation;
    });
  });

  // Éviter division par zéro
  if (ponderationTotale === 0) {
    return 0;
  }

  // Normaliser sur 100
  const scoreNormalise = Math.round((scoreTotal / ponderationTotale) * 100);

  return scoreNormalise;
}

/**
 * Vérifie si toutes les compétences ont été évaluées
 * @param {Array} categories - Liste des catégories avec compétences
 * @param {Object} responses - Objet contenant les réponses
 * @returns {boolean}
 */
export function areAllCompetencesEvaluated(categories, responses) {
  let allEvaluated = true;

  categories.forEach(category => {
    category.competences.forEach(competence => {
      if (responses[competence.id] === undefined || responses[competence.id] === null) {
        allEvaluated = false;
      }
    });
  });

  return allEvaluated;
}

/**
 * Compte le nombre total de compétences
 * @param {Array} categories - Liste des catégories avec compétences
 * @returns {number}
 */
export function countTotalCompetences(categories) {
  return categories.reduce((total, category) => {
    return total + category.competences.length;
  }, 0);
}

/**
 * Compte le nombre de compétences évaluées
 * @param {Array} categories - Liste des catégories avec compétences
 * @param {Object} responses - Objet contenant les réponses
 * @returns {number}
 */
export function countEvaluatedCompetences(categories, responses) {
  let count = 0;

  categories.forEach(category => {
    category.competences.forEach(competence => {
      if (responses[competence.id] !== undefined && responses[competence.id] !== null) {
        count++;
      }
    });
  });

  return count;
}

/**
 * Obtient des statistiques détaillées sur l'évaluation
 * @param {Array} categories - Liste des catégories avec compétences
 * @param {Object} responses - Objet contenant les réponses
 * @returns {Object} Statistiques
 */
export function getEvaluationStats(categories, responses) {
  const total = countTotalCompetences(categories);
  const evaluated = countEvaluatedCompetences(categories, responses);
  const score = calculateScore(categories, responses);
  const isComplete = areAllCompetencesEvaluated(categories, responses);

  // Compter par niveau
  let niveau1Count = 0;
  let niveau2Count = 0;
  let niveau3Count = 0;

  categories.forEach(category => {
    category.competences.forEach(competence => {
      const reponse = responses[competence.id];
      if (reponse === 0) niveau1Count++;
      else if (reponse === 1) niveau2Count++;
      else if (reponse === 2) niveau3Count++;
    });
  });

  return {
    totalCompetences: total,
    evaluatedCompetences: evaluated,
    score,
    isComplete,
    distribution: {
      nonAcquis: niveau1Count,
      acquis: niveau2Count,
      maitrise: niveau3Count
    }
  };
}
