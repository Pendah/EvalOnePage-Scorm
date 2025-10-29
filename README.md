# Évaluation OnePage - Brasage de composants électroniques

Application web d'évaluation des compétences en brasage, compatible SCORM 1.2 et SCORM 2004, développée avec Vite, React et TailwindCSS.

## Fonctionnalités

- **Évaluation par échelle de Likert** (3 niveaux : Non acquis, Acquis, Maîtrise)
- **Groupement par catégories** de compétences
- **Pondération des compétences** avec affichage visuel
- **Calcul automatique du score** sur 100
- **Menu latéral escamotable** avec définitions des niveaux d'évaluation
- **Mode lecture/édition** avec possibilité de recommencer (configurable)
- **Compatible SCORM 1.2 et 2004** (configurable)
- **Accessible WCAG 2.1 niveau AA**
- **Interface en français**

## Prérequis

- Node.js (version 18 ou supérieure)
- npm ou yarn

## Installation

```bash
# Installer les dépendances
npm install
```

## Configuration

### 1. Configuration générale (`/public/config.json`)

```json
{
  "scorm": {
    "version": "1.2"  // "1.2" ou "2004"
  },
  "evaluation": {
    "allowRetake": true,  // Autoriser la réévaluation
    "niveaux": {
      "niveau1": {
        "label": "Non acquis",
        "description": "L'apprenant ne maîtrise pas la compétence",
        "valeur": 0
      },
      "niveau2": {
        "label": "Acquis",
        "description": "L'apprenant maîtrise la compétence avec accompagnement",
        "valeur": 1
      },
      "niveau3": {
        "label": "Maîtrise",
        "description": "L'apprenant maîtrise parfaitement la compétence en autonomie",
        "valeur": 2
      }
    }
  }
}
```

### 2. Compétences (`/public/data/competences.json`)

```json
{
  "categories": [
    {
      "id": "cat1",
      "titre": "Préparation du poste de travail",
      "competences": [
        {
          "id": "c1",
          "libelle": "Préparer et organiser le poste de travail",
          "ponderation": 1
        }
      ]
    }
  ]
}
```

