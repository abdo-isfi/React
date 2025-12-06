#!/bin/bash

# Quick Start Script for Product Management System

echo "🚀 Product Management System - Quick Start"
echo "=========================================="
echo ""

# Check if MySQL is running
if ! command -v mysql &> /dev/null; then
    echo "❌ MySQL is not installed. Please install MySQL first."
    exit 1
fi

echo "📋 Step 1: MySQL Configuration"
echo "Please ensure you have configured MySQL credentials in backend/.env"
echo "See MYSQL_SETUP.md for detailed instructions."
echo ""
read -p "Have you configured MySQL? (y/n) " -n 1 -r
echo ""
if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    echo "Please configure MySQL first. See MYSQL_SETUP.md"
    exit 1
fi

echo ""
echo "📦 Step 2: Installing Backend Dependencies"
cd backend
if [ ! -d "node_modules" ]; then
    npm install
    if [ $? -ne 0 ]; then
        echo "❌ Backend installation failed"
        exit 1
    fi
    echo "✅ Backend dependencies installed"
else
    echo "✅ Backend dependencies already installed"
fi

echo ""
echo "📦 Step 3: Installing Frontend Dependencies"
cd ../frontend
if [ ! -d "node_modules" ]; then
    npm install
    if [ $? -ne 0 ]; then
        echo "❌ Frontend installation failed"
        exit 1
    fi
    echo "✅ Frontend dependencies installed"
else
    echo "✅ Frontend dependencies already installed"
fi

echo ""
echo "🌱 Step 4: Seeding Database (Optional)"
read -p "Do you want to seed the database with sample data? (y/n) " -n 1 -r
echo ""
if [[ $REPLY =~ ^[Yy]$ ]]; then
    cd ../backend
    npm run seed
    if [ $? -eq 0 ]; then
        echo "✅ Database seeded successfully"
    else
        echo "⚠️  Database seeding failed. You can try again later with: cd backend && npm run seed"
    fi
fi

echo ""
echo "✅ Setup Complete!"
echo ""
echo "To start the application:"
echo ""
echo "Terminal 1 - Backend:"
echo "  cd backend && npm run dev"
echo ""
echo "Terminal 2 - Frontend:"
echo "  cd frontend && npm run dev"
echo ""
echo "Then open http://localhost:5173 in your browser"
echo ""
