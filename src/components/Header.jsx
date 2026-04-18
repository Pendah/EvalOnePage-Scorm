import { motion } from 'framer-motion';
import { Menu, User, Zap, LogOut } from 'lucide-react';

/**
 * Header avec nom apprenant, score, menu burger et bouton Quitter
 */
function Header({ studentName, onMenuToggle, currentScore = null, onQuit }) {
  const handleQuit = () => {
    if (window.confirm('Voulez-vous quitter ? La session SCORM sera fermée et vos données sauvegardées.')) {
      onQuit?.();
    }
  };

  return (
    <motion.header
      className="sticky top-0 z-50 bg-gradient-to-r from-primary-600 to-primary-700 text-white shadow-strong backdrop-blur-sm"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, type: 'spring', stiffness: 100 }}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">

          {/* Gauche : burger + titre */}
          <div className="flex items-center gap-4">
            <motion.button
              onClick={onMenuToggle}
              className="p-2 rounded-lg hover:bg-primary-500/30 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all duration-200 group"
              aria-label="Ouvrir le menu"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Menu className="w-6 h-6 transition-transform group-hover:rotate-180 duration-300" />
            </motion.button>

            <div className="flex items-center gap-3">
              <motion.div
                className="p-2 bg-white/10 rounded-lg"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              >
                <Zap className="w-6 h-6 text-warning-300" />
              </motion.div>
              <div>
                <h1 className="text-lg md:text-xl font-bold leading-tight">
                  Évaluation des compétences
                </h1>
                <p className="text-primary-100 text-sm font-medium">Brasage électronique</p>
              </div>
            </div>
          </div>

          {/* Droite : score + apprenant + quitter */}
          <div className="flex items-center gap-3">
            {currentScore !== null && (
              <motion.div
                className="hidden md:flex items-center gap-2 bg-white/10 rounded-lg px-3 py-1.5"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.4 }}
              >
                <div className={`w-2 h-2 rounded-full ${
                  currentScore >= 80 ? 'bg-success-400' :
                  currentScore >= 60 ? 'bg-warning-400' : 'bg-danger-400'
                }`} />
                <span className="text-sm font-medium">Score : {currentScore}/100</span>
              </motion.div>
            )}

            <motion.div
              className="flex items-center gap-2 bg-white/10 rounded-lg px-3 py-2"
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <User className="w-4 h-4 text-primary-200 hidden sm:block" />
              <span className="font-semibold text-white text-sm" aria-label="Nom de l'apprenant">
                {studentName}
              </span>
            </motion.div>

            {/* Bouton Quitter */}
            {onQuit && (
              <motion.button
                onClick={handleQuit}
                className="flex items-center gap-2 px-3 py-2 bg-white/10 hover:bg-red-500/70 rounded-lg text-sm font-medium transition-colors duration-200 border border-white/20 hover:border-red-400"
                title="Fermer proprement la session LMS"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Quitter et fermer la session"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Quitter</span>
              </motion.button>
            )}
          </div>

        </div>
      </div>
    </motion.header>
  );
}

export default Header;
