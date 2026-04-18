import { motion } from 'framer-motion';
import { XCircle, CheckCircle, Star } from 'lucide-react';

/**
 * Composant LikertScale - Boutons radio pour l'évaluation à 3 niveaux
 */
function LikertScale({ competenceId, value, onChange, niveaux, disabled = false, mobile = false }) {
  const handleChange = (niveau) => {
    if (!disabled) {
      onChange(competenceId, niveau);
    }
  };

  const niveauxArray = [
    { key: 'niveau1', ...niveaux.niveau1, icon: XCircle, color: 'danger' },
    { key: 'niveau2', ...niveaux.niveau2, icon: CheckCircle, color: 'warning' },
    { key: 'niveau3', ...niveaux.niveau3, icon: Star, color: 'success' },
  ];

  const getColorClasses = (niveau, isSelected) => {
    const colorMap = {
      danger: isSelected
        ? 'bg-danger-100 border-danger-300 text-danger-800'
        : 'border-danger-200 text-danger-600 hover:bg-danger-50',
      warning: isSelected
        ? 'bg-warning-100 border-warning-300 text-warning-800'
        : 'border-warning-200 text-warning-600 hover:bg-warning-50',
      success: isSelected
        ? 'bg-success-100 border-success-300 text-success-800'
        : 'border-success-200 text-success-600 hover:bg-success-50',
    };
    return colorMap[niveau.color] || '';
  };

  if (mobile) {
    return (
      <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label={`Évaluation de la compétence ${competenceId}`}>
        {niveauxArray.map((niveau) => {
          const Icon = niveau.icon;
          const isSelected = value === niveau.valeur;

          return (
            <motion.label
              key={niveau.key}
              className={`
                flex flex-col items-center justify-center p-3 rounded-lg border-2 cursor-pointer transition-all duration-200
                ${disabled ? 'cursor-not-allowed opacity-60' : ''}
                ${getColorClasses(niveau, isSelected)}
              `}
              whileHover={disabled ? {} : { scale: 1.02 }}
              whileTap={disabled ? {} : { scale: 0.98 }}
            >
              <input
                type="radio"
                name={`competence-${competenceId}`}
                value={niveau.valeur}
                checked={isSelected}
                onChange={() => handleChange(niveau.valeur)}
                disabled={disabled}
                className="sr-only"
                aria-label={niveau.label}
              />
              <Icon className="w-5 h-5 mb-1" />
              <span className="text-xs font-medium text-center leading-tight">
                {niveau.label}
              </span>
            </motion.label>
          );
        })}
      </div>
    );
  }

  return (
    <div className="flex gap-3 items-center" role="radiogroup" aria-label={`Évaluation de la compétence ${competenceId}`}>
      {niveauxArray.map((niveau) => {
        const Icon = niveau.icon;
        const isSelected = value === niveau.valeur;

        return (
          <motion.label
            key={niveau.key}
            className={`
              flex items-center gap-2 px-3 py-2 rounded-lg border cursor-pointer transition-all duration-200
              ${disabled ? 'cursor-not-allowed opacity-60' : ''}
              ${getColorClasses(niveau, isSelected)}
            `}
            whileHover={disabled ? {} : { scale: 1.05 }}
            whileTap={disabled ? {} : { scale: 0.95 }}
          >
            <input
              type="radio"
              name={`competence-${competenceId}`}
              value={niveau.valeur}
              checked={isSelected}
              onChange={() => handleChange(niveau.valeur)}
              disabled={disabled}
              className="sr-only"
              aria-label={niveau.label}
            />
            <Icon className="w-4 h-4 flex-shrink-0" />
            <span className="text-sm font-medium whitespace-nowrap">
              {niveau.label}
            </span>
          </motion.label>
        );
      })}
    </div>
  );
}

export default LikertScale;
