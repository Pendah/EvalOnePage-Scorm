# Changelog

Toutes les modifications notables de ce projet seront documentées dans ce fichier.

## [1.0.1] - 2024-10-29

### Corrigé
- **Chemins des fichiers JSON** : Correction des chemins absolus vers relatifs (`./config.json` au lieu de `/config.json`) pour compatibilité SCORM
- **Manifests SCORM** : Simplification des manifests (suppression de la liste explicite des fichiers assets qui change à chaque build)

### Amélioré
- **Documentation** : Ajout du guide de dépannage [TROUBLESHOOTING.md](TROUBLESHOOTING.md)
- **Documentation** : Mise à jour de [INDEX.md](INDEX.md) avec le nouveau document

## [1.0.0] - 2024-10-29

### Ajouté

#### Fonctionnalités principales
- ✅ Évaluation par échelle de Likert (3 niveaux configurables)
- ✅ Groupement des compétences par catégories
- ✅ Pondération des compétences (affichage visuel avec badges)
- ✅ Calcul automatique du score sur 100
- ✅ Menu latéral escamotable avec définitions des niveaux
- ✅ Mode lecture/édition avec persistance SCORM
- ✅ Option de réévaluation (configurable)
- ✅ Champ remarques obligatoire
- ✅ Popup de confirmation avant envoi
- ✅ Compatible SCORM 1.2 et SCORM 2004

#### Interface utilisateur
- ✅ Header sticky avec nom de l'apprenant
- ✅ Menu burger accessible
- ✅ Grille d'évaluation par catégories
- ✅ Design responsive (mobile, tablette, desktop)
- ✅ Accessible WCAG 2.1 niveau AA
- ✅ Navigation complète au clavier
- ✅ Support lecteurs d'écran

#### Architecture technique
- ✅ Vite + React 18
- ✅ TailwindCSS pour le styling
- ✅ ESLint configuré
- ✅ API SCORM isolée avec adaptateurs 1.2 et 2004
- ✅ Utilitaires de calcul de score
- ✅ Mode développement sans SCORM (simulation)

#### Documentation
- ✅ README complet avec guide d'installation
- ✅ Quick Start pour démarrage rapide
- ✅ Guide de personnalisation (CUSTOMIZATION.md)
- ✅ Guide de test (TESTING.md)
- ✅ Guide de dépannage (TROUBLESHOOTING.md)
- ✅ Roadmap des fonctionnalités futures
- ✅ Captures d'écran ASCII (SCREENSHOTS.md)
- ✅ Index de la documentation
- ✅ Résumé du projet (PROJECT_SUMMARY.md)

#### Exemples
- ✅ Compétences brasage avancé (23 compétences)
- ✅ Compétences développement web (20 compétences)
- ✅ Configuration 5 niveaux au lieu de 3
- ✅ Guide d'utilisation des exemples

#### Scripts et outils
- ✅ Script de packaging SCORM (`package-scorm.sh`)
- ✅ Manifests SCORM 1.2 et 2004 prêts
- ✅ Configuration Vite optimisée
- ✅ .gitignore configuré

### Structure du projet

```
📁 EvalOnePage/
├── 📄 Documentation
│   ├── README.md                    # Documentation principale
│   ├── QUICK_START.md              # Démarrage rapide
│   ├── CUSTOMIZATION.md            # Personnalisation
│   ├── TESTING.md                  # Tests
│   ├── TROUBLESHOOTING.md          # Dépannage
│   ├── ROADMAP.md                  # Fonctionnalités futures
│   ├── SCREENSHOTS.md              # Aperçu interface
│   ├── PROJECT_SUMMARY.md          # Résumé
│   ├── INDEX.md                    # Index documentation
│   └── CHANGELOG.md                # Ce fichier
│
├── 📁 public/
│   ├── config.json                 # Configuration globale
│   └── data/competences.json       # Compétences
│
├── 📁 src/
│   ├── 📁 components/              # 6 composants React
│   ├── 📁 services/scorm/          # API SCORM isolée
│   ├── 📁 utils/                   # Calculs et validations
│   ├── App.jsx                     # Composant principal
│   ├── main.jsx                    # Point d'entrée
│   └── index.css                   # Styles TailwindCSS
│
├── 📁 examples/                    # Exemples et modèles
│   ├── competences-soudure-avancee.json
│   ├── competences-developpement-web.json
│   ├── config-5-niveaux.json
│   └── README.md
│
├── 📄 Configuration
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── eslint.config.js
│   └── .gitignore
│
├── 📄 SCORM
│   ├── imsmanifest-scorm12.xml
│   ├── imsmanifest-scorm2004.xml
│   └── package-scorm.sh
│
└── 📁 dist/                        # Build (généré)
```

### Statistiques

- **Lignes de code** : ~2100
- **Composants React** : 6
- **Services** : 1 (API SCORM avec 2 adaptateurs)
- **Fichiers de documentation** : 10
- **Exemples fournis** : 3
- **Taille du build** : ~200 KB (~60 KB gzip)
- **Taille package SCORM** : ~60 KB
- **Tests** : Linter ✅, Build ✅

### Compatibilité

#### Navigateurs
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

#### SCORM
- SCORM 1.2
- SCORM 2004 (3rd et 4th edition)

#### LMS testés
- SCORM Cloud (recommandé pour tests)
- Compatible Moodle, Canvas, etc.

### Accessibilité

Conforme WCAG 2.1 niveau AA :
- Navigation clavier complète
- Attributs ARIA
- Contrastes ≥ 4.5:1
- Focus visibles
- Labels explicites
- Support lecteurs d'écran

## Notes de version

### Comment mettre à jour

```bash
# Récupérer les dernières modifications
git pull

# Réinstaller les dépendances (si package.json a changé)
npm install

# Rebuild
npm run build

# Recréer le package SCORM
./package-scorm.sh 1.2
```

### Migration de versions antérieures

**De 1.0.0 à 1.0.1 :**
- Aucune migration nécessaire
- Simplement rebuild et recréer le package SCORM
- Les fichiers de configuration restent compatibles

---

## Conventions

Ce changelog suit les recommandations de [Keep a Changelog](https://keepachangelog.com/fr/1.0.0/).

Types de modifications :
- **Ajouté** : nouvelles fonctionnalités
- **Modifié** : changements de fonctionnalités existantes
- **Obsolète** : fonctionnalités bientôt supprimées
- **Supprimé** : fonctionnalités supprimées
- **Corrigé** : corrections de bugs
- **Sécurité** : corrections de vulnérabilités
