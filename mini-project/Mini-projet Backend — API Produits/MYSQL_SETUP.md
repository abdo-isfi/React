# Configuration MySQL pour le Projet

## Option 1: Utiliser un utilisateur MySQL existant

Si vous avez déjà un utilisateur MySQL configuré, modifiez le fichier `backend/.env`:

```env
DB_HOST=localhost
DB_USER=votre_utilisateur
DB_PASSWORD=votre_mot_de_passe
DB_NAME=products_db
DB_PORT=3306
```

## Option 2: Créer un nouvel utilisateur MySQL

Connectez-vous à MySQL en tant que root:

```bash
sudo mysql -u root
```

Puis exécutez ces commandes SQL:

```sql
-- Créer la base de données
CREATE DATABASE IF NOT EXISTS products_db;

-- Créer un utilisateur (remplacez 'password' par votre mot de passe)
CREATE USER IF NOT EXISTS 'products_user'@'localhost' IDENTIFIED BY 'password';

-- Donner tous les privilèges sur la base products_db
GRANT ALL PRIVILEGES ON products_db.* TO 'products_user'@'localhost';

-- Appliquer les changements
FLUSH PRIVILEGES;

-- Quitter
EXIT;
```

Puis modifiez `backend/.env`:

```env
DB_HOST=localhost
DB_USER=products_user
DB_PASSWORD=password
DB_NAME=products_db
DB_PORT=3306
```

## Option 3: Utiliser root avec sudo (Ubuntu/Debian)

Sur certains systèmes, root MySQL utilise auth_socket. Pour utiliser root:

```bash
sudo mysql
```

```sql
ALTER USER 'root'@'localhost' IDENTIFIED WITH mysql_native_password BY 'nouveau_mot_de_passe';
FLUSH PRIVILEGES;
EXIT;
```

Puis dans `backend/.env`:

```env
DB_USER=root
DB_PASSWORD=nouveau_mot_de_passe
```

## Vérification

Après configuration, testez la connexion:

```bash
cd backend
npm run seed
```

Si tout fonctionne, vous verrez:
```
✅ Connected to MySQL database
✅ Products table ready
✅ Successfully seeded 12 products
```

## Démarrage du serveur

```bash
cd backend
npm run dev
```

Vous devriez voir:
```
✅ Connected to MySQL database
✅ Products table ready
🚀 Server is running on http://localhost:5000
```
