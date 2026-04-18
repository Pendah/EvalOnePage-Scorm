import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  History, Trophy, TrendingUp, TrendingDown, Calendar,
  BarChart3, Eye, FileText, Loader2, XCircle, CheckCircle, Star,
  RotateCcw, ChevronDown, ChevronUp,
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import exportService from '../services/exportService';

// ─── Helpers ──────────────────────────────────────────────────────────────

function formatDate(ts) {
  return new Date(ts).toLocaleString('fr-FR', {
    day: '2-digit', month: '2-digit', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });
}

function scoreColor(score) {
  if (score >= 80) return 'text-success-600 bg-success-50 border-success-200';
  if (score >= 60) return 'text-warning-600 bg-warning-50 border-warning-200';
  return 'text-danger-600 bg-danger-50 border-danger-200';
}

function getLevelInfo(value, niveaux) {
  if (value === undefined || value === null || !niveaux) return null;
  const entry = Object.values(niveaux).find(n => n.valeur === value);
  return entry || null;
}

function LevelBadge({ value, niveaux }) {
  const info = getLevelInfo(value, niveaux);
  if (!info) return <span className="text-xs text-gray-400">—</span>;
  const icons = { 0: XCircle, 1: CheckCircle, 2: Star };
  const colors = {
    0: 'text-danger-600 bg-danger-50',
    1: 'text-warning-600 bg-warning-50',
    2: 'text-success-600 bg-success-50',
  };
  const Icon = icons[value] ?? BarChart3;
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium ${colors[value] ?? 'text-gray-600 bg-gray-50'}`}>
      <Icon className="w-3 h-3" />
      {info.label}
    </span>
  );
}

// ─── Tableau détail compétences ────────────────────────────────────────────

function CompetenceDetails({ competencesData, responses, niveaux }) {
  if (!competencesData || !responses) return null;
  return (
    <div className="space-y-4 mt-2">
      {competencesData.categories.map(category => (
        <div key={category.id}>
          <h5 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
            {category.titre}
          </h5>
          <div className="space-y-1">
            {category.competences.map(comp => (
              <div key={comp.id} className="flex items-center justify-between py-1.5 px-2 rounded bg-gray-50">
                <span className="text-sm text-gray-700 flex-1 mr-3">{comp.libelle}</span>
                <LevelBadge value={responses[comp.id]} niveaux={niveaux} />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Carte "Évaluation actuelle" ───────────────────────────────────────────

function CurrentEvaluationCard({
  score, responses, remarks, niveaux, competencesData, studentName, config, onRetake, allowRetake,
}) {
  const [showDetails, setShowDetails] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  const handleExportPDF = async () => {
    try {
      setIsExporting(true);
      await exportService.exportToPDF(competencesData, responses, remarks, studentName, config);
      toast.success('PDF exporté avec succès', { duration: 3000 });
    } catch (e) {
      console.error('Erreur export PDF:', e);
      toast.error('Erreur lors de l\'export PDF', { duration: 3000 });
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <motion.div
      className="card border-2 border-primary-200 mb-6"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
    >
      {/* En-tête */}
      <div className="card-header bg-gradient-to-r from-primary-50 to-primary-100">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary-100 rounded-lg">
              <Trophy className="w-5 h-5 text-primary-600" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-gray-900">Dernière évaluation</h3>
              <p className="text-sm text-gray-500">Résultats en lecture seule</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className={`px-3 py-1 rounded-lg border font-bold text-lg ${scoreColor(score)}`}>
              {score}/100
            </span>
          </div>
        </div>
      </div>

      {/* Corps */}
      <div className="card-body space-y-4">
        {/* Bouton toggle détails compétences */}
        <button
          onClick={() => setShowDetails(v => !v)}
          className="w-full flex items-center justify-between py-2 px-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors text-sm font-medium text-gray-700"
        >
          <span>Détail par compétence</span>
          {showDetails ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        <AnimatePresence>
          {showDetails && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <CompetenceDetails
                competencesData={competencesData}
                responses={responses}
                niveaux={niveaux}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Remarques */}
        {remarks && (
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
              Observations / Remarques
            </p>
            <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg whitespace-pre-wrap">
              {remarks}
            </p>
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-wrap gap-3 pt-2 border-t border-gray-100">
          <motion.button
            onClick={handleExportPDF}
            disabled={isExporting}
            className="flex items-center gap-2 px-4 py-2 bg-red-50 hover:bg-red-100 border border-red-200 text-red-700 rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {isExporting
              ? <Loader2 className="w-4 h-4 animate-spin" />
              : <FileText className="w-4 h-4" />}
            Exporter en PDF
          </motion.button>

          {allowRetake && (
            <motion.button
              onClick={onRetake}
              className="flex items-center gap-2 px-4 py-2 bg-yellow-50 hover:bg-yellow-100 border border-yellow-300 text-yellow-800 rounded-lg text-sm font-medium transition-colors"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <RotateCcw className="w-4 h-4" />
              Recommencer l&apos;évaluation
            </motion.button>
          )}
        </div>
      </div>
    </motion.div>
  );
}

// ─── Modal détail historique ───────────────────────────────────────────────

function EntryDetailModal({ entry, competencesData, niveaux, studentName, config, onClose }) {
  const [isExporting, setIsExporting] = useState(false);

  const handleExportPDF = async () => {
    try {
      setIsExporting(true);
      // Construire un objet config minimal pour l'export
      const exportConfig = { ...config, _exportDate: entry.timestamp };
      await exportService.exportToPDF(competencesData, entry.responses, entry.remarks, studentName, exportConfig, entry.timestamp);
      toast.success('PDF exporté', { duration: 3000 });
    } catch (e) {
      console.error('Erreur export PDF:', e);
      toast.error('Erreur lors de l\'export PDF', { duration: 3000 });
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <motion.div
      className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="bg-white rounded-xl p-6 max-w-lg w-full max-h-[85vh] overflow-y-auto"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-base font-semibold text-gray-900">
            Évaluation du {formatDate(entry.timestamp)}
          </h4>
          <span className={`px-2 py-1 rounded-lg border font-bold text-sm ${scoreColor(entry.score)}`}>
            {entry.score}/100
          </span>
        </div>

        {/* Détail compétences */}
        <CompetenceDetails
          competencesData={competencesData}
          responses={entry.responses}
          niveaux={niveaux}
        />

        {/* Remarques */}
        {entry.remarks && (
          <div className="mt-4">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
              Observations / Remarques
            </p>
            <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded whitespace-pre-wrap">
              {entry.remarks}
            </p>
          </div>
        )}

        <div className="flex justify-between items-center mt-5 pt-4 border-t border-gray-100">
          <motion.button
            onClick={handleExportPDF}
            disabled={isExporting}
            className="flex items-center gap-2 px-3 py-1.5 bg-red-50 hover:bg-red-100 border border-red-200 text-red-700 rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {isExporting ? <Loader2 className="w-4 h-4 animate-spin" /> : <FileText className="w-4 h-4" />}
            PDF
          </motion.button>

          <button onClick={onClose} className="btn btn-secondary btn-sm">
            Fermer
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Composant principal ───────────────────────────────────────────────────

function HistoryPanel({
  competencesData,
  responses,
  remarks,
  score,
  niveaux,
  studentName,
  config,
  history = [],
  isCompleted,
  allowRetake,
  onRetake,
}) {
  const [selectedEntry, setSelectedEntry] = useState(null);
  const [isExpanded, setIsExpanded] = useState(false);

  // Statistiques globales
  const scores = history.map(e => e.score).filter(s => s !== undefined);
  const stats = scores.length > 0 ? {
    best: Math.max(...scores),
    average: Math.round(scores.reduce((a, b) => a + b, 0) / scores.length),
    total: history.length,
    improvement: scores.length > 1 ? scores[0] - scores[scores.length - 1] : null,
  } : null;

  const displayedHistory = isExpanded ? history : history.slice(0, 3);

  return (
    <div className="space-y-6">

      {/* ── Résultats courants (si évaluation complétée) ── */}
      {isCompleted && score !== null && responses && Object.keys(responses).length > 0 && (
        <CurrentEvaluationCard
          score={score}
          responses={responses}
          remarks={remarks}
          niveaux={niveaux}
          competencesData={competencesData}
          studentName={studentName}
          config={config}
          onRetake={onRetake}
          allowRetake={allowRetake}
        />
      )}

      {/* ── Historique ── */}
      <motion.div
        className="card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        <div className="card-header">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-100 rounded-lg">
              <History className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Historique</h3>
              <p className="text-sm text-gray-500">
                {history.length} évaluation{history.length > 1 ? 's' : ''} enregistrée{history.length > 1 ? 's' : ''}
              </p>
            </div>
          </div>
        </div>

        <div className="card-body">
          {/* Statistiques */}
          {stats && (
            <motion.div
              className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              <div className="bg-primary-50 p-3 rounded-lg text-center">
                <Trophy className="w-5 h-5 text-primary-600 mx-auto mb-1" />
                <p className="text-xl font-bold text-primary-600">{stats.best}</p>
                <p className="text-xs text-primary-700 font-medium">Meilleur</p>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg text-center">
                <BarChart3 className="w-5 h-5 text-gray-600 mx-auto mb-1" />
                <p className="text-xl font-bold text-gray-600">{stats.average}</p>
                <p className="text-xs text-gray-700 font-medium">Moyenne</p>
              </div>
              <div className="bg-purple-50 p-3 rounded-lg text-center">
                <Calendar className="w-5 h-5 text-purple-600 mx-auto mb-1" />
                <p className="text-xl font-bold text-purple-600">{stats.total}</p>
                <p className="text-xs text-purple-700 font-medium">Tentatives</p>
              </div>
              {stats.improvement !== null && (
                <div className={`p-3 rounded-lg text-center ${stats.improvement >= 0 ? 'bg-success-50' : 'bg-danger-50'}`}>
                  {stats.improvement >= 0
                    ? <TrendingUp className="w-5 h-5 text-success-600 mx-auto mb-1" />
                    : <TrendingDown className="w-5 h-5 text-danger-600 mx-auto mb-1" />}
                  <p className={`text-xl font-bold ${stats.improvement >= 0 ? 'text-success-600' : 'text-danger-600'}`}>
                    {stats.improvement > 0 ? '+' : ''}{stats.improvement}
                  </p>
                  <p className={`text-xs font-medium ${stats.improvement >= 0 ? 'text-success-700' : 'text-danger-700'}`}>
                    Évolution
                  </p>
                </div>
              )}
            </motion.div>
          )}

          {/* Liste */}
          {history.length === 0 ? (
            <div className="text-center py-8">
              <History className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <h4 className="text-base font-semibold text-gray-600 mb-1">Aucun historique</h4>
              <p className="text-sm text-gray-500">
                Les évaluations validées apparaîtront ici
              </p>
            </div>
          ) : (
            <>
              <div className="space-y-2">
                <AnimatePresence>
                  {displayedHistory.map((entry, index) => (
                    <motion.div
                      key={entry.id}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200 hover:border-primary-300 transition-colors"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <div className="flex items-center gap-3">
                        <span className={`px-2 py-0.5 rounded border font-semibold text-sm ${scoreColor(entry.score)}`}>
                          {entry.score}/100
                        </span>
                        <span className="text-sm text-gray-600">{formatDate(entry.timestamp)}</span>
                        {index === 0 && (
                          <span className="badge badge-primary text-xs">Dernière</span>
                        )}
                      </div>
                      <motion.button
                        onClick={() => setSelectedEntry(entry)}
                        className="flex items-center gap-1 px-2 py-1 text-primary-600 hover:bg-primary-50 rounded-md transition-colors text-sm"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Eye className="w-4 h-4" />
                        <span className="hidden sm:inline">Détail</span>
                      </motion.button>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {history.length > 3 && (
                <button
                  onClick={() => setIsExpanded(v => !v)}
                  className="w-full mt-3 py-2 text-primary-600 hover:text-primary-700 text-sm font-medium transition-colors flex items-center justify-center gap-1"
                >
                  {isExpanded
                    ? <><ChevronUp className="w-4 h-4" />Voir moins</>
                    : <><ChevronDown className="w-4 h-4" />Voir {history.length - 3} de plus</>}
                </button>
              )}
            </>
          )}
        </div>
      </motion.div>

      {/* Modal détail */}
      <AnimatePresence>
        {selectedEntry && (
          <EntryDetailModal
            entry={selectedEntry}
            competencesData={competencesData}
            niveaux={niveaux}
            studentName={studentName}
            config={config}
            onClose={() => setSelectedEntry(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default HistoryPanel;
