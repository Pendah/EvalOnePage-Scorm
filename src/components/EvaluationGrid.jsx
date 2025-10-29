import LikertScale from './LikertScale';

/**
 * Composant EvaluationGrid - Affiche la grille d'évaluation par catégories
 */
function EvaluationGrid({ categories, responses, onResponseChange, niveaux, disabled = false }) {
  return (
    <div className="space-y-8">
      {categories.map((category) => (
        <section
          key={category.id}
          className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden"
          aria-labelledby={`category-${category.id}`}
        >
          {/* En-tête de catégorie */}
          <div className="bg-blue-600 text-white px-6 py-4">
            <h2
              id={`category-${category.id}`}
              className="text-xl font-bold"
            >
              {category.titre}
            </h2>
          </div>

          {/* Tableau des compétences */}
          <div className="overflow-x-auto">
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
                  <tr
                    key={competence.id}
                    className={`${
                      index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                    } hover:bg-blue-50 transition-colors`}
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
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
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
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}
    </div>
  );
}

export default EvaluationGrid;
