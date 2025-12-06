# Product Management System

Système complet de gestion des produits avec API REST (Node.js + Express + MySQL) et interface React.

## 📋 Prérequis

- Node.js (v16 ou supérieur)
- MySQL (v5.7 ou supérieur)
- npm ou yarn

## 🚀 Installation

### 1. Configuration de MySQL

Créez la base de données MySQL:

```sql
CREATE DATABASE products_db;
```

Si vous avez un mot de passe MySQL, modifiez le fichier `backend/.env`:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=votre_mot_de_passe
DB_NAME=products_db
DB_PORT=3306
```

### 2. Installation du Backend

```bash
cd backend
npm install
```

### 3. Installation du Frontend

```bash
cd frontend
npm install
```

## 🎯 Démarrage

### Option 1: Démarrage manuel

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

Le backend démarre sur `http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

Le frontend démarre sur `http://localhost:5173`

### Option 2: Peupler la base avec des données d'exemple

```bash
cd backend
npm run seed
```

## 📚 Documentation API

### Endpoints disponibles

| Méthode | URL | Description |
|---------|-----|-------------|
| GET | `/api/products` | Liste tous les produits |
| GET | `/api/products/:id` | Récupère un produit |
| POST | `/api/products` | Crée un produit |
| PUT | `/api/products/:id` | Remplace un produit |
| PATCH | `/api/products/:id` | Modifie partiellement |
| DELETE | `/api/products/:id` | Supprime un produit |

### Exemple de produit

```json
{
  "name": "Clavier mécanique",
  "price": 79.99,
  "stock": 12,
  "category": "informatique",
  "description": "Description optionnelle",
  "imageUrl": "https://example.com/image.jpg"
}
```

## 🧪 Tests avec curl

```bash
# Santé du serveur
curl http://localhost:5000/health

# Liste des produits
curl http://localhost:5000/api/products

# Créer un produit
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Product",
    "price": 99.99,
    "stock": 10,
    "category": "informatique"
  }'
```

## 🎨 Fonctionnalités Frontend

- ✅ Liste des produits avec images
- ✅ Ajout de nouveaux produits
- ✅ Modification de produits
- ✅ Suppression de produits
- ✅ Recherche par nom/description
- ✅ Filtrage par catégorie
- ✅ Interface moderne et responsive
- ✅ Validation des formulaires
- ✅ Indicateurs de stock

## 📁 Structure du Projet

```
Mini-projet Backend — API Produits/
├── backend/
│   ├── src/
│   │   ├── config/         # Configuration DB
│   │   ├── controllers/    # Logique métier
│   │   ├── middleware/     # Validation
│   │   ├── models/         # Modèles de données
│   │   ├── routes/         # Routes API
│   │   ├── seed/           # Données d'exemple
│   │   └── server.js       # Point d'entrée
│   ├── .env
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/     # Composants React
    │   ├── services/       # API client
    │   ├── App.jsx
    │   └── main.jsx
    ├── index.html
    └── package.json
```

## 🔧 Dépannage

### Erreur: Access denied for user 'root'@'localhost'

Modifiez `backend/.env` avec vos identifiants MySQL corrects.

### Erreur: Cannot connect to MySQL

Vérifiez que MySQL est démarré:
```bash
sudo service mysql start
# ou
sudo systemctl start mysql
```

### Port déjà utilisé

Si le port 5000 ou 5173 est occupé, modifiez:
- Backend: `PORT` dans `backend/.env`
- Frontend: `server.port` dans `frontend/vite.config.js`

## 📝 Technologies Utilisées

**Backend:**
- Node.js
- Express.js
- MySQL2
- CORS
- dotenv

**Frontend:**
- React 18
- Vite
- Axios
- CSS moderne avec gradients

## 👨‍💻 Développement

Le projet utilise:
- ES Modules (`type: "module"`)
- Nodemon pour le hot-reload backend
- Vite HMR pour le hot-reload frontend
- Validation côté serveur et client
