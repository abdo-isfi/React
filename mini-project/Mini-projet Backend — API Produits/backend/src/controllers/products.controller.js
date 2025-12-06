import ProductModel from '../models/products.model.js';

// GET /api/products - Get all products
export const getAllProducts = async (req, res) => {
  try {
    const products = await ProductModel.findAll();
    res.status(200).json(products);
  } catch (error) {
    console.error('Error in getAllProducts:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to fetch products'
    });
  }
};

// GET /api/products/:id - Get product by ID
export const getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await ProductModel.findById(id);
    
    if (!product) {
      return res.status(404).json({
        error: 'Product not found',
        message: `No product found with ID ${id}`
      });
    }
    
    res.status(200).json(product);
  } catch (error) {
    console.error('Error in getProductById:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to fetch product'
    });
  }
};

// POST /api/products - Create new product
export const createProduct = async (req, res) => {
  try {
    const productData = req.body;
    const newProduct = await ProductModel.create(productData);
    
    res.status(201).json(newProduct);
  } catch (error) {
    console.error('Error in createProduct:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to create product'
    });
  }
};

// PUT /api/products/:id - Replace product (full update)
export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const productData = req.body;
    
    // Check if product exists
    const exists = await ProductModel.existsById(id);
    if (!exists) {
      return res.status(404).json({
        error: 'Product not found',
        message: `No product found with ID ${id}`
      });
    }
    
    const updatedProduct = await ProductModel.update(id, productData);
    
    res.status(200).json(updatedProduct);
  } catch (error) {
    console.error('Error in updateProduct:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to update product'
    });
  }
};

// PATCH /api/products/:id - Partial update
export const patchProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const fields = req.body;
    
    // Check if product exists
    const exists = await ProductModel.existsById(id);
    if (!exists) {
      return res.status(404).json({
        error: 'Product not found',
        message: `No product found with ID ${id}`
      });
    }
    
    const updatedProduct = await ProductModel.partialUpdate(id, fields);
    
    res.status(200).json(updatedProduct);
  } catch (error) {
    console.error('Error in patchProduct:', error);
    
    // Handle specific validation errors
    if (error.message.includes('No valid fields')) {
      return res.status(400).json({
        error: 'Validation failed',
        message: error.message
      });
    }
    
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to update product'
    });
  }
};

// DELETE /api/products/:id - Delete product
export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Check if product exists
    const exists = await ProductModel.existsById(id);
    if (!exists) {
      return res.status(404).json({
        error: 'Product not found',
        message: `No product found with ID ${id}`
      });
    }
    
    await ProductModel.delete(id);
    
    // Return 204 No Content on successful deletion
    res.status(204).send();
  } catch (error) {
    console.error('Error in deleteProduct:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to delete product'
    });
  }
};
