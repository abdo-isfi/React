#!/bin/bash

# MySQL Setup Script for Product Management System

echo "🔧 MySQL Configuration Setup"
echo "=============================="
echo ""

echo "This script will create a MySQL database and user for the application."
echo ""

# Check if running with sudo
if [ "$EUID" -eq 0 ]; then 
    echo "⚠️  Please run this script WITHOUT sudo"
    echo "The script will prompt for sudo password when needed."
    exit 1
fi

echo "Creating database and user..."
echo ""

# Create SQL commands
SQL_COMMANDS="
CREATE DATABASE IF NOT EXISTS products_db;
CREATE USER IF NOT EXISTS 'products_user'@'localhost' IDENTIFIED BY 'products_pass123';
GRANT ALL PRIVILEGES ON products_db.* TO 'products_user'@'localhost';
FLUSH PRIVILEGES;
SELECT 'Database and user created successfully!' AS Status;
"

# Execute SQL commands
echo "$SQL_COMMANDS" | sudo mysql

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ MySQL configuration successful!"
    echo ""
    echo "Updating backend/.env file..."
    
    # Update .env file
    cat > .env << 'EOF'
# Server Configuration
PORT=5000

# MySQL Database Configuration
DB_HOST=localhost
DB_USER=products_user
DB_PASSWORD=products_pass123
DB_NAME=products_db
DB_PORT=3306
EOF
    
    echo "✅ Configuration file updated!"
    echo ""
    echo "🎉 Setup complete! You can now start the backend server:"
    echo "   npm run dev"
    echo ""
else
    echo ""
    echo "❌ MySQL configuration failed."
    echo ""
    echo "Please try one of these alternatives:"
    echo ""
    echo "1. Run: sudo mysql"
    echo "   Then execute these SQL commands:"
    echo ""
    echo "$SQL_COMMANDS"
    echo ""
    echo "2. Or manually update backend/.env with your MySQL credentials"
    exit 1
fi
