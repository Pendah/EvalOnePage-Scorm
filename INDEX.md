# Index de la documentation

Guide complet pour naviguer dans la documentation du projet EvalOnePage.

## 🚀 Pour commencer

| Document | Description | Lien |
|----------|-------------|------|
| **README** | Documentation complète du projet | [README.md](README.md) |
| **Quick Start** | Guide de démarrage rapide (5 min) | [QUICK_START.md](QUICK_START.md) |
| **Project Summary** | Vue d'ensemble du projet | [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) |

## 📖 Documentation détaillée

### Configuration et personnalisation

| Document | Description | Lien |
|----------|-------------|------|
| **Customization** | Guide complet de personnalisation | [CUSTOMIZATION.md](CUSTOMIZATION.md) |
| **Exemples** | Fichiers d'exemple (compétences, configs) | [examples/](examples/) |
| **Examples README** | Guide d'utilisation des exemples | [examples/README.md](examples/README.md) |

### Développement

| Document | Description | Lien |
|----------|-------------|------|
| **Testing** | Guide de test complet | [TESTING.md](TESTING.md) |
| **Troubleshooting** | Guide de dépannage | [TROUBLESHOOTING.md](TROUBLESHOOTING.md) |
| **Roadmap** | Fonctionnalités futures et améliorations | [ROADMAP.md](ROADMAP.md) |
| **Screenshots** | Vues de l'interface (ASCII art) | [SCREENSHOTS.md](SCREENSHOTS.md) |

## 📁 Fichiers de configuration

### Configuration principale
- **`/public/config.json`** : Configuration globale (SCORM, niveaux, options)
- **`/public/data/competences.json`** : Compétences à évaluer

### Exemples de configuration
- **`/examples/config-5-niveaux.json`** : Configuration avec 5 niveaux au lieu de 3
- **`/examples/competences-soudure-avancee.json`** : 23 compétences en brasage
- **`/examples/competences-developpement-web.json`** : 20 compétences en dev web

## 🔧 Scripts et outils

| Fichier | Description | Usage |
|---------|-------------|-------|
| **package-scorm.sh** | Script de packaging SCORM | `./package-scorm.sh [1.2\|2004]` |
| **imsmanifest-scorm12.xml** | Manifest SCORM 1.2 | Copié automatiquement lors du packaging |
| **imsmanifest-scorm2004.xml** | Manifest SCORM 2004 | Copié automatiquement lors du packaging |

## 💻 Code source

### Architecture
```
src/
├── components/         # Composants React
│   ├── Header.jsx
│   ├── Sidebar.jsx
│   ├── EvaluationGrid.jsx
│   ├── LikertScale.jsx
│   ├── EvaluationForm.jsx
│   └── ConfirmationDialog.jsx
├── services/
│   └── scorm/         # API SCORM
│       ├── scormAPI.js
│       ├── scorm12Adapter.js
│       └── scorm2004Adapter.js
├── utils/
│   └── scoreCalculator.js
├── App.jsx
└── main.jsx
```

## 📚 Par cas d'usage

### "Je veux démarrer rapidement"
1. [QUICK_START.md](QUICK_START.md) - Installation et lancement
2. [README.md](README.md) - Configuration de base

### "Je veux personnaliser l'application"
1. [CUSTOMIZATION.md](CUSTOMIZATION.md) - Guide de personnalisation
2. [examples/README.md](examples/README.md) - Utiliser les exemples
3. [SCREENSHOTS.md](SCREENSHOTS.md) - Visualiser l'interface

### "Je veux créer mes propres compétences"
1. [examples/README.md](examples/README.md) - Structure des fichiers
2. `/public/data/competences.json` - Fichier à modifier
3. [examples/competences-*.json](examples/) - S'inspirer des exemples

### "Je veux déployer en SCORM"
1. [README.md](README.md) - Section "Packaging SCORM"
2. `./package-scorm.sh` - Script de packaging
3. [TESTING.md](TESTING.md) - Tests SCORM

### "Je veux tester l'application"
1. [TESTING.md](TESTING.md) - Guide complet de test
2. [QUICK_START.md](QUICK_START.md) - Démarrage en dev

