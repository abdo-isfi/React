# Product Management API - Backend

REST API pour la gestion des produits avec Node.js, Express et MySQL.

## 🚀 Installation

```bash
# Installer les dépendances
npm install

# Configurer la base de données
# Modifier le fichier .env si nécessaire

# Démarrer le serveur
npm run dev
```

## 📊 Base de données

Le serveur créera automatiquement la base de données et la table `products` au démarrage.

### Peupler la base avec des données d'exemple

```bash
npm run seed
```

## 🛠️ Endpoints API

Base URL: `http://localhost:5000/api/products`

| Méthode | URL | Description | Codes de réponse |
|---------|-----|-------------|------------------|
| GET | `/api/products` | Récupérer tous les produits | 200 |
| GET | `/api/products/:id` | Récupérer un produit par ID | 200, 404 |
| POST | `/api/products` | Créer un nouveau produit | 201, 400 |
| PUT | `/api/products/:id` | Remplacer un produit | 200, 400, 404 |
| PATCH | `/api/products/:id` | Modifier partiellement | 200, 400, 404 |
| DELETE | `/api/products/:id` | Supprimer un produit | 204, 404 |

## 📝 Schéma Produit

```json
{
  "id": 1,
  "name": "Clavier mécanique",
  "price": 79.99,
  "stock": 12,
  "category": "informatique",
  "description": "Description optionnelle",
  "imageUrl": "https://example.com/image.jpg",
  "createdAt": "2024-12-05T10:00:00.000Z",
  "updatedAt": "2024-12-05T10:00:00.000Z"
}
```

## ✅ Validation

- `name`: requis, chaîne non vide
- `price`: requis, nombre > 0
- `stock`: entier ≥ 0 (défaut: 0)
- `category`: requis, chaîne non vide
- `description`: optionnel
- `imageUrl`: optionnel

## 🔍 Exemples d'utilisation

### Créer un produit

```bash
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Souris gaming",
    "price": 49.99,
    "stock": 20,
    "category": "informatique"
  }'
```

### Modifier partiellement

```bash
curl -X PATCH http://localhost:5000/api/products/1 \
  -H "Content-Type: application/json" \
  -d '{"price": 59.99}'
```

## 📦 Structure du projet

```
backend/
├── src/
│   ├── config/
│   │   └── db.js              # Configuration MySQL
│   ├── controllers/
│   │   └── products.controller.js
│   ├── middleware/
│   │   └── validation.js
│   ├── models/
│   │   └── products.model.js
│   ├── routes/
│   │   └── products.routes.js
│   ├── seed/
│   │   └── seedData.js
│   └── server.js              # Point d'entrée
├── .env
├── .gitignore
└── package.json
```
