import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Star, Eye } from 'lucide-react';
import { useApp } from '../context/AppContext';
import './ProductCard.css';

const StarRating = ({ rating }) => (
  <div className="stars">
    {[1, 2, 3, 4, 5].map(i => (
      <Star
        key={i}
        size={13}
        fill={i <= Math.round(rating) ? '#F59E0B' : 'none'}
        stroke={i <= Math.round(rating) ? '#F59E0B' : '#D1D5DB'}
      />
    ))}
  </div>
);

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isWishlisted } = useApp();
  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <Link to={`/product/${product.id}`} className="product-card">
      {/* Image */}
      <div className="product-card__img-wrapper">
        <img src={product.image} alt={product.name} className="product-card__img" loading="lazy" />

        {/* Badges */}
        <div className="product-card__badges">
          {product.isNew && <span className="product-badge product-badge--new">New</span>}
          {product.discount > 0 && (
            <span className="product-badge product-badge--sale">-{product.discount}%</span>
          )}
        </div>

        {/* Hover actions */}
        <div className="product-card__actions">
          <button
            className={`product-action-btn wishlist-btn${wishlisted ? ' active' : ''}`}
            onClick={handleWishlist}
            title={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <Heart size={16} fill={wishlisted ? 'currentColor' : 'none'} />
          </button>
          <Link to={`/product/${product.id}`} className="product-action-btn" title="Quick view" onClick={e => e.stopPropagation()}>
            <Eye size={16} />
          </Link>
        </div>

        {/* Add to Cart overlay */}
        <button className="product-card__atc" onClick={handleAddToCart}>
          <ShoppingBag size={15} /> Add to Cart
        </button>
      </div>

      {/* Info */}
      <div className="product-card__info">
        <p className="product-card__category">{product.categoryLabel}</p>
        <h3 className="product-card__name">{product.name}</h3>
        <div className="product-card__rating">
          <StarRating rating={product.rating} />
          <span className="rating-count">({product.reviewCount})</span>
        </div>
        <div className="product-card__price">
          <span className="price-current">${product.price.toFixed(2)}</span>
          {product.originalPrice > product.price && (
            <span className="price-original">${product.originalPrice.toFixed(2)}</span>
          )}
        </div>
      </div>
    </Link>
  );
}
