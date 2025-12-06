import { useState, useEffect } from 'react';
import { productsAPI } from './services/api';
import ProductList from './components/ProductList';
import ProductForm from './components/ProductForm';
import './App.css';

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [filterCategory, setFilterCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Load products on mount
  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await productsAPI.getAll();
      setProducts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateProduct = async (productData) => {
    try {
      await productsAPI.create(productData);
      await loadProducts();
      setShowForm(false);
      alert('Produit créé avec succès !');
    } catch (err) {
      alert(`Erreur: ${err.message}`);
    }
  };

  const handleUpdateProduct = async (id, productData) => {
    try {
      await productsAPI.update(id, productData);
      await loadProducts();
      setEditingProduct(null);
      setShowForm(false);
      alert('Produit modifié avec succès !');
    } catch (err) {
      alert(`Erreur: ${err.message}`);
    }
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
      return;
    }

    try {
      await productsAPI.delete(id);
      await loadProducts();
      alert('Produit supprimé avec succès !');
    } catch (err) {
      alert(`Erreur: ${err.message}`);
    }
  };

  const handleEditClick = (product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingProduct(null);
  };

  // Get unique categories
  const categories = ['all', ...new Set(products.map(p => p.category))];

  // Filter products
  const filteredProducts = products.filter(product => {
    const matchesCategory = filterCategory === 'all' || product.category === filterCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          product.description?.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="app">
      <header className="app-header">
        <div className="container">
          <h1>🛍️ Gestion des Produits</h1>
          <p>Système de gestion des produits avec API REST</p>
        </div>
      </header>

      <main className="container">
        {error && (
          <div className="error-banner">
            <strong>Erreur:</strong> {error}
            <button onClick={loadProducts} className="btn-retry">Réessayer</button>
          </div>
        )}

        {!showForm ? (
          <>
            <div className="toolbar">
              <button 
                onClick={() => setShowForm(true)} 
                className="btn btn-primary"
              >
                ➕ Nouveau Produit
              </button>

              <div className="filters">
                <input
                  type="text"
                  placeholder="🔍 Rechercher..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="search-input"
                />

                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="category-filter"
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>
                      {cat === 'all' ? 'Toutes les catégories' : cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {loading ? (
              <div className="loading">
                <div className="spinner"></div>
                <p>Chargement des produits...</p>
              </div>
            ) : (
              <ProductList
                products={filteredProducts}
                onEdit={handleEditClick}
                onDelete={handleDeleteProduct}
              />
            )}
          </>
        ) : (
          <ProductForm
            product={editingProduct}
            onSubmit={editingProduct ? 
              (data) => handleUpdateProduct(editingProduct.id, data) : 
              handleCreateProduct
            }
            onCancel={handleCancelForm}
          />
        )}
      </main>

      <footer className="app-footer">
        <div className="container">
          <p>© 2024 - API Produits | Node.js + Express + MySQL + React</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
