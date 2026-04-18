import { motion } from 'framer-motion';
import { CheckCircle, Clock, AlertCircle } from 'lucide-react';
import LikertScale from './LikertScale';

/**
 * Composant EvaluationGrid - Affiche la grille d'évaluation par catégories
 */
function EvaluationGrid({ categories, responses, onResponseChange, niveaux, disabled = false }) {
  // Calcul du progrès pour chaque catégorie
  const getCategoryProgress = (competences) => {
    const total = competences.length;
    const completed = competences.filter(comp => responses[comp.id] !== undefined).length;
    return { completed, total, percentage: Math.round((completed / total) * 100) };
  };

  const getProgressIcon = (progress) => {
    if (progress.percentage === 100) return <CheckCircle className="w-4 h-4 text-success-600" />;
    if (progress.percentage > 0) return <Clock className="w-4 h-4 text-warning-600" />;
    return <AlertCircle className="w-4 h-4 text-gray-400" />;
  };

  return (
    <div className="space-y-6">
      {categories.map((category, categoryIndex) => {
        const progress = getCategoryProgress(category.competences);

        return (
          <motion.section
            key={category.id}
            className="card overflow-hidden"
            aria-labelledby={`category-${category.id}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: categoryIndex * 0.1, duration: 0.5 }}
          >
            {/* En-tête de catégorie */}
            <div className="bg-gradient-to-r from-primary-600 to-primary-700 text-white px-6 py-4">
              <div className="flex items-center justify-between">
                <h2
                  id={`category-${category.id}`}
                  className="text-lg md:text-xl font-bold"
                >
                  {category.titre}
                </h2>

                <div className="flex items-center gap-3">
                  {getProgressIcon(progress)}
                  <div className="text-primary-100 text-sm">
                    {progress.completed}/{progress.total}
                  </div>
                </div>
              </div>

              {/* Barre de progression */}
              <div className="mt-3">
                <div className="bg-primary-500/30 rounded-full h-2 overflow-hidden">
                  <motion.div
                    className="bg-white h-full rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress.percentage}%` }}
                    transition={{ delay: (categoryIndex * 0.1) + 0.3, duration: 0.8 }}
                  />
                </div>
              </div>
            </div>

            {/* Version desktop : tableau */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider w-2/5"
                    >
                      Compétence
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-center text-xs font-medium text-gray-700 uppercase tracking-wider w-24"
                    >
                      Pondération
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider"
                    >
                      Évaluation
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {category.competences.map((competence, index) => (
                    <motion.tr
                      key={competence.id}
                      className={`${
                        index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                      } hover:bg-primary-50 transition-colors`}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: (categoryIndex * 0.1) + (index * 0.05), duration: 0.3 }}
                    >
                      {/* Libellé de la compétence */}
                      <td className="px-6 py-4 text-sm text-gray-900">
                        <label htmlFor={`competence-${competence.id}`}>
                          {competence.libelle}
                        </label>
                      </td>

                      {/* Pondération */}
                      <td className="px-6 py-4 text-center text-sm">
                        {competence.ponderation > 1 ? (
                          <span className="badge badge-primary">
                            ×{competence.ponderation}
                          </span>
                        ) : (
                          <span className="text-gray-400">-</span>
                        )}
                      </td>

                      {/* Échelle Likert */}
                      <td className="px-6 py-4">
                        <LikertScale
                          competenceId={competence.id}
                          value={responses[competence.id]}
                          onChange={onResponseChange}
                          niveaux={niveaux}
                          disabled={disabled}
                        />
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Version mobile : cartes */}
            <div className="md:hidden p-4 space-y-4">
              {category.competences.map((competence, index) => (
                <motion.div
                  key={competence.id}
                  className="bg-gray-50 rounded-lg p-4 border border-gray-200"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: (categoryIndex * 0.1) + (index * 0.05), duration: 0.3 }}
                >
                  <div className="flex items-start justify-between mb-3">
                    <label
                      htmlFor={`competence-mobile-${competence.id}`}
                      className="font-medium text-sm text-gray-900 flex-1 leading-5"
                    >
                      {competence.libelle}
                    </label>

                    {competence.ponderation > 1 && (
                      <span className="badge badge-primary ml-2 flex-shrink-0">
                        ×{competence.ponderation}
                      </span>
                    )}
                  </div>

                  <LikertScale
                    competenceId={competence.id}
                    value={responses[competence.id]}
                    onChange={onResponseChange}
                    niveaux={niveaux}
                    disabled={disabled}
                    mobile={true}
                  />
                </motion.div>
              ))}
            </div>
          </motion.section>
        );
      })}
    </div>
  );
}

export default EvaluationGrid;
