#!/bin/bash

# Script de création du package SCORM
# Usage: ./package-scorm.sh [1.2|2004]

VERSION=${1:-"1.2"}

echo "======================================"
echo "Création du package SCORM ${VERSION}"
echo "======================================"

# Vérifier que le build existe
if [ ! -d "dist" ]; then
  echo "❌ Le dossier dist n'existe pas. Veuillez exécuter 'npm run build' d'abord."
  exit 1
fi

# Copier le bon manifest dans dist
if [ "$VERSION" = "1.2" ]; then
  echo "📄 Copie du manifest SCORM 1.2..."
  cp imsmanifest-scorm12.xml dist/imsmanifest.xml
elif [ "$VERSION" = "2004" ]; then
  echo "📄 Copie du manifest SCORM 2004..."
  cp imsmanifest-scorm2004.xml dist/imsmanifest.xml
else
  echo "❌ Version invalide. Utilisez '1.2' ou '2004'"
  exit 1
fi

# Créer le package ZIP
echo "📦 Création du package ZIP..."
cd dist
zip -r ../evaluation-brasage-scorm-${VERSION}.zip * -q
cd ..

# Vérification
if [ -f "evaluation-brasage-scorm-${VERSION}.zip" ]; then
  FILE_SIZE=$(du -h "evaluation-brasage-scorm-${VERSION}.zip" | cut -f1)
  echo "✅ Package créé avec succès !"
  echo "📦 Fichier: evaluation-brasage-scorm-${VERSION}.zip (${FILE_SIZE})"
  echo ""
  echo "Vous pouvez maintenant importer ce fichier dans votre plateforme LMS."
else
  echo "❌ Erreur lors de la création du package"
  exit 1
fi
