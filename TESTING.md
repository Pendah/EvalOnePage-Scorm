# Guide de test de l'application

Ce document décrit les tests à effectuer pour valider le bon fonctionnement de l'application.

## Tests de développement

### 1. Installation et démarrage

```bash
# Installation
npm install

# Démarrage
npm run dev
```

**Vérifications :**
- ✅ Aucune erreur dans le terminal
- ✅ Application accessible sur http://localhost:5173
- ✅ Affichage du header avec "Utilisateur de test"
- ✅ Menu burger fonctionnel

### 2. Navigation et interface

**Menu burger :**
- ✅ Clic sur le menu burger ouvre le panneau latéral
- ✅ Les 3 niveaux sont affichés avec leurs descriptions
- ✅ Fermeture avec le bouton X
- ✅ Fermeture avec la touche Escape
- ✅ Fermeture en cliquant sur l'overlay

**Responsive :**
- ✅ Tester sur mobile (largeur < 768px)
- ✅ Tester sur tablette (768px - 1024px)
- ✅ Tester sur desktop (> 1024px)

### 3. Évaluation des compétences

**Pour chaque catégorie :**
- ✅ Toutes les compétences sont visibles
- ✅ La pondération s'affiche uniquement si > 1
- ✅ Les boutons radio Likert sont fonctionnels
- ✅ La sélection change visuellement (fond bleu)

**Validation :**
- ✅ Le bouton "Valider" est désactivé par défaut
- ✅ Le bouton s'active une fois toutes les compétences évaluées
- ✅ Message d'erreur si le champ remarques est vide
- ✅ Le formulaire se soumet uniquement si tout est rempli

### 4. Confirmation et envoi

**Popup de confirmation :**
- ✅ S'affiche après clic sur "Valider"
- ✅ Affiche le score calculé
- ✅ Bouton "Annuler" referme le popup
- ✅ Bouton "Confirmer" envoie les données
- ✅ Fermeture avec Escape

**Après validation :**
- ✅ Message de succès
- ✅ Passage en mode lecture
- ✅ Formulaire désactivé
- ✅ Score affiché en vert
- ✅ Bouton "Recommencer" visible (si allowRetake: true)

### 5. Mode lecture et réévaluation

**Mode lecture :**
- ✅ Tous les champs sont désactivés
- ✅ Les sélections précédentes sont visibles
- ✅ Le score est affiché
- ✅ Les remarques sont visibles

**Réévaluation :**
- ✅ Clic sur "Recommencer" demande confirmation
- ✅ Après confirmation, retour au formulaire vide
- ✅ Mode édition réactivé

### 6. Accessibilité

**Navigation clavier :**
- ✅ Tab : navigation entre les éléments
- ✅ Espace : sélection des radio buttons
- ✅ Enter : validation du formulaire
- ✅ Escape : fermeture des modales

**Lecteur d'écran :**
- ✅ Tous les labels sont annoncés
- ✅ Les aria-labels sont présents
- ✅ Les messages d'erreur sont lus

**Contrastes :**
- ✅ Utiliser un outil comme WAVE ou axe DevTools
- ✅ Vérifier que tous les contrastes sont ≥ 4.5:1

## Tests de build

```bash
# Build de production
npm run build

# Vérifications
ls -lh dist/
```

**Vérifications :**
- ✅ Dossier `dist/` créé
- ✅ Fichiers HTML, CSS, JS présents
- ✅ Taille raisonnable (~200 KB total)
- ✅ Aucune erreur de build

## Tests SCORM

### 1. Package SCORM 1.2

```bash
./package-scorm.sh 1.2
```

**Vérifications :**
- ✅ Fichier `evaluation-brasage-scorm-1.2.zip` créé
- ✅ Taille ~60 KB
- ✅ Contenu du ZIP : index.html, assets/, config.json, data/, imsmanifest.xml

**Décompresser et vérifier :**
```bash
unzip -l evaluation-brasage-scorm-1.2.zip
```

### 2. Package SCORM 2004

```bash
./package-scorm.sh 2004
```

**Vérifications identiques au 1.2**

### 3. Test dans un LMS

