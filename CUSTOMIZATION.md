# Guide de personnalisation

Ce document explique comment personnaliser l'application selon vos besoins.

## 1. Modifier les couleurs et le style

### Couleurs principales

Les couleurs sont définies dans TailwindCSS. Pour les modifier :

**Header et éléments principaux** (actuellement bleu) :
- Fichier : `src/components/Header.jsx`
- Classes : `bg-blue-600`, `hover:bg-blue-700`, `text-blue-600`
- Remplacer `blue` par : `red`, `green`, `purple`, `indigo`, `pink`, etc.

**Pondération** (actuellement violet) :
- Fichier : `src/components/EvaluationGrid.jsx`
- Classes : `bg-purple-100 text-purple-800`

### Personnalisation avancée des couleurs

Éditer `tailwind.config.js` :

```js
export default {
  theme: {
    extend: {
      colors: {
        'primary': '#your-color',
        'secondary': '#your-color',
      }
    },
  },
}
```

## 2. Ajouter des champs personnalisés

### Ajouter un champ supplémentaire au formulaire

**Exemple : Ajouter un champ "Date de formation"**

1. Modifier `src/App.jsx` :

```jsx
const [formationDate, setFormationDate] = useState('');
```

2. Modifier `src/components/EvaluationForm.jsx` :

```jsx
<div className="mb-4">
  <label htmlFor="formation-date" className="block text-sm font-semibold mb-2">
    Date de formation
  </label>
  <input
    type="date"
    id="formation-date"
    value={formationDate}
    onChange={(e) => setFormationDate(e.target.value)}
    className="w-full px-4 py-2 border rounded-md"
  />
</div>
```

3. Sauvegarder dans SCORM (dans `handleConfirm` de `App.jsx`) :

```jsx
const dataToSave = {
  responses,
  remarks,
  formationDate,  // Ajouter ici
  score: currentScore,
  timestamp: new Date().toISOString()
};
```

## 3. Modifier l'échelle de Likert

### Passer à 5 niveaux au lieu de 3

1. Modifier `/public/config.json` :

```json
{
  "evaluation": {
    "niveaux": {
      "niveau1": { "label": "Non acquis", "valeur": 0 },
      "niveau2": { "label": "En cours", "valeur": 1 },
      "niveau3": { "label": "Acquis", "valeur": 2 },
      "niveau4": { "label": "Maîtrise", "valeur": 3 },
      "niveau5": { "label": "Expert", "valeur": 4 }
    }
  }
}
```

2. Modifier `src/components/LikertScale.jsx` :

```jsx
const niveauxArray = [
  { key: 'niveau1', ...niveaux.niveau1 },
  { key: 'niveau2', ...niveaux.niveau2 },
  { key: 'niveau3', ...niveaux.niveau3 },
  { key: 'niveau4', ...niveaux.niveau4 },
  { key: 'niveau5', ...niveaux.niveau5 },
];
```

3. Modifier le calcul dans `src/utils/scoreCalculator.js` :

```jsx
// Le score maximum par compétence est 4 (Expert) × pondération
ponderationTotale += 4 * competence.ponderation;
```

## 4. Ajouter des validations personnalisées

### Exemple : Remarques minimum 50 caractères

Dans `src/components/EvaluationForm.jsx` :

```jsx
const MIN_REMARKS_LENGTH = 50;

const handleRemarksChange = (e) => {
  onRemarksChange(e.target.value);
  if (showValidationError && e.target.value.trim().length >= MIN_REMARKS_LENGTH) {
    setShowValidationError(false);
  }
};
```

Et dans la validation :

```jsx
{showValidationError && remarks.trim().length < MIN_REMARKS_LENGTH && (
  <p className="mt-2 text-sm text-red-600">
    Les remarques doivent contenir au moins {MIN_REMARKS_LENGTH} caractères.
  </p>
)}
```

## 5. Personnaliser les messages

### Modifier le titre de l'application

Éditer `index.html` :

```html
<title>Votre titre personnalisé</title>
```

Et `src/components/Header.jsx` :

```jsx
<h1 className="text-xl md:text-2xl font-bold">
  Votre titre personnalisé
</h1>
```

### Messages de confirmation

Éditer `src/components/ConfirmationDialog.jsx` pour personnaliser les textes.

## 6. Exporter les résultats en PDF

Vous pouvez ajouter une fonctionnalité d'export PDF :

1. Installer la librairie :

```bash
npm install jspdf jspdf-autotable
```

2. Créer une fonction d'export dans `src/utils/pdfExport.js` :

```jsx
import jsPDF from 'jspdf';
import 'jspdf-autotable';

export function exportToPDF(studentName, categories, responses, remarks, score) {
  const doc = new jsPDF();

  doc.text(`Évaluation - ${studentName}`, 14, 15);
  doc.text(`Score: ${score}/100`, 14, 25);

  // Ajouter les compétences...

  doc.save(`evaluation-${studentName}.pdf`);
}
```

## 7. Ajouter des statistiques visuelles

### Graphique de distribution

Installer Chart.js :

```bash
npm install chart.js react-chartjs-2
```

Créer un composant `StatsChart.jsx` pour afficher la distribution des niveaux.

## 8. Mode sombre (Dark mode)

Ajouter une configuration dans TailwindCSS :

1. Modifier `tailwind.config.js` :

```js
export default {
  darkMode: 'class',
  // ...
}
```

2. Ajouter un toggle dans le Header
3. Utiliser les classes `dark:bg-gray-800 dark:text-white`

## 9. Multilingue

1. Installer react-i18next :

```bash
npm install react-i18next i18next
```

2. Créer des fichiers de traduction dans `/public/locales/`
3. Configurer i18next dans l'application

## 10. Sauvegarder localement (sans SCORM)

Modifier `src/services/scorm/scormAPI.js` pour ajouter une sauvegarde localStorage :

```jsx
saveSuspendData(data) {
  if (!this.adapter) {
    // Sauvegarder en localStorage
    localStorage.setItem('evaluation_data', JSON.stringify(data));
    return true;
  }
  return this.adapter.saveSuspendData(data);
}

loadSuspendData() {
  if (!this.adapter) {
    const data = localStorage.getItem('evaluation_data');
    return data ? JSON.parse(data) : null;
  }
  return this.adapter.loadSuspendData();
}
```

## Support

Pour toute question sur la personnalisation, consultez la documentation officielle :
- [TailwindCSS](https://tailwindcss.com/docs)
- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
