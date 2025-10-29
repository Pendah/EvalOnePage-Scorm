# Démarrage rapide

## Installation

```bash
npm install
```

## Développement

```bash
npm run dev
```

L'application sera accessible sur [http://localhost:5173](http://localhost:5173)

## Build de production

```bash
npm run build
```

Le résultat sera dans le dossier `dist/`

## Créer un package SCORM

### Option 1 : Script automatique (recommandé)

```bash
# Pour SCORM 1.2
./package-scorm.sh 1.2

# Pour SCORM 2004
./package-scorm.sh 2004
```

### Option 2 : Manuel

```bash
# 1. Build
npm run build

# 2. Copier le manifest
cp imsmanifest-scorm12.xml dist/imsmanifest.xml
# ou
cp imsmanifest-scorm2004.xml dist/imsmanifest.xml

# 3. Créer le ZIP
cd dist
zip -r ../evaluation-brasage-scorm.zip *
cd ..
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

Éditer `/public/data/competences.json`

### Personnaliser les libellés d'évaluation

Éditer les niveaux dans `/public/config.json` :

```json
{
  "evaluation": {
    "niveaux": {
      "niveau1": {
        "label": "Votre libellé",
        "description": "Votre description",
        "valeur": 0
      }
    }
  }
}
```

### Autoriser/interdire la réévaluation

Dans `/public/config.json` :

```json
{
  "evaluation": {
    "allowRetake": true  // ou false
  }
}
```

## Vérification de la qualité du code

```bash
npm run lint
```

## Structure des fichiers importants

```
/public
  config.json              ← Configuration globale
  /data
    competences.json       ← Compétences à évaluer

/src/services/scorm        ← API SCORM (isolée)
/src/utils                 ← Calcul du score
/src/components            ← Composants React
```

## Support

Consultez le [README.md](README.md) pour plus de détails.
