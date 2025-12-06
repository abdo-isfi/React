import express from 'express';
import {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  patchProduct,
  deleteProduct
} from '../controllers/products.controller.js';
import {
  validateProductCreation,
  validateProductUpdate,
  validateProductPartialUpdate,
  validateProductId
} from '../middleware/validation.js';

const router = express.Router();

// GET /api/products - Get all products
router.get('/', getAllProducts);

// GET /api/products/:id - Get product by ID
router.get('/:id', validateProductId, getProductById);

// POST /api/products - Create new product
router.post('/', validateProductCreation, createProduct);

// PUT /api/products/:id - Replace product (full update)
router.put('/:id', validateProductId, validateProductUpdate, updateProduct);

// PATCH /api/products/:id - Partial update
router.patch('/:id', validateProductId, validateProductPartialUpdate, patchProduct);

// DELETE /api/products/:id - Delete product
router.delete('/:id', validateProductId, deleteProduct);

export default router;