**Plateformes de test recommandées :**
- SCORM Cloud (https://cloud.scorm.com/) - Gratuit
- Moodle local
- Canvas

**Scénario de test complet :**

1. **Import du package**
   - ✅ Import réussi sans erreur
   - ✅ Métadonnées correctes

2. **Premier lancement**
   - ✅ Nom de l'apprenant récupéré du LMS
   - ✅ Formulaire vide
   - ✅ Toutes les fonctionnalités opérationnelles

3. **Évaluation complète**
   - ✅ Évaluer toutes les compétences
   - ✅ Remplir les remarques
   - ✅ Valider
   - ✅ Score envoyé au LMS

4. **Fermeture et réouverture**
   - ✅ Fermer la fenêtre
   - ✅ Rouvrir le module
   - ✅ Données chargées correctement
   - ✅ Mode lecture activé
   - ✅ Score visible dans le LMS

5. **Réévaluation (si activé)**
   - ✅ Cliquer sur "Recommencer"
   - ✅ Formulaire réinitialisé
   - ✅ Nouvelle évaluation possible
   - ✅ Score mis à jour dans le LMS

## Tests de configuration

### 1. Modifier les compétences

```bash
cp examples/competences-soudure-avancee.json public/data/competences.json
npm run dev
```

**Vérifications :**
- ✅ Nouvelles catégories affichées
- ✅ Toutes les compétences visibles
- ✅ Pondérations correctes

### 2. Changer la version SCORM

Éditer `/public/config.json` :
```json
{ "scorm": { "version": "2004" } }
```

**Vérifications :**
- ✅ Console affiche "SCORM 2004 initialisé"
- ✅ Fonctionnement identique

### 3. Désactiver la réévaluation

Éditer `/public/config.json` :
```json
{ "evaluation": { "allowRetake": false } }
```

**Vérifications :**
- ✅ Bouton "Recommencer" absent en mode lecture

### 4. Échelle à 5 niveaux

```bash
cp examples/config-5-niveaux.json public/config.json
```

⚠️ **Note :** Nécessite modification du composant `LikertScale.jsx`

## Tests de performance

### 1. Lighthouse

```bash
npm run build
npm run preview
```

Ouvrir Chrome DevTools > Lighthouse

**Objectifs :**
- Performance : > 90
- Accessibilité : 100
- Bonnes pratiques : > 90
- SEO : > 80

### 2. Taille du bundle

```bash
npm run build
du -sh dist/*
```

**Objectifs :**
- CSS : < 20 KB
- JS : < 200 KB

## Tests de compatibilité navigateur

### Desktop
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

### Mobile
- ✅ Chrome Android
- ✅ Safari iOS
- ✅ Samsung Internet

## Checklist finale avant déploiement

### Fonctionnel
- [ ] Toutes les compétences sont évaluables
- [ ] Le calcul du score est correct
- [ ] Les données persistent dans SCORM
- [ ] Le mode lecture fonctionne
- [ ] La réévaluation fonctionne (si activée)

### Technique
- [ ] Build sans erreur
- [ ] Linter passe
- [ ] Package SCORM généré
- [ ] Manifest SCORM valide

### UX/UI
- [ ] Interface responsive
- [ ] Navigation fluide
- [ ] Messages clairs
- [ ] Pas d'erreur console

### Accessibilité
- [ ] Navigation clavier OK
- [ ] Lecteur d'écran OK
- [ ] Contrastes OK
- [ ] ARIA correct

### Documentation
- [ ] README à jour
- [ ] Exemples fournis
- [ ] Guide de personnalisation disponible

## Rapport de bug

Si vous rencontrez un problème :

1. **Console navigateur** : Vérifier les erreurs JavaScript
2. **Console SCORM** : Vérifier les erreurs SCORM
3. **Version** : Noter la version de l'application
4. **Navigateur** : Préciser le navigateur et la version
5. **LMS** : Préciser la plateforme LMS utilisée
6. **Étapes** : Décrire les étapes pour reproduire

## Tests automatisés (futur)

À implémenter :
- [ ] Tests unitaires (Jest + React Testing Library)
- [ ] Tests E2E (Playwright)
- [ ] Tests d'accessibilité (axe-core)
- [ ] Tests SCORM (SCORM Cloud API)

---

**Bon testing ! 🧪**
