import React from 'react'
import './ProductCard.css'

function ProductCard({ product, onAddToCart, onEdit, onDelete, isAdmin }) {
  return (
    <div className="product-card">
      <div className="product-image">
        <img 
          src={product.image || 'https://via.placeholder.com/250x250?text=No+Image'} 
          alt={product.title}
          onError={(e) => e.target.src = 'https://via.placeholder.com/250x250?text=No+Image'}
        />
        {product.is_featured && <span className="featured-badge">مميز</span>}
        {product.quantity === 0 && <span className="out-of-stock-badge">غير متوفر</span>}
      </div>

      <div className="product-info">
        <h3 className="product-title">{product.title}</h3>
        <p className="product-description">{product.description?.substring(0, 80)}...</p>
        
        <div className="product-meta">
          <span className="product-price">{product.price} ر.س</span>
          <span className="product-quantity">المتوفر: {product.quantity}</span>
        </div>

        <div className="product-actions">
          {isAdmin ? (
            <>
              <button 
                className="btn btn-edit"
                onClick={() => onEdit(product)}
              >
                تعديل
              </button>
              <button 
                className="btn btn-delete"
                onClick={() => onDelete(product.id)}
              >
                حذف
              </button>
            </>
          ) : (
            <button 
              className={`btn btn-add ${product.quantity === 0 ? 'disabled' : ''}`}
              onClick={() => onAddToCart(product)}
              disabled={product.quantity === 0}
            >
              {product.quantity > 0 ? 'أضف للسلة' : 'غير متوفر'}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProductCard
