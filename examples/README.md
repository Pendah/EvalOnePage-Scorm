# Exemples de fichiers de compétences

Ce dossier contient des exemples de fichiers de compétences pour différents domaines de formation.

## Fichiers disponibles

### 1. `competences-soudure-avancee.json`
Évaluation avancée des compétences en brasage électronique.

**Catégories :**
- Préparation et sécurité
- Techniques de brasage CMS (Surface Mount)
- Techniques de brasage THT (Traversant)
- Dessoudage et reprise
- Contrôle qualité et finition
- Techniques avancées

**Total :** 23 compétences, pondération de 1 à 4

### 2. `competences-developpement-web.json`
Évaluation des compétences en développement web.

**Catégories :**
- HTML & CSS
- JavaScript
- Frameworks & Libraries
- Backend & API
- Outils & DevOps

**Total :** 20 compétences, pondération de 1 à 3

## Comment utiliser ces exemples

### Option 1 : Remplacer le fichier par défaut

```bash
# Copier un exemple vers le fichier principal
cp examples/competences-soudure-avancee.json public/data/competences.json

# Ou
cp examples/competences-developpement-web.json public/data/competences.json
```

### Option 2 : Créer votre propre fichier

Utilisez ces exemples comme modèles et créez votre propre fichier :

```bash
# Dupliquer un exemple
cp examples/competences-soudure-avancee.json public/data/competences.json

# Éditer avec votre éditeur préféré
nano public/data/competences.json
```

## Structure d'un fichier de compétences

```json
{
  "categories": [
    {
      "id": "cat1",                    // ID unique de la catégorie
      "titre": "Nom de la catégorie",  // Titre affiché
      "competences": [
        {
          "id": "c1",                  // ID unique de la compétence
          "libelle": "Description",     // Description de la compétence
          "ponderation": 2             // Poids (1 = normal, >1 = important)
        }
      ]
    }
  ]
}
```

## Bonnes pratiques

### IDs uniques
- Utilisez des IDs descriptifs : `c1`, `c2`, etc.
- Ne réutilisez jamais un ID dans le même fichier

### Pondération
- `1` : Compétence standard (pas d'affichage spécial)
- `2` : Compétence importante
- `3` : Compétence très importante
- `4` : Compétence critique

**Conseil :** N'utilisez des pondérations élevées que pour 20-30% des compétences.

### Libellés
- Commencez par un verbe d'action
- Soyez précis et concis
- Évitez le jargon inutile

**Exemples :**
- ✅ "Braser des composants CMS avec précision"
- ✅ "Identifier les défauts de soudure"
- ❌ "Savoir braser"
- ❌ "Compétence en brasage"

### Catégories
- Groupez 3 à 8 compétences par catégorie
- Organisez par ordre logique (du simple au complexe)
- Utilisez des titres clairs

## Créer un fichier pour votre domaine

### Exemple : Formation en cuisine

```json
{
  "categories": [
    {
      "id": "cat1",
      "titre": "Techniques de base",
      "competences": [
        {
          "id": "c1",
          "libelle": "Manier les couteaux en toute sécurité",
          "ponderation": 2
        },
        {
          "id": "c2",
          "libelle": "Réaliser les coupes classiques (brunoise, julienne)",
          "ponderation": 2
        },
        {
          "id": "c3",
          "libelle": "Respecter les températures de cuisson",
          "ponderation": 2
        }
      ]
    },
    {
      "id": "cat2",
      "titre": "Sauces et préparations",
      "competences": [
        {
          "id": "c4",
          "libelle": "Préparer une sauce béchamel",
          "ponderation": 1
        },
        {
          "id": "c5",
          "libelle": "Réaliser une émulsion (mayonnaise, vinaigrette)",
          "ponderation": 2
        }
      ]
    }
  ]
}
```

### Exemple : Formation en conduite

```json
{
  "categories": [
    {
      "id": "cat1",
      "titre": "Maîtrise du véhicule",
      "competences": [
        {
          "id": "c1",
          "libelle": "Effectuer un démarrage en côte",
          "ponderation": 2
        },
        {
          "id": "c2",
          "libelle": "Réaliser un créneau",
          "ponderation": 2
        },
        {
          "id": "c3",
          "libelle": "Conduire en circulation dense",
          "ponderation": 3
        }
      ]
    },
    {
      "id": "cat2",
      "titre": "Sécurité et règles",
      "competences": [
        {
          "id": "c4",
          "libelle": "Respecter les distances de sécurité",
          "ponderation": 3
        },
        {
          "id": "c5",
          "libelle": "Anticiper les situations dangereuses",
          "ponderation": 3
        }
      ]
    }
  ]
}
```

## Validation

Pour vérifier que votre fichier JSON est valide :

```bash
# Avec Node.js
node -e "console.log(JSON.parse(require('fs').readFileSync('public/data/competences.json')))"

# Ou utilisez un validateur en ligne comme jsonlint.com
```

## Besoin d'aide ?

Si vous avez besoin d'aide pour créer un fichier de compétences pour votre domaine :
1. Consultez les exemples fournis
2. Identifiez les catégories principales de votre formation
3. Listez 3 à 8 compétences par catégorie
4. Définissez la pondération (importance) de chaque compétence
5. Créez le fichier JSON en suivant la structure

## Partage

Si vous créez un fichier de compétences intéressant, n'hésitez pas à le partager pour enrichir cette collection d'exemples !
