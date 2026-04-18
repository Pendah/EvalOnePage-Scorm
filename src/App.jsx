import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Toaster } from 'react-hot-toast';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import EvaluationGrid from './components/EvaluationGrid';
import EvaluationForm from './components/EvaluationForm';
import ConfirmationDialog from './components/ConfirmationDialog';
import HistoryPanel from './components/HistoryPanel';
import scormDriverService from './services/scorm/scormDriverService';
import { calculateScore, areAllCompetencesEvaluated } from './utils/scoreCalculator';
import { useAutoSave } from './hooks/useAutoSave';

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
  const [activeTab, setActiveTab] = useState('evaluation');
  const [history, setHistory] = useState([]);

  // Sauvegarde automatique (uniquement si pas encore soumis)
  useAutoSave(
    { responses, remarks, timestamp: new Date().toISOString() },
    isReadOnly
  );

  // ─── Chargement initial ─────────────────────────────────────────────────
  useEffect(() => {
    const loadData = async () => {
      try {
        const configResponse = await fetch('./config.json');
        const configData = await configResponse.json();
        setConfig(configData);

        const competencesResponse = await fetch('./data/competences.json');
        const competencesJson = await competencesResponse.json();
        setCompetencesData(competencesJson);

        // Initialiser SCORM
        await scormDriverService.initialize();
        const name = scormDriverService.getStudentName();
        setStudentName(name);

        // Charger les données sauvegardées
        const savedData = scormDriverService.loadSuspendData();

        // Charger l'historique (toujours présent dans savedData.history)
        if (savedData?.history) {
          setHistory(savedData.history);
        }

        if (savedData?.score !== undefined) {
          // ── Évaluation complétée ──
          // Le score présent = soumission validée → lecture seule
          setResponses(savedData.responses || {});
          setRemarks(savedData.remarks || '');
          setCurrentScore(savedData.score);
          setIsReadOnly(true);
          console.log('[SCORM] Évaluation complétée chargée (lecture seule)');
        } else if (savedData?.responses && Object.keys(savedData.responses).length > 0) {
          // ── Session interrompue ──
          // Réponses partielles sans score = saisie non validée → reprendre en édition
          setResponses(savedData.responses);
          setRemarks(savedData.remarks || '');
          console.log('[SCORM] Session interrompue reprise (mode édition)');
        } else {
          // ── Nouvelle évaluation ──
          console.log('[SCORM] Nouvelle évaluation');
        }

        setIsLoading(false);
      } catch (err) {
        console.error('Erreur lors du chargement:', err);
        setError('Erreur lors du chargement de l\'application. Veuillez réessayer.');
        setIsLoading(false);
      }
    };

    loadData();

    return () => {
      scormDriverService.terminate();
    };
  }, []);

  // ─── Gestion des réponses ───────────────────────────────────────────────
  const handleResponseChange = (competenceId, value) => {
    if (!isReadOnly) {
      setResponses(prev => ({ ...prev, [competenceId]: value }));
    }
  };

  const handleRemarksChange = (value) => {
    if (!isReadOnly) {
      setRemarks(value);
    }
  };

  const isFormValid = () => {
    if (!competencesData) return false;
    return areAllCompetencesEvaluated(competencesData.categories, responses)
      && remarks.trim().length > 0;
  };

  // ─── Soumission ─────────────────────────────────────────────────────────
  const handleSubmit = () => {
    if (!isFormValid()) return;
    const score = calculateScore(competencesData.categories, responses);
    setCurrentScore(score);
    setIsConfirmDialogOpen(true);
  };

  const handleConfirm = async () => {
    try {
      const dataToSave = {
        responses,
        remarks,
        score: currentScore,
        timestamp: new Date().toISOString(),
      };

      // submitEvaluation retourne les données avec historique mis à jour
      const saved = scormDriverService.submitEvaluation(
        dataToSave,
        currentScore,
        competencesData?.categories,
        config?.evaluation?.niveaux
      );

      // Mettre à jour l'historique local depuis les données sauvegardées
      if (saved?.history) {
        setHistory(saved.history);
      }

      setIsConfirmDialogOpen(false);
      setIsReadOnly(true);
      setActiveTab('historique');
    } catch (err) {
      console.error('Erreur lors de l\'envoi:', err);
      alert('Erreur lors de l\'envoi de l\'évaluation. Veuillez réessayer.');
    }
  };

  const handleCancel = () => setIsConfirmDialogOpen(false);

  // ─── Recommencer ────────────────────────────────────────────────────────
  const handleRetake = () => {
    if (!window.confirm(
      'Êtes-vous sûr de vouloir recommencer l\'évaluation ? Les réponses actuelles seront effacées.'
    )) return;

    setResponses({});
    setRemarks('');
    setCurrentScore(null);
    setIsReadOnly(false);
    setActiveTab('evaluation');
  };

  // ─── Quitter ────────────────────────────────────────────────────────────
  const handleQuit = () => {
    // Données à sauvegarder si pas encore soumis
    const currentData = !isReadOnly
      ? { responses, remarks, history, timestamp: new Date().toISOString() }
      : null; // déjà sauvegardé lors de submitEvaluation

    scormDriverService.quit(currentData, isReadOnly);
  };

  // ─── Chargement ─────────────────────────────────────────────────────────
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 flex items-center justify-center">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            className="inline-block h-16 w-16 border-4 border-primary-600 border-t-transparent rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          />
          <motion.p
            className="mt-6 text-lg font-medium text-primary-700"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Chargement de l&apos;évaluation...
          </motion.p>
        </motion.div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
        <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-md max-w-lg">
          <div className="flex items-start">
            <svg className="w-6 h-6 text-red-600 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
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

  const tabs = [
    { id: 'evaluation', label: 'Évaluation', icon: '📝' },
    { id: 'historique', label: 'Résultats & Historique', icon: '📊' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Toaster position="top-right" />

      <Header
        studentName={studentName}
        currentScore={currentScore}
        onMenuToggle={() => setIsSidebarOpen(true)}
        onQuit={handleQuit}
      />

      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        niveaux={config?.evaluation.niveaux}
      />

      {/* Onglets */}
      <div className="container mx-auto px-4 pt-6">
        <motion.div
          className="flex space-x-1 bg-white rounded-xl p-1 shadow-soft border border-gray-200 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-primary-600 text-white shadow-medium'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              <span className="text-base">{tab.icon}</span>
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          ))}
        </motion.div>
      </div>

      {/* Contenu principal */}
      <main className="container mx-auto px-4 pb-8">

        {/* Bannière "évaluation complétée" avec bouton recommencer */}
        {isReadOnly && activeTab === 'evaluation' && config?.evaluation.allowRetake && (
          <div className="mb-6 bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded-md">
            <div className="flex items-start justify-between">
              <div className="flex items-start">
                <svg className="w-5 h-5 text-yellow-600 mr-2 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
                <p className="text-yellow-800">
                  <strong>Évaluation complétée.</strong> Vous consultez les réponses en lecture seule.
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

        <AnimatePresence mode="wait">
          {/* ── Onglet Évaluation ── */}
          {activeTab === 'evaluation' && (
            <motion.div
              key="evaluation"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
            >
              {competencesData && (
                <>
                  <EvaluationGrid
                    categories={competencesData.categories}
                    responses={responses}
                    onResponseChange={handleResponseChange}
                    niveaux={config?.evaluation.niveaux}
                    disabled={isReadOnly}
                  />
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
            </motion.div>
          )}

          {/* ── Onglet Résultats & Historique ── */}
          {activeTab === 'historique' && (
            <motion.div
              key="historique"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
            >
              <HistoryPanel
                competencesData={competencesData}
                responses={responses}
                remarks={remarks}
                score={currentScore}
                niveaux={config?.evaluation.niveaux}
                studentName={studentName}
                config={config}
                history={history}
                isCompleted={isReadOnly}
                allowRetake={config?.evaluation.allowRetake}
                onRetake={handleRetake}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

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
