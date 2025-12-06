import './ProductCard.css';

function ProductCard({ product, onEdit, onDelete }) {
  const { id, name, price, stock, category, description, imageUrl } = product;

  const stockStatus = stock === 0 ? 'out-of-stock' : stock < 10 ? 'low-stock' : 'in-stock';

  return (
    <div className="product-card">
      <div className="product-image">
        {imageUrl ? (
          <img src={imageUrl} alt={name} />
        ) : (
          <div className="image-placeholder">
            <span>📦</span>
          </div>
        )}
        <span className={`category-badge ${category}`}>
          {category}
        </span>
      </div>

      <div className="product-content">
        <h3 className="product-name">{name}</h3>
        
        {description && (
          <p className="product-description">{description}</p>
        )}

        <div className="product-info">
          <div className="price-tag">
            <span className="price">{parseFloat(price).toFixed(2)} €</span>                              
          </div>
          
          <div className={`stock-badge ${stockStatus}`}>
            <span className="stock-icon">📊</span>
            <span className="stock-value">{stock} en stock</span>
          </div>
        </div>

        <div className="product-actions">
          <button 
            onClick={() => onEdit(product)} 
            className="btn-action btn-edit"
            title="Modifier"
          >
            ✏️ Modifier
          </button>
          <button 
            onClick={() => onDelete(id)} 
            className="btn-action btn-delete"
            title="Supprimer"
          >
            🗑️ Supprimer
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
