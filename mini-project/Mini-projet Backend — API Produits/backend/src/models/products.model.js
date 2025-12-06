import pool from '../config/db.js';

class ProductModel {
  // Get all products
  static async findAll() {
    try {
      const [rows] = await pool.query(
        'SELECT * FROM products ORDER BY createdAt DESC'
      );
      return rows;
    } catch (error) {
      throw new Error(`Error fetching products: ${error.message}`);
    }
  }

  // Get product by ID
  static async findById(id) {
    try {
      const [rows] = await pool.query(
        'SELECT * FROM products WHERE id = ?',
        [id]
      );
      return rows[0] || null;
    } catch (error) {
      throw new Error(`Error fetching product: ${error.message}`);
    }
  }

  // Check if product exists
  static async existsById(id) {
    try {
      const [rows] = await pool.query(
        'SELECT id FROM products WHERE id = ?',
        [id]
      );
      return rows.length > 0;
    } catch (error) {
      throw new Error(`Error checking product existence: ${error.message}`);
    }
  }

  // Create new product
  static async create(productData) {
    try {
      const { name, price, stock, category, description, imageUrl } = productData;
      
      const [result] = await pool.query(
        `INSERT INTO products (name, price, stock, category, description, imageUrl) 
         VALUES (?, ?, ?, ?, ?, ?)`,
        [name, price, stock || 0, category, description || null, imageUrl || null]
      );
      
      // Return the created product
      return await this.findById(result.insertId);
    } catch (error) {
      throw new Error(`Error creating product: ${error.message}`);
    }
  }

  // Update product (PUT - full replacement)
  static async update(id, productData) {
    try {
      const { name, price, stock, category, description, imageUrl } = productData;
      
      const [result] = await pool.query(
        `UPDATE products 
         SET name = ?, price = ?, stock = ?, category = ?, description = ?, imageUrl = ?
         WHERE id = ?`,
        [name, price, stock, category, description || null, imageUrl || null, id]
      );
      
      if (result.affectedRows === 0) {
        return null;
      }
      
      return await this.findById(id);
    } catch (error) {
      throw new Error(`Error updating product: ${error.message}`);
    }
  }

  // Partial update (PATCH)
  static async partialUpdate(id, fields) {
    try {
      // Build dynamic query based on provided fields
      const allowedFields = ['name', 'price', 'stock', 'category', 'description', 'imageUrl'];
      const updates = [];
      const values = [];
      
      for (const [key, value] of Object.entries(fields)) {
        if (allowedFields.includes(key)) {
          updates.push(`${key} = ?`);
          values.push(value);
        }
      }
      
      if (updates.length === 0) {
        throw new Error('No valid fields to update');
      }
      
      values.push(id);
      
      const [result] = await pool.query(
        `UPDATE products SET ${updates.join(', ')} WHERE id = ?`,
        values
      );
      
      if (result.affectedRows === 0) {
        return null;
      }
      
      return await this.findById(id);
    } catch (error) {
      throw new Error(`Error partially updating product: ${error.message}`);
    }
  }

  // Delete product
  static async delete(id) {
    try {
      const [result] = await pool.query(
        'DELETE FROM products WHERE id = ?',
        [id]
      );
      
      return result.affectedRows > 0;
    } catch (error) {
      throw new Error(`Error deleting product: ${error.message}`);
    }
  }

  // Get products by category
  static async findByCategory(category) {
    try {
      const [rows] = await pool.query(
        'SELECT * FROM products WHERE category = ? ORDER BY createdAt DESC',
        [category]
      );
      return rows;
    } catch (error) {
      throw new Error(`Error fetching products by category: ${error.message}`);
    }
  }
}

export default ProductModel;
