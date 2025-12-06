-- MySQL Setup Script
-- Run this with: sudo mysql < setup.sql

-- Create database
CREATE DATABASE IF NOT EXISTS products_db;

-- Drop user if exists (to avoid conflicts)
DROP USER IF EXISTS 'products_user'@'localhost';

-- Create user with a strong password
CREATE USER 'products_user'@'localhost' IDENTIFIED BY 'ProductsPass@123';

-- Grant privileges
GRANT ALL PRIVILEGES ON products_db.* TO 'products_user'@'localhost';

-- Apply changes
FLUSH PRIVILEGES;

-- Show success message
SELECT 'MySQL setup completed successfully!' AS Status;
SELECT 'Database: products_db' AS Info;
SELECT 'User: products_user' AS Info;
