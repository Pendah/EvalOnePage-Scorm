import { useState, useEffect } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import EvaluationGrid from './components/EvaluationGrid';
import EvaluationForm from './components/EvaluationForm';
import ConfirmationDialog from './components/ConfirmationDialog';
import scormAPI from './services/scorm/scormAPI';
import { calculateScore, areAllCompetencesEvaluated } from './utils/scoreCalculator';

function App() {
  // États
  const [config, setConfig] = useState(null);
  const [competencesData, setCompetencesData] = useState(null);
  const [studentName, setStudentName] = useState('Chargement...');
  const [responses, setResponses] = useState({});
  const [remarks, setRemarks] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isConfirmDialogOpen, setIsConfirmDialogOpen] = useState(false);
  const [isReadOnly, setIsReadOnly] = useState(false);
  const [currentScore, setCurrentScore] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Chargement initial des données
  useEffect(() => {
    const loadData = async () => {
      try {
        // Charger la configuration
        const configResponse = await fetch('./config.json');
        const configData = await configResponse.json();
        setConfig(configData);

        // Charger les compétences
        const competencesResponse = await fetch('./data/competences.json');
        const competencesJson = await competencesResponse.json();
        setCompetencesData(competencesJson);

        // Initialiser SCORM
        await scormAPI.initialize(configData.scorm.version);
        const name = scormAPI.getStudentName();
        setStudentName(name);

        // Vérifier s'il existe des données précédentes
        const savedData = scormAPI.loadSuspendData();
        const isCompleted = scormAPI.isCompleted();

        if (savedData && isCompleted) {
          // Mode lecture : charger les données existantes
          setResponses(savedData.responses || {});
          setRemarks(savedData.remarks || '');
          setCurrentScore(savedData.score || 0);
          setIsReadOnly(true);
          console.log('Données précédentes chargées (mode lecture)');
        } else {
          console.log('Nouvelle évaluation (mode édition)');
        }

        setIsLoading(false);
      } catch (err) {
        console.error('Erreur lors du chargement:', err);
        setError('Erreur lors du chargement de l\'application. Veuillez réessayer.');
        setIsLoading(false);
      }
    };

    loadData();

    // Cleanup : terminer SCORM à la fermeture
    return () => {
      scormAPI.terminate();
    };
  }, []);

  // Gestion des réponses
  const handleResponseChange = (competenceId, value) => {
    if (!isReadOnly) {
      setResponses(prev => ({
        ...prev,
        [competenceId]: value
      }));
    }
  };

  // Gestion des remarques
  const handleRemarksChange = (value) => {
    if (!isReadOnly) {
      setRemarks(value);
    }
  };

  // Vérification de la validité du formulaire
  const isFormValid = () => {
    if (!competencesData) return false;
    const allEvaluated = areAllCompetencesEvaluated(competencesData.categories, responses);
    const hasRemarks = remarks.trim().length > 0;
    return allEvaluated && hasRemarks;
  };

  // Soumission du formulaire
  const handleSubmit = () => {
    if (!isFormValid()) {
      return;
    }

    const score = calculateScore(competencesData.categories, responses);
    setCurrentScore(score);
    setIsConfirmDialogOpen(true);
  };

  // Confirmation de l'envoi
  const handleConfirm = () => {
    try {
      const dataToSave = {
        responses,
        remarks,
        score: currentScore,
        timestamp: new Date().toISOString()
      };

      // Sauvegarder dans SCORM
      scormAPI.saveSuspendData(dataToSave);
      scormAPI.setScore(currentScore);
      scormAPI.setCompleted();

      setIsConfirmDialogOpen(false);
      setIsReadOnly(true);

      alert('Évaluation envoyée avec succès ! Score : ' + currentScore + '/100');
    } catch (err) {
      console.error('Erreur lors de l\'envoi:', err);
      alert('Erreur lors de l\'envoi de l\'évaluation. Veuillez réessayer.');
    }
  };

  // Annulation de la confirmation
  const handleCancel = () => {
    setIsConfirmDialogOpen(false);
  };

  // Recommencer l'évaluation
  const handleRetake = () => {
    const confirmRetake = window.confirm(
      'Êtes-vous sûr de vouloir recommencer l\'évaluation ? Cela écrasera votre évaluation précédente.'
    );

    if (confirmRetake) {
      setResponses({});
      setRemarks('');
      setCurrentScore(null);
      setIsReadOnly(false);
    }
  };

  // Affichage du chargement
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent"></div>
          <p className="mt-4 text-gray-700">Chargement de l&apos;évaluation...</p>
        </div>
      </div>
    );
  }

  // Affichage des erreurs
  if (error) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
        <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-md max-w-lg">
          <div className="flex items-start">
            <svg
              className="w-6 h-6 text-red-600 mr-3 flex-shrink-0"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                clipRule="evenodd"
              />
            </svg>
            <div>
              <h3 className="text-red-900 font-semibold">Erreur</h3>
              <p className="text-red-800 mt-1">{error}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <Header
        studentName={studentName}
        onMenuToggle={() => setIsSidebarOpen(true)}
      />

      {/* Sidebar */}
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        niveaux={config?.evaluation.niveaux}
      />

      {/* Contenu principal */}
      <main className="container mx-auto px-4 py-8">
        {/* Bouton de recommencement (si applicable) */}
        {isReadOnly && config?.evaluation.allowRetake && (
          <div className="mb-6 bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded-md">
            <div className="flex items-start justify-between">
              <div className="flex items-start">
                <svg
                  className="w-5 h-5 text-yellow-600 mr-2 flex-shrink-0 mt-0.5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                    clipRule="evenodd"
                  />
                </svg>
                <p className="text-yellow-800">
                  <strong>Évaluation complétée.</strong> Vous consultez votre évaluation précédente.
                </p>
              </div>
              <button
                onClick={handleRetake}
                className="ml-4 px-4 py-2 bg-yellow-600 text-white rounded-md hover:bg-yellow-700 focus:outline-none focus:ring-2 focus:ring-yellow-600 transition-colors whitespace-nowrap"
              >
                Recommencer
              </button>
            </div>
          </div>
        )}

        {/* Grille d'évaluation */}
        {competencesData && (
          <>
            <EvaluationGrid
              categories={competencesData.categories}
              responses={responses}
              onResponseChange={handleResponseChange}
              niveaux={config?.evaluation.niveaux}
              disabled={isReadOnly}
            />

            {/* Formulaire de remarques et validation */}
            <div className="mt-8">
              <EvaluationForm
                remarks={remarks}
                onRemarksChange={handleRemarksChange}
                onSubmit={handleSubmit}
                isFormValid={isFormValid()}
                disabled={isReadOnly}
                score={currentScore}
              />
            </div>
          </>
        )}
      </main>

      {/* Dialog de confirmation */}
      <ConfirmationDialog
        isOpen={isConfirmDialogOpen}
        onConfirm={handleConfirm}
        onCancel={handleCancel}
        score={currentScore}
      />
    </div>
  );
}

export default App;
