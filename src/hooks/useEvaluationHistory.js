import { useState, useEffect } from 'react';
import scormDriverService from '../services/scorm/scormDriverService';

/**
 * Hook pour gérer l'historique des tentatives d'évaluation
 */
export function useEvaluationHistory() {
  const [history, setHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  /**
   * Charge l'historique depuis le stockage SCORM
   */
  const loadHistory = async () => {
    try {
      setIsLoading(true);

      // Récupérer les données principales depuis le LMS
      const currentData = scormDriverService.loadSuspendData();

      // L'historique est intégré dans les données sauvegardées
      const historyData = (currentData?.history) || [];

      // Si on a des données actuelles et qu'elles ne sont pas déjà dans l'historique
      if (currentData && currentData.timestamp) {
        const existsInHistory = historyData.some(
          entry => entry.timestamp === currentData.timestamp
        );

        if (!existsInHistory) {
          const newEntry = {
            id: Date.now(),
            timestamp: currentData.timestamp,
            responses: currentData.responses,
            remarks: currentData.remarks,
            score: currentData.score,
            isCompleted: true,
          };

          historyData.unshift(newEntry);

          // Limiter l'historique à 10 entrées
          const limitedHistory = historyData.slice(0, 10);

          // Sauvegarder l'historique mis à jour
          await saveHistoryToStorage(limitedHistory);
          setHistory(limitedHistory);
        } else {
          setHistory(historyData);
        }
      } else {
        setHistory(historyData);
      }
    } catch (error) {
      console.error('Erreur lors du chargement de l\'historique:', error);
      setHistory([]);
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Sauvegarde une nouvelle tentative dans l'historique
   */
  const addToHistory = async (evaluationData) => {
    try {
      const newEntry = {
        id: Date.now(),
        timestamp: evaluationData.timestamp || new Date().toISOString(),
        responses: evaluationData.responses,
        remarks: evaluationData.remarks,
        score: evaluationData.score,
        isCompleted: true,
        version: '2.0.0',
      };

      const updatedHistory = [newEntry, ...history].slice(0, 10);

      await saveHistoryToStorage(updatedHistory);
      setHistory(updatedHistory);

      return newEntry;
    } catch (error) {
      console.error('Erreur lors de l\'ajout à l\'historique:', error);
      throw error;
    }
  };

  /**
   * Supprime une entrée de l'historique
   */
  const removeFromHistory = async (entryId) => {
    try {
      const updatedHistory = history.filter(entry => entry.id !== entryId);

      await saveHistoryToStorage(updatedHistory);
      setHistory(updatedHistory);
    } catch (error) {
      console.error('Erreur lors de la suppression de l\'historique:', error);
      throw error;
    }
  };

  /**
   * Efface tout l'historique
   */
  const clearHistory = async () => {
    try {
      await saveHistoryToStorage([]);
      setHistory([]);
    } catch (error) {
      console.error('Erreur lors de l\'effacement de l\'historique:', error);
      throw error;
    }
  };

  /**
   * Compare deux évaluations
   */
  const compareEvaluations = (eval1, eval2) => {
    const comparison = {
      scoreDifference: eval2.score - eval1.score,
      responsesChanged: [],
      remarksChanged: eval1.remarks !== eval2.remarks,
    };

    // Comparer les réponses
    const allCompetences = new Set([
      ...Object.keys(eval1.responses || {}),
      ...Object.keys(eval2.responses || {})
    ]);

    allCompetences.forEach(competenceId => {
      const oldValue = eval1.responses?.[competenceId];
      const newValue = eval2.responses?.[competenceId];

      if (oldValue !== newValue) {
        comparison.responsesChanged.push({
          competenceId,
          oldValue,
          newValue,
          change: newValue > oldValue ? 'improved' : 'declined'
        });
      }
    });

    return comparison;
  };

  /**
   * Récupère les statistiques de l'historique
   */
  const getHistoryStats = () => {
    if (history.length === 0) return null;

    const scores = history.map(entry => entry.score).filter(score => score !== undefined);

    return {
      totalAttempts: history.length,
      averageScore: scores.length > 0 ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0,
      bestScore: Math.max(...scores, 0),
      latestScore: scores[0] || 0,
      improvement: scores.length > 1 ? scores[0] - scores[scores.length - 1] : 0,
    };
  };

  /**
   * Sauvegarde l'historique dans le stockage SCORM
   */
  const saveHistoryToStorage = async (historyData) => {
    try {
      // Pour SCORM 1.2, on utilise une stratégie de stockage adaptée
      const historyJson = JSON.stringify(historyData);

      // Si les données sont trop volumineuses, on garde seulement les 5 dernières entrées
      if (historyJson.length > 4000) {
        const reducedHistory = historyData.slice(0, 5);
        const reducedJson = JSON.stringify(reducedHistory);

        if (reducedJson.length <= 4000) {
          scormDriverService.saveSuspendData({ history: reducedHistory });
        } else {
          // Fallback: garder seulement les métadonnées essentielles
          const minimalHistory = reducedHistory.map(entry => ({
            id: entry.id,
            timestamp: entry.timestamp,
            score: entry.score,
          }));
          scormDriverService.saveSuspendData({ history: minimalHistory });
        }
      } else {
        scormDriverService.saveSuspendData({ history: historyData });
      }
    } catch (error) {
      console.warn('Impossible de sauvegarder l\'historique complet, sauvegarde minimale:', error);

      // Fallback: sauvegarder seulement les scores
      const minimalHistory = historyData.slice(0, 3).map(entry => ({
        id: entry.id,
        timestamp: entry.timestamp,
        score: entry.score,
      }));

      try {
        scormAPI.saveSuspendData({ history: minimalHistory });
      } catch (fallbackError) {
        console.error('Impossible de sauvegarder même l\'historique minimal:', fallbackError);
      }
    }
  };

  // Charger l'historique au montage
  useEffect(() => {
    loadHistory();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    history,
    isLoading,
    addToHistory,
    removeFromHistory,
    clearHistory,
    compareEvaluations,
    getHistoryStats,
    refreshHistory: loadHistory,
  };
}