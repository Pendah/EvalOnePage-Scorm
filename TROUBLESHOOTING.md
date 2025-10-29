# Dépannage (Troubleshooting)

Guide de résolution des problèmes courants.

## Problèmes SCORM

### Erreur 404 - Fichiers config.json ou competences.json non trouvés

**Symptômes :**
```
Failed to load resource: the server responded with a status of 404 ()
Erreur lors du chargement: SyntaxError: Unexpected token '<', "<!DOCTYPE "... is not valid JSON
```

**Cause :**
Les chemins absolus (`/config.json`) ne fonctionnent pas dans un contexte SCORM car le package est hébergé dans un sous-dossier du LMS.

**Solution :**
✅ **Déjà corrigé dans le code actuel** : Les chemins utilisent maintenant `./config.json` (relatif) au lieu de `/config.json` (absolu).

Si vous avez ce problème avec une ancienne version :
1. Ouvrir [src/App.jsx](src/App.jsx)
2. Remplacer `fetch('/config.json')` par `fetch('./config.json')`
3. Remplacer `fetch('/data/competences.json')` par `fetch('./data/competences.json')`
4. Rebuild : `npm run build`
5. Recréer le package : `./package-scorm.sh 1.2`

---

### API SCORM non trouvée

**Symptômes :**
```
API SCORM 1.2 non trouvée (mode développement)
```

**Cause :**
L'application n'est pas lancée dans un LMS compatible SCORM.

**Solution :**
- En **développement local** : C'est normal ! L'application fonctionne en mode simulation.
- En **production LMS** : Vérifier que le LMS supporte SCORM 1.2 ou 2004.

---

### Données non sauvegardées dans le LMS

**Symptômes :**
L'évaluation est complétée mais les données ne persistent pas après fermeture.

**Diagnostics :**
1. Ouvrir la console du navigateur
2. Vérifier les messages SCORM
3. Chercher des erreurs de commit

**Solutions :**
- Vérifier que la version SCORM dans `config.json` correspond à celle du LMS
- Vérifier que le LMS autorise l'écriture dans `cmi.suspend_data`
- Certains LMS ont des limites de taille pour `suspend_data` (généralement 4096 caractères)

---

## Problèmes de Build

### npm install échoue

**Symptômes :**
```
npm ERR! code ERESOLVE
npm ERR! ERESOLVE unable to resolve dependency tree
```

**Solutions :**
```bash
# Supprimer node_modules et package-lock.json
rm -rf node_modules package-lock.json

# Réinstaller
npm install

# Ou forcer la résolution
npm install --legacy-peer-deps
```

---

### Build échoue avec erreur de mémoire

**Symptômes :**
```
JavaScript heap out of memory
```

**Solution :**
```bash
# Augmenter la limite mémoire de Node.js
export NODE_OPTIONS="--max-old-space-size=4096"
npm run build
```

---

## Problèmes d'interface

### Les boutons radio ne répondent pas

**Cause :** Probablement en mode lecture.

**Solution :**
- Vérifier si le bouton "Recommencer" est visible
- Si oui, cliquer dessus pour repasser en mode édition

---

### Le bouton "Valider" reste désactivé

**Causes possibles :**
1. Toutes les compétences ne sont pas évaluées
2. Le champ remarques est vide

**Solution :**
- Vérifier que TOUTES les compétences ont une sélection
- Vérifier que le champ remarques contient du texte

---

### Menu burger ne s'ouvre pas

**Solution :**
1. Vérifier la console pour des erreurs JavaScript
2. Essayer de recharger la page
3. Vérifier que TailwindCSS est bien chargé (styles présents)

---

## Problèmes de personnalisation

### Changement de config.json non pris en compte

**Cause :** Le fichier n'est pas copié dans le dossier `dist/` lors du build.

**Solution :**
```bash
# Vérifier que config.json est dans /public
ls -la public/config.json

# Rebuild
npm run build

# Vérifier qu'il est copié
ls -la dist/config.json
```

---

### Modification des compétences non visible

**Solution :**
Même procédure que pour config.json :
```bash
# Éditer
nano public/data/competences.json

# Rebuild
npm run build

# Vérifier
ls -la dist/data/competences.json
```

---

### Erreur JSON lors du chargement des compétences

**Symptômes :**
```
SyntaxError: Unexpected token } in JSON
```

**Cause :** Syntaxe JSON invalide dans le fichier de compétences.

**Solution :**
```bash
# Valider le JSON
node -e "console.log(JSON.parse(require('fs').readFileSync('public/data/competences.json')))"

# Ou utiliser un outil en ligne : jsonlint.com
```

**Erreurs communes :**
- Virgule en trop après le dernier élément
- Guillemets manquants
- Accolades non fermées

---

## Problèmes d'accessibilité

### Navigation clavier ne fonctionne pas

**Vérifications :**
- Tab : passe au champ suivant
- Espace : sélectionne un radio button
- Escape : ferme les modales
- Enter : valide le formulaire

Si ça ne fonctionne pas, ouvrir un ticket (bug).

---

### Lecteur d'écran ne lit pas les labels

**Vérifications :**
1. Ouvrir les DevTools
2. Onglet "Accessibility"
3. Vérifier que les éléments ont des labels ARIA

Si des éléments manquent, c'est un bug à reporter.

---

## Problèmes de performance

### Chargement très lent

**Diagnostics :**
```bash
# Vérifier la taille du build
du -sh dist/

# Vérifier la taille des fichiers JSON
du -sh public/data/competences.json
```

**Solutions :**
- Si `competences.json` > 100 KB : réduire le nombre de compétences
- Vérifier la connexion réseau
- Vérifier les performances du LMS

---

### Application freeze après validation

**Cause possible :** Trop de compétences (calcul du score lourd).

**Solution :**
- Limiter à ~50 compétences maximum
- Vérifier la console pour des erreurs JavaScript

---

## Problèmes de compatibilité navigateur

### Erreur sur Internet Explorer

**Solution :**
Internet Explorer n'est **pas supporté**. Utiliser :
- Chrome 90+
- Firefox 88+
- Edge 90+
- Safari 14+

---

### Problèmes d'affichage sur mobile

**Vérifications :**
1. Vérifier le viewport dans index.html :
```html
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
```

2. Tester en mode responsive dans DevTools

---

## Outils de diagnostic

### Console du navigateur

**Chrome/Firefox/Edge :**
- Windows/Linux : `F12` ou `Ctrl + Shift + I`
- Mac : `Cmd + Option + I`

**Onglets importants :**
- **Console** : Erreurs JavaScript
- **Network** : Requêtes HTTP (404, etc.)
- **Application** : LocalStorage, SessionStorage

### Vérifier le package SCORM

```bash
# Lister le contenu du ZIP
unzip -l evaluation-brasage-scorm-1.2.zip

# Doit contenir :
# - index.html
# - imsmanifest.xml
# - config.json
# - data/competences.json
# - assets/*.js
# - assets/*.css
```

### Tester en local avant upload LMS

```bash
# Build
npm run build

# Servir le dossier dist
cd dist
python3 -m http.server 8000

# Ouvrir http://localhost:8000
```

---

## Logs utiles

### Activer les logs SCORM détaillés

Ajouter dans la console du navigateur :
```javascript
localStorage.setItem('scorm_debug', 'true');
```

Puis recharger la page. Les logs SCORM détaillés apparaîtront.

---

## Besoin d'aide supplémentaire ?

1. **Documentation** : Consultez [README.md](README.md)
2. **Tests** : Suivez [TESTING.md](TESTING.md)
3. **Exemples** : Vérifiez [examples/](examples/)
4. **Console** : Ouvrez la console du navigateur (F12)
5. **LMS** : Vérifiez la documentation de votre LMS

---

## Checklist de dépannage rapide

Avant de chercher plus loin, vérifiez :

- [ ] Node.js version ≥ 18
- [ ] `npm install` a réussi
- [ ] `npm run build` sans erreur
- [ ] Fichiers JSON valides (syntaxe)
- [ ] Package SCORM contient tous les fichiers
- [ ] LMS compatible SCORM 1.2 ou 2004
- [ ] Version SCORM dans config.json correcte
- [ ] Console navigateur ouverte pour voir les erreurs

---

**Si le problème persiste, notez :**
- Version de l'application
- Navigateur et version
- LMS utilisé et version
- Message d'erreur exact
- Étapes pour reproduire
