/**
 * Composant LikertScale - Boutons radio pour l'évaluation à 3 niveaux
 */
function LikertScale({ competenceId, value, onChange, niveaux, disabled = false }) {
  const handleChange = (niveau) => {
    if (!disabled) {
      onChange(competenceId, niveau);
    }
  };

  const niveauxArray = [
    { key: 'niveau1', ...niveaux.niveau1 },
    { key: 'niveau2', ...niveaux.niveau2 },
    { key: 'niveau3', ...niveaux.niveau3 },
  ];

  return (
    <div className="flex gap-4 items-center" role="radiogroup" aria-label={`Évaluation de la compétence ${competenceId}`}>
      {niveauxArray.map((niveau) => (
        <label
          key={niveau.key}
          className={`flex items-center gap-2 p-2 rounded-md cursor-pointer transition-colors ${
            disabled ? 'cursor-not-allowed opacity-60' : 'hover:bg-gray-100'
          } ${
            value === niveau.valeur ? 'bg-blue-50 ring-2 ring-blue-500' : ''
          }`}
        >
          <input
            type="radio"
            name={`competence-${competenceId}`}
            value={niveau.valeur}
            checked={value === niveau.valeur}
            onChange={() => handleChange(niveau.valeur)}
            disabled={disabled}
            className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-600 disabled:opacity-50"
            aria-label={niveau.label}
          />
          <span className={`text-sm font-medium ${
            value === niveau.valeur ? 'text-blue-900' : 'text-gray-700'
          }`}>
            {niveau.label}
          </span>
        </label>
      ))}
    </div>
  );
}

export default LikertScale;