**Pondération :**
- `1` : Compétence standard (pas d'affichage spécial)
- `> 1` : Compétence pondérée (affichage d'un badge, ex: ×2, ×3)

## Développement

```bash
# Lancer le serveur de développement
npm run dev

# Accéder à l'application
# Ouvrir http://localhost:5173 dans votre navigateur
```

## Build

```bash
# Créer le build de production
npm run build

# Le résultat est dans le dossier /dist
```

## Packaging SCORM

### 1. Créer le manifeste SCORM

Créez un fichier `imsmanifest.xml` à la racine du dossier `dist` après le build :

#### Pour SCORM 1.2 :

```xml
<?xml version="1.0" encoding="UTF-8"?>
<manifest identifier="com.evaluation.brasage" version="1.0"
          xmlns="http://www.imsproject.org/xsd/imscp_rootv1p1p2"
          xmlns:adlcp="http://www.adlnet.org/xsd/adlcp_rootv1p2"
          xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
          xsi:schemaLocation="http://www.imsproject.org/xsd/imscp_rootv1p1p2 imscp_rootv1p1p2.xsd
                              http://www.imsglobal.org/xsd/imsmd_rootv1p2p1 imsmd_rootv1p2p1.xsd
                              http://www.adlnet.org/xsd/adlcp_rootv1p2 adlcp_rootv1p2.xsd">
  <metadata>
    <schema>ADL SCORM</schema>
    <schemaversion>1.2</schemaversion>
  </metadata>
  <organizations default="org1">
    <organization identifier="org1">
      <title>Évaluation des compétences - Brasage</title>
      <item identifier="item1" identifierref="resource1">
        <title>Évaluation Brasage</title>
      </item>
    </organization>
  </organizations>
  <resources>
    <resource identifier="resource1" type="webcontent" adlcp:scormtype="sco" href="index.html">
      <file href="index.html"/>
      <!-- Ajouter tous les fichiers du build -->
    </resource>
  </resources>
</manifest>
```

#### Pour SCORM 2004 :

```xml
<?xml version="1.0" encoding="UTF-8"?>
<manifest identifier="com.evaluation.brasage" version="1.0"
          xmlns="http://www.imsglobal.org/xsd/imscp_v1p1"
          xmlns:adlcp="http://www.adlnet.org/xsd/adlcp_v1p3"
          xmlns:adlseq="http://www.adlnet.org/xsd/adlseq_v1p3"
          xmlns:adlnav="http://www.adlnet.org/xsd/adlnav_v1p3"
          xmlns:imsss="http://www.imsglobal.org/xsd/imsss"
          xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
          xsi:schemaLocation="http://www.imsglobal.org/xsd/imscp_v1p1 imscp_v1p1.xsd
                              http://www.adlnet.org/xsd/adlcp_v1p3 adlcp_v1p3.xsd
                              http://www.adlnet.org/xsd/adlseq_v1p3 adlseq_v1p3.xsd
                              http://www.adlnet.org/xsd/adlnav_v1p3 adlnav_v1p3.xsd
                              http://www.imsglobal.org/xsd/imsss imsss_v1p0.xsd">
  <metadata>
    <schema>ADL SCORM</schema>
    <schemaversion>2004 4th Edition</schemaversion>
  </metadata>
  <organizations default="org1">
    <organization identifier="org1">
      <title>Évaluation des compétences - Brasage</title>
      <item identifier="item1" identifierref="resource1">
        <title>Évaluation Brasage</title>
      </item>
    </organization>
  </organizations>
  <resources>
    <resource identifier="resource1" type="webcontent" adlcp:scormType="sco" href="index.html">
      <file href="index.html"/>
      <!-- Ajouter tous les fichiers du build -->
    </resource>
  </resources>
</manifest>
```

### 2. Créer le package ZIP

```bash
cd dist
zip -r ../evaluation-brasage-scorm.zip *
```

### 3. Importer dans votre LMS

Le fichier `evaluation-brasage-scorm.zip` peut être importé dans votre plateforme LMS (Moodle, Canvas, etc.).

## Structure du projet

```
/
├── public/
│   ├── config.json              # Configuration globale
│   └── data/
│       └── competences.json     # Données des compétences
├── src/
│   ├── components/              # Composants React
│   │   ├── Header.jsx
│   │   ├── Sidebar.jsx
│   │   ├── EvaluationGrid.jsx
│   │   ├── LikertScale.jsx
│   │   ├── EvaluationForm.jsx
│   │   └── ConfirmationDialog.jsx
│   ├── services/
│   │   └── scorm/               # API SCORM isolée
│   │       ├── scormAPI.js
│   │       ├── scorm12Adapter.js
│   │       └── scorm2004Adapter.js
│   ├── utils/
│   │   └── scoreCalculator.js   # Calcul du score
│   ├── App.jsx                  # Composant principal
│   ├── main.jsx                 # Point d'entrée
│   └── index.css                # Styles globaux
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

## Calcul du score

Le score est calculé selon la formule suivante :

```
Score = Σ (valeur_likert × pondération) / Σ (pondérations_max) × 100

Avec :
- Non acquis = 0
- Acquis = 1
- Maîtrise = 2
- pondération_max = pondération × 2
```

**Exemple :**
- Compétence 1 (×1) : Acquis (1) → 1 × 1 = 1 / 2 possible
- Compétence 2 (×2) : Maîtrise (2) → 2 × 2 = 4 / 4 possible
- **Total** : 5 / 6 = 83/100

## Accessibilité (WCAG 2.1 AA)

L'application respecte les critères WCAG 2.1 niveau AA :

- Navigation complète au clavier (Tab, Escape, Enter)
- Attributs ARIA sur tous les éléments interactifs
- Contraste des couleurs ≥ 4.5:1
- Focus visibles
- Labels explicites
- Messages d'erreur associés (aria-describedby)
- Structure sémantique HTML5

## Mode développement sans SCORM

Si l'API SCORM n'est pas détectée (développement local), l'application fonctionne en mode simulation :
- Nom de l'apprenant : "Utilisateur de test"
- Les données sont simulées dans la console
- Toutes les fonctionnalités restent testables

## Support

Pour toute question ou problème :
1. Vérifier la configuration dans `/public/config.json`
2. Vérifier les données dans `/public/data/competences.json`
3. Consulter la console du navigateur pour les erreurs SCORM

## Licence

Ce projet est développé pour un usage interne de formation.
