/**
 * Composant Header avec nom de l'apprenant et menu burger
 */
function Header({ studentName, onMenuToggle }) {
  return (
    <header className="sticky top-0 z-50 bg-blue-600 text-white shadow-md">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuToggle}
            className="p-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-white transition-colors"
            aria-label="Ouvrir le menu"
            aria-expanded="false"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>

          <h1 className="text-xl md:text-2xl font-bold">
            Évaluation des compétences - Brasage
          </h1>
        </div>

        <div className="text-sm md:text-base">
          <span className="font-semibold" aria-label="Nom de l'apprenant">
            {studentName}
          </span>
        </div>
      </div>
    </header>
  );
}

export default Header;
