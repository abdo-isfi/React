import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Products API service
export const productsAPI = {
  // Get all products
  getAll: async () => {
    try {
      const response = await api.get('/products');
      return response.data;
    } catch (error) {
      throw handleError(error);
    }
  },

  // Get product by ID
  getById: async (id) => {
    try {
      const response = await api.get(`/products/${id}`);
      return response.data;
    } catch (error) {
      throw handleError(error);
    }
  },

  // Create new product
  create: async (productData) => {
    try {
      const response = await api.post('/products', productData);
      return response.data;
    } catch (error) {
      throw handleError(error);
    }
  },

  // Update product (PUT - full replacement)
  update: async (id, productData) => {
    try {
      const response = await api.put(`/products/${id}`, productData);
      return response.data;
    } catch (error) {
      throw handleError(error);
    }
  },

  // Partial update (PATCH)
  partialUpdate: async (id, fields) => {
    try {
      const response = await api.patch(`/products/${id}`, fields);
      return response.data;
    } catch (error) {
      throw handleError(error);
    }
  },

  // Delete product
  delete: async (id) => {
    try {
      await api.delete(`/products/${id}`);
      return true;
    } catch (error) {
      throw handleError(error);
    }
  },
};

// Error handler
function handleError(error) {
  if (error.response) {
    // Server responded with error
    const message = error.response.data?.error || error.response.data?.message || 'Une erreur est survenue';
    const details = error.response.data?.details || [];
    return new Error(details.length > 0 ? `${message}: ${details.join(', ')}` : message);
  } else if (error.request) {
    // Request made but no response
    return new Error('Impossible de contacter le serveur. Vérifiez que le backend est démarré.');
  } else {
    // Something else happened
    return new Error(error.message || 'Une erreur inattendue est survenue');
  }
}

export default api;
