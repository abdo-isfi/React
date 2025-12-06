# Product Management - Frontend

Application React pour la gestion des produits.

## 🚀 Installation

```bash
# Installer les dépendances
npm install

# Démarrer le serveur de développement
npm run dev
```

L'application sera accessible sur `http://localhost:5173`

## ⚙️ Configuration

Le frontend est configuré pour communiquer avec le backend sur `http://localhost:5000`.

Assurez-vous que le backend est démarré avant de lancer le frontend.

## ✨ Fonctionnalités

- ✅ Liste de tous les produits
- ✅ Ajout de nouveaux produits
- ✅ Modification de produits existants
- ✅ Suppression de produits
- ✅ Recherche par nom/description
- ✅ Filtrage par catégorie
- ✅ Interface moderne et responsive
- ✅ Validation des formulaires
- ✅ Gestion des erreurs

## 📦 Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── ProductCard.jsx
│   │   ├── ProductCard.css
│   │   ├── ProductForm.jsx
│   │   ├── ProductForm.css
│   │   ├── ProductList.jsx
│   │   └── ProductList.css
│   ├── services/
│   │   └── api.js
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
└── package.json
```

## 🎨 Design

L'application utilise un thème sombre moderne avec:
- Gradients vibrants
- Animations fluides
- Design responsive
- Indicateurs visuels de stock
- Badges de catégories colorés
