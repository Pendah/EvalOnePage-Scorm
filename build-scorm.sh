#!/bin/bash

# Script de création du package SCORM 2004
# Usage: ./build-scorm.sh

echo "🚀 Création du package SCORM 2004..."

# Nettoyer les anciennes builds
echo "🧹 Nettoyage..."
rm -rf dist
rm -f *.zip

# Build de production
echo "⚙️ Build de production..."
npm run build

if [ ! -d "dist" ]; then
    echo "❌ Erreur: Le build a échoué"
    exit 1
fi

# Copier les fichiers SCORM dans dist
echo "📋 Copie des fichiers SCORM..."
cp imsmanifest.xml dist/
cp adlcp_rootv1p3.xsd dist/

# Créer le package ZIP SCORM
echo "📦 Création du package ZIP..."
cd dist
zip -r ../evaluation-brasage-scorm2004.zip . -x "*.DS_Store"
cd ..

echo "✅ Package SCORM créé: evaluation-brasage-scorm2004.zip"
echo "📁 Contenu:"
unzip -l evaluation-brasage-scorm2004.zip | head -20

echo ""
echo "🎯 Le package SCORM 2004 est prêt à être importé dans votre LMS !"
echo "📄 Fichier: evaluation-brasage-scorm2004.zip"