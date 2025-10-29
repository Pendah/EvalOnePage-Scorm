# EvalOnePage - Résumé du projet

## Vue d'ensemble

Application web complète d'évaluation des compétences avec intégration SCORM pour plateformes LMS.

**Version :** 1.0.0
**Stack :** Vite + React + TailwindCSS
**Compatibilité :** SCORM 1.2 et SCORM 2004
**Accessibilité :** WCAG 2.1 niveau AA

## Fonctionnalités principales

✅ **Évaluation Likert** : Échelle à 3 niveaux (configurable à 5)
✅ **Pondération** : Poids différencié par compétence
✅ **Catégorisation** : Organisation par groupes de compétences
✅ **Score automatique** : Calcul sur 100 avec pondération
✅ **Mode lecture/édition** : Consultation et réévaluation
✅ **Menu latéral** : Définitions des niveaux d'évaluation
✅ **Persistance SCORM** : Sauvegarde dans la plateforme LMS
✅ **Responsive** : Interface adaptative mobile/desktop
✅ **Accessible** : Navigation clavier, ARIA, contrastes

## Architecture

```
📁 EvalOnePage/
├── 📁 public/
│   ├── config.json                 # Configuration globale
│   └── 📁 data/
│       └── competences.json        # Compétences à évaluer
│
├── 📁 src/
│   ├── 📁 components/              # Composants React
│   │   ├── Header.jsx              # En-tête avec menu burger
│   │   ├── Sidebar.jsx             # Menu latéral
│   │   ├── EvaluationGrid.jsx     # Grille par catégories
│   │   ├── LikertScale.jsx        # Boutons radio d'évaluation
│   │   ├── EvaluationForm.jsx     # Formulaire + remarques
│   │   └── ConfirmationDialog.jsx # Popup de confirmation
│   │
│   ├── 📁 services/
│   │   └── 📁 scorm/               # API SCORM isolée
│   │       ├── scormAPI.js         # Facade principale
│   │       ├── scorm12Adapter.js   # Adaptateur SCORM 1.2
│   │       └── scorm2004Adapter.js # Adaptateur SCORM 2004
│   │
│   ├── 📁 utils/
│   │   └── scoreCalculator.js     # Calculs et validations
│   │
│   ├── App.jsx                     # Composant principal
│   ├── main.jsx                    # Point d'entrée
│   └── index.css                   # Styles TailwindCSS
│
├── 📁 examples/                    # Exemples de configuration
│   ├── competences-soudure-avancee.json
│   ├── competences-developpement-web.json
│   ├── config-5-niveaux.json
│   └── README.md
│
├── 📄 README.md                    # Documentation complète
├── 📄 QUICK_START.md               # Démarrage rapide
├── 📄 CUSTOMIZATION.md             # Guide de personnalisation
├── 📄 ROADMAP.md                   # Améliorations futures
├── 📄 imsmanifest-scorm12.xml     # Manifest SCORM 1.2
├── 📄 imsmanifest-scorm2004.xml   # Manifest SCORM 2004
└── 📄 package-scorm.sh            # Script de packaging
```

## Commandes principales

```bash
# Installation
npm install

# Développement
npm run dev

# Build production
npm run build

# Linter
npm run lint

# Package SCORM
./package-scorm.sh 1.2   # ou 2004
```

## Configuration

### Changer la version SCORM

Éditer `/public/config.json` :
```json
{
  "scorm": {
    "version": "1.2"  // ou "2004"
  }
}
```

### Modifier les compétences

Éditer `/public/data/competences.json` ou utiliser un des exemples :
```bash
cp examples/competences-soudure-avancee.json public/data/competences.json
```

### Personnaliser les niveaux d'évaluation

Éditer la section `evaluation.niveaux` dans `/public/config.json`

## Déploiement SCORM

1. **Build** : `npm run build`
2. **Package** : `./package-scorm.sh 1.2`
3. **Import** : Importer le ZIP dans votre LMS

Le package inclut :
- Fichiers HTML/CSS/JS compilés
- Fichiers de configuration JSON
- Manifest SCORM
- Métadonnées

## Points techniques

### Calcul du score

```
Score = Σ(valeur_likert × pondération) / Σ(pondération_max) × 100

Avec :
- Non acquis = 0
- Acquis = 1
- Maîtrise = 2
- pondération_max = pondération × 2
```

### Persistance SCORM

Les données sont sauvegardées dans `cmi.suspend_data` :
```json
{
  "responses": { "c1": 2, "c2": 1, ... },
  "remarks": "Commentaires...",
  "score": 85,
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

### Mode développement

Sans API SCORM (développement local) :
- Nom apprenant : "Utilisateur de test"
- Données simulées dans la console
- Toutes les fonctionnalités testables

## Accessibilité (WCAG AA)

✅ Navigation clavier complète
✅ Attributs ARIA sur tous les éléments interactifs
✅ Contraste des couleurs ≥ 4.5:1
✅ Focus visibles
✅ Labels explicites
✅ Messages d'erreur associés
✅ Structure sémantique HTML5
✅ Support lecteurs d'écran

## Compatibilité navigateurs

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

## Taille du build

- **HTML** : ~0.5 KB
- **CSS** : ~16 KB (gzip: ~4 KB)
- **JS** : ~165 KB (gzip: ~52 KB)
- **Total package SCORM** : ~60 KB

## Licence

Développé pour un usage interne de formation.

## Support et documentation

- 📖 **Documentation complète** : [README.md](README.md)
- 🚀 **Démarrage rapide** : [QUICK_START.md](QUICK_START.md)
- 🎨 **Personnalisation** : [CUSTOMIZATION.md](CUSTOMIZATION.md)
- 🗺️ **Roadmap** : [ROADMAP.md](ROADMAP.md)
- 📁 **Exemples** : [examples/](examples/)

## État du projet

**Statut :** ✅ Production ready
**Tests :** ✅ Lint OK, Build OK
**Package SCORM :** ✅ Généré et testé
**Documentation :** ✅ Complète

## Prochaines étapes recommandées

1. ⚡ Tester en développement : `npm run dev`
2. 📦 Créer un package SCORM : `./package-scorm.sh 1.2`
3. 🧪 Importer dans votre LMS de test
4. 🎯 Personnaliser les compétences pour votre formation
5. 🎨 Adapter les couleurs si nécessaire
6. 🚀 Déployer en production

## Contact et contributions

Pour toute question ou suggestion d'amélioration, consultez la [ROADMAP](ROADMAP.md).

---

**Développé avec ❤️ pour l'évaluation des compétences**
