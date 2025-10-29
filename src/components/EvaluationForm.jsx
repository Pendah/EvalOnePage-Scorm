import { useState } from 'react';

/**
 * Composant EvaluationForm - Formulaire avec remarques et bouton de validation
 */
function EvaluationForm({ remarks, onRemarksChange, onSubmit, isFormValid, disabled = false, score }) {
  const [showValidationError, setShowValidationError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!isFormValid) {
      setShowValidationError(true);
      return;
    }

    setShowValidationError(false);
    onSubmit();
  };

  const handleRemarksChange = (e) => {
    onRemarksChange(e.target.value);
    if (showValidationError && e.target.value.trim().length > 0) {
      setShowValidationError(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md border border-gray-200 p-6">
      {/* Zone de remarques */}
      <div className="mb-6">
        <label
          htmlFor="remarks"
          className="block text-sm font-semibold text-gray-900 mb-2"
        >
          Remarques <span className="text-red-600" aria-label="obligatoire">*</span>
        </label>
        <textarea
          id="remarks"
          name="remarks"
          rows="6"
          value={remarks}
          onChange={handleRemarksChange}
          disabled={disabled}
          className={`w-full px-4 py-3 border rounded-md focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-colors ${
            disabled
              ? 'bg-gray-100 cursor-not-allowed'
              : 'bg-white'
          } ${
            showValidationError && remarks.trim().length === 0
              ? 'border-red-500'
              : 'border-gray-300'
          }`}
          placeholder="Saisissez vos remarques et observations sur l'évaluation..."
          aria-required="true"
          aria-invalid={showValidationError && remarks.trim().length === 0}
          aria-describedby={showValidationError ? 'remarks-error' : undefined}
        />
        {showValidationError && remarks.trim().length === 0 && (
          <p id="remarks-error" className="mt-2 text-sm text-red-600" role="alert">
            Le champ remarques est obligatoire.
          </p>
        )}
      </div>

      {/* Message de validation */}
      {showValidationError && !isFormValid && (
        <div
          className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-900 rounded-md"
          role="alert"
          aria-live="assertive"
        >
          <div className="flex items-start">
            <svg
              className="w-5 h-5 mr-2 flex-shrink-0 mt-0.5"
              fill="currentColor"
              viewBox="0 0 20 20"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                clipRule="evenodd"
              />
            </svg>
            <div>
              <p className="font-semibold">Formulaire incomplet</p>
              <p className="text-sm mt-1">
                Veuillez évaluer toutes les compétences et remplir le champ remarques avant de valider.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Affichage du score en mode lecture */}
      {disabled && score !== undefined && (
        <div className="mb-6 p-4 bg-green-50 border-l-4 border-green-500 rounded-md">
          <p className="text-green-900">
            <span className="font-semibold">Score obtenu :</span>{' '}
            <span className="text-2xl font-bold">{score}/100</span>
          </p>
        </div>
      )}

      {/* Bouton de validation */}
      {!disabled && (
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={!isFormValid}
            className={`px-6 py-3 rounded-md font-semibold text-white transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 ${
              isFormValid
                ? 'bg-blue-600 hover:bg-blue-700 focus:ring-blue-600 cursor-pointer'
                : 'bg-gray-400 cursor-not-allowed'
            }`}
            aria-label="Valider l'évaluation"
          >
            Valider l&apos;évaluation
          </button>
        </div>
      )}
    </form>
  );
}

export default EvaluationForm;