### "Je veux contribuer ou améliorer"
1. [ROADMAP.md](ROADMAP.md) - Fonctionnalités futures
2. [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) - Architecture
3. [CUSTOMIZATION.md](CUSTOMIZATION.md) - Modifier le code

## 🎯 Par fonctionnalité

### Échelle de Likert
- **Configuration** : `/public/config.json` → `evaluation.niveaux`
- **Composant** : `src/components/LikertScale.jsx`
- **Exemple 5 niveaux** : `examples/config-5-niveaux.json`

### Pondération des compétences
- **Configuration** : `/public/data/competences.json` → `ponderation`
- **Affichage** : `src/components/EvaluationGrid.jsx`
- **Calcul** : `src/utils/scoreCalculator.js`

### Catégories
- **Configuration** : `/public/data/competences.json` → `categories`
- **Affichage** : `src/components/EvaluationGrid.jsx`

### SCORM
- **Configuration** : `/public/config.json` → `scorm.version`
- **API** : `src/services/scorm/`
- **Packaging** : `./package-scorm.sh`

### Mode lecture/réévaluation
- **Configuration** : `/public/config.json` → `evaluation.allowRetake`
- **Logique** : `src/App.jsx`

### Accessibilité
- **Documentation** : [README.md](README.md) - Section "Accessibilité"
- **Tests** : [TESTING.md](TESTING.md) - Section "Accessibilité"

## 🔍 Recherche rapide

### Commandes npm
```bash
npm install          # Installation
npm run dev          # Développement
npm run build        # Build production
npm run lint         # Vérification code
npm run preview      # Preview du build
```

### Scripts shell
```bash
./package-scorm.sh 1.2    # Package SCORM 1.2
./package-scorm.sh 2004   # Package SCORM 2004
```

### Fichiers importants
- Configuration : `/public/config.json`
- Compétences : `/public/data/competences.json`
- App principale : `src/App.jsx`
- API SCORM : `src/services/scorm/scormAPI.js`

## 📞 Support et aide

### Problèmes courants
- **Build échoue** : Vérifier Node.js version (≥ 18)
- **SCORM ne fonctionne pas** : Voir [TESTING.md](TESTING.md) - Section "Tests SCORM"
- **Personnalisation** : Voir [CUSTOMIZATION.md](CUSTOMIZATION.md)

### Où trouver de l'aide
1. Consulter [README.md](README.md) - FAQ
2. Vérifier [TESTING.md](TESTING.md) - Tests
3. Voir [examples/](examples/) - Exemples

## 📝 Checklist de déploiement

- [ ] Lire [QUICK_START.md](QUICK_START.md)
- [ ] Configurer `/public/config.json`
- [ ] Personnaliser `/public/data/competences.json`
- [ ] Tester avec `npm run dev`
- [ ] Lancer `npm run build`
- [ ] Créer package : `./package-scorm.sh 1.2`
- [ ] Tester dans LMS (voir [TESTING.md](TESTING.md))
- [ ] Déployer en production

## 🎨 Personnalisation rapide

| Ce que je veux changer | Fichier à modifier |
|------------------------|-------------------|
| Version SCORM | `/public/config.json` → `scorm.version` |
| Niveaux d'évaluation | `/public/config.json` → `evaluation.niveaux` |
| Compétences | `/public/data/competences.json` |
| Autoriser réévaluation | `/public/config.json` → `evaluation.allowRetake` |
| Couleurs | `src/components/*.jsx` (classes Tailwind) |
| Textes de l'interface | `src/components/*.jsx` |

## 📊 Métriques du projet

- **Lignes de code** : ~2000
- **Composants React** : 6
- **Fichiers de documentation** : 9
- **Exemples fournis** : 3
- **Taille du build** : ~200 KB
- **Taille package SCORM** : ~60 KB

---

**Navigation rapide :** [README](README.md) | [Quick Start](QUICK_START.md) | [Customization](CUSTOMIZATION.md) | [Testing](TESTING.md) | [Roadmap](ROADMAP.md)
