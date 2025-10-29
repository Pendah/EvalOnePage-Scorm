import { useEffect, useRef } from 'react';

/**
 * Composant Sidebar avec les définitions des niveaux d'évaluation
 */
function Sidebar({ isOpen, onClose, niveaux }) {
  const sidebarRef = useRef(null);

  // Gestion de la fermeture avec la touche Escape
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  // Focus sur le premier élément lors de l'ouverture
  useEffect(() => {
    if (isOpen && sidebarRef.current) {
      const firstFocusable = sidebarRef.current.querySelector('button');
      if (firstFocusable) {
        firstFocusable.focus();
      }
    }
  }, [isOpen]);

  // Empêcher le scroll du body quand le menu est ouvert
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!niveaux) {
    return null;
  }

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        ref={sidebarRef}
        className={`fixed top-0 left-0 h-full w-80 bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        aria-label="Menu latéral"
        aria-hidden={!isOpen}
      >
        <div className="flex flex-col h-full">
          {/* Header du sidebar */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-blue-50">
            <h2 className="text-xl font-bold text-blue-900">
              Échelle d&apos;évaluation
            </h2>
            <button
              onClick={onClose}
              className="p-2 rounded-md hover:bg-blue-100 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-colors"
              aria-label="Fermer le menu"
            >
              <svg
                className="w-6 h-6 text-blue-900"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Contenu du sidebar */}
          <div className="flex-1 overflow-y-auto p-6">
            <div className="space-y-6">
              {/* Niveau 1 */}
              <div className="border-l-4 border-red-500 pl-4 py-2">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {niveaux.niveau1.label}
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  {niveaux.niveau1.description}
                </p>
                <div className="mt-2 text-sm text-gray-500">
                  Valeur : {niveaux.niveau1.valeur}
                </div>
              </div>

              {/* Niveau 2 */}
              <div className="border-l-4 border-yellow-500 pl-4 py-2">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {niveaux.niveau2.label}
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  {niveaux.niveau2.description}
                </p>
                <div className="mt-2 text-sm text-gray-500">
                  Valeur : {niveaux.niveau2.valeur}
                </div>
              </div>

              {/* Niveau 3 */}
              <div className="border-l-4 border-green-500 pl-4 py-2">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {niveaux.niveau3.label}
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  {niveaux.niveau3.description}
                </p>
                <div className="mt-2 text-sm text-gray-500">
                  Valeur : {niveaux.niveau3.valeur}
                </div>
              </div>
            </div>

            {/* Note informative */}
            <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-sm text-blue-900">
                <strong>Note :</strong> Chaque compétence doit être évaluée selon
                cette échelle. Certaines compétences sont pondérées et ont un
                impact plus important sur le score final.
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
