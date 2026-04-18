import { useEffect, useRef } from 'react';
import { toast } from 'react-hot-toast';
import scormDriverService from '../services/scorm/scormDriverService';

/**
 * Hook pour la sauvegarde automatique des données d'évaluation
 */
export function useAutoSave(data, isReadOnly = false, delay = 10000) {
  const timeoutRef = useRef(null);
  const lastSaveRef = useRef(null);

  useEffect(() => {
    if (isReadOnly || !data) return;

    // Éviter les sauvegardes inutiles si les données n'ont pas changé
    const dataString = JSON.stringify(data);
    if (dataString === lastSaveRef.current) return;

    // Annuler le timeout précédent
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    // Programmer la sauvegarde
    timeoutRef.current = setTimeout(() => {
      try {
        const dataToSave = {
          ...data,
          lastAutoSave: new Date().toISOString()
        };

        scormDriverService.saveSuspendData(dataToSave);
        lastSaveRef.current = dataString;

        // Toast discret pour confirmer la sauvegarde
        toast.success('Sauvegardé automatiquement', {
          duration: 2000,
          position: 'bottom-right',
          style: {
            fontSize: '12px',
            padding: '8px 12px',
          },
        });
      } catch (error) {
        console.error('Erreur lors de la sauvegarde automatique:', error);
        toast.error('Erreur de sauvegarde', {
          duration: 3000,
          position: 'bottom-right',
        });
      }
    }, delay);

    // Cleanup
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [data, isReadOnly, delay]);

  // Cleanup à la destruction du composant
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);
}

/**
 * Hook pour la sauvegarde manuelle immédiate
 */
export function useManualSave() {
  const saveData = async (data) => {
    try {
      const dataToSave = {
        ...data,
        lastManualSave: new Date().toISOString()
      };

      scormDriverService.saveSuspendData(dataToSave);

      toast.success('Données sauvegardées', {
        duration: 2000,
        position: 'bottom-right',
      });

      return true;
    } catch (error) {
      console.error('Erreur lors de la sauvegarde manuelle:', error);
      toast.error('Erreur de sauvegarde', {
        duration: 3000,
        position: 'bottom-right',
      });
      return false;
    }
  };

  return { saveData };
}