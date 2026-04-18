# 📦 Package SCORM 2004 - Évaluation Brasage

## 🚀 Création rapide du package

```bash
# Commande unique pour créer le package SCORM
npm run build-scorm
```

Cette commande va :
1. ✅ Nettoyer les anciens builds
2. ⚙️ Compiler l'application en mode production
3. 📋 Copier les fichiers SCORM requis
4. 📦 Créer le ZIP final : `evaluation-brasage-scorm2004.zip`

## 📁 Structure du package SCORM

```
evaluation-brasage-scorm2004.zip
├── imsmanifest.xml          # Manifeste SCORM principal
├── adlcp_rootv1p3.xsd       # Schéma XSD SCORM
├── index.html               # Point d'entrée de l'application
├── config.json              # Configuration de l'évaluation
├── data/
│   └── competences.json     # Données des compétences
└── assets/
    ├── index-*.js           # JavaScript de l'application
    ├── index-*.css          # Styles CSS
    └── *.js                 # Bibliothèques (jsPDF, xlsx, etc.)
```

## 🎯 Import dans votre LMS

1. **Téléchargez** le fichier `evaluation-brasage-scorm2004.zip`
2. **Connectez-vous** à votre LMS (Moodle, Blackboard, Canvas, etc.)
3. **Allez** dans la section "Contenu" ou "Cours"
4. **Cliquez** sur "Importer un package SCORM"
5. **Sélectionnez** le fichier ZIP
6. **Configurez** les paramètres si nécessaire

## ⚙️ Configuration SCORM

### Paramètres recommandés :
- **Type** : SCORM 2004 4th Edition
- **Tracking** : Activé (pour sauvegarder les réponses)
- **Score** : Sur 100 points
- **Completion** : Basé sur le contenu
- **Tentatives** : Multiples autorisées

### Données trackées :
- ✅ Score final de l'évaluation
- ✅ Statut de complétion
- ✅ Réponses aux questions
- ✅ Remarques de l'évaluateur
- ✅ Temps passé

## 🔧 Commandes de développement

```bash
# Développement local
npm run dev

# Build de production (sans package SCORM)
npm run build

# Vérification du code
npm run lint

# Aperçu local du build
npm run preview

# Package SCORM complet
npm run build-scorm
```

## 📋 Checklist avant publication

- [ ] Tests complets de l'évaluation
- [ ] Vérification de la communication SCORM
- [ ] Test sur différents navigateurs
- [ ] Validation des exports (PDF, Excel)
- [ ] Test de la sauvegarde automatique
- [ ] Vérification de l'historique des tentatives

## 🐛 Dépannage

### Le package ne s'importe pas :
- Vérifiez que le LMS supporte SCORM 2004
- Assurez-vous que le fichier ZIP n'est pas corrompu
- Consultez les logs du LMS pour plus de détails

### Les données ne se sauvegardent pas :
- Vérifiez les paramètres de tracking dans le LMS
- Assurez-vous que l'apprenant a les bonnes permissions
- Testez dans un environnement de développement SCORM

## 📞 Support

Pour toute question technique, consultez :
- Documentation SCORM officielle
- Logs du navigateur (F12 → Console)
- Documentation de votre LMS