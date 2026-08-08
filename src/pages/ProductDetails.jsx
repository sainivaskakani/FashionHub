import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Heart, ShoppingBag, Star, Check, Shield, RotateCcw, Truck } from 'lucide-react';
import { products } from '../data/products';
import { useApp } from '../context/AppContext';
import ProductSection from '../components/ProductSection';
import './ProductDetails.css';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isWishlisted } = useApp();
  
  const product = products.find(p => p.id === Number(id));
  
  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('desc');

  // Reset state when product changes
  useEffect(() => {
    if (product) {
      setActiveImage(0);
      setSelectedSize(product.sizes[0]);
      setSelectedColor(product.colors[0]);
      setQuantity(1);
      window.scrollTo(0, 0);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="container section text-center">
        <h2>Product not found</h2>
        <p className="text-muted" style={{margin: '16px 0 24px'}}>The product you're looking for doesn't exist.</p>
        <button className="btn btn-primary" onClick={() => navigate('/shop')}>Back to Shop</button>
      </div>
    );
  }

  const wishlisted = isWishlisted(product.id);
  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product, selectedSize, selectedColor, quantity);
    // Could show a toast notification here
  };

  const handleBuyNow = () => {
    handleAddToCart();
    navigate('/checkout');
  };

  return (
    <main className="product-page">
      <div className="container product-container">
        
        {/* Breadcrumb */}
        <div className="breadcrumb">
          <Link to="/">Home</Link> / <Link to="/shop">Shop</Link> / <Link to={`/shop?category=${product.category}`}>{product.categoryLabel}</Link> / <span>{product.name}</span>
        </div>

        <div className="product-layout">
          {/* Gallery */}
          <div className="product-gallery">
            <div className="main-image-wrapper">
              <img src={product.images[activeImage] || product.image} alt={product.name} className="main-image" />
              {product.discount > 0 && <span className="pdp-badge sale">-{product.discount}%</span>}
              {product.isNew && <span className="pdp-badge new">New</span>}
            </div>
            {product.images && product.images.length > 1 && (
              <div className="thumbnail-list">
                {product.images.map((img, idx) => (
                  <button 
                    key={idx} 
                    className={`thumb-btn ${activeImage === idx ? 'active' : ''}`}
                    onClick={() => setActiveImage(idx)}
                  >
                    <img src={img} alt={`View ${idx + 1}`} className="thumb-img" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="product-info">
            <h1 className="pdp-title">{product.name}</h1>
            
            <div className="pdp-rating">
              <div className="stars">
                {[1, 2, 3, 4, 5].map(i => (
                  <Star key={i} size={16} fill={i <= Math.round(product.rating) ? '#F59E0B' : 'none'} stroke={i <= Math.round(product.rating) ? '#F59E0B' : '#D1D5DB'} />
                ))}
              </div>
              <span className="rating-text">{product.rating} ({product.reviewCount} reviews)</span>
            </div>

            <div className="pdp-price-wrap">
              <span className="pdp-price">${product.price.toFixed(2)}</span>
              {product.originalPrice > product.price && (
                <span className="pdp-original-price">${product.originalPrice.toFixed(2)}</span>
              )}
            </div>

            <p className="pdp-short-desc">{product.description}</p>

            {/* Colors */}
            <div className="pdp-selector">
              <div className="selector-header">
                <span className="selector-title">Color</span>
                <span className="selector-val">{product.colorNames[product.colors.indexOf(selectedColor)]}</span>
              </div>
              <div className="color-options">
                {product.colors.map((c, idx) => (
                  <button 
                    key={idx}
                    className={`color-btn ${selectedColor === c ? 'active' : ''}`}
                    style={{ backgroundColor: c }}
                    onClick={() => setSelectedColor(c)}
                    title={product.colorNames[idx]}
                  >
                    {selectedColor === c && <Check size={14} color={['#FFFFFF', '#F5F5DC'].includes(c) ? '#000' : '#fff'} />}
                  </button>
                ))}
              </div>
            </div>

            {/* Sizes */}
            <div className="pdp-selector">
              <div className="selector-header">
                <span className="selector-title">Size</span>
                <span className="selector-val">{selectedSize}</span>
              </div>
              <div className="size-options">
                {product.sizes.map((s, idx) => (
                  <button 
                    key={idx}
                    className={`size-btn ${selectedSize === s ? 'active' : ''}`}
                    onClick={() => setSelectedSize(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="pdp-selector">
              <span className="selector-title">Quantity</span>
              <div className="qty-control">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                <input type="number" value={quantity} readOnly />
                <button onClick={() => setQuantity(quantity + 1)}>+</button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pdp-actions">
              <button className="btn btn-primary btn-lg flex-1" onClick={handleAddToCart}>
                <ShoppingBag size={18} /> Add to Cart
              </button>
              <button className="btn btn-outline btn-lg wishlist-btn-lg" onClick={() => toggleWishlist(product)} title="Wishlist">
                <Heart size={20} fill={wishlisted ? 'currentColor' : 'none'} color={wishlisted ? 'var(--accent)' : 'currentColor'} />
              </button>
            </div>
            <button className="btn btn-accent btn-lg btn-full" style={{marginTop: 12}} onClick={handleBuyNow}>
              Buy It Now
            </button>

            {/* Guarantees */}
            <div className="pdp-guarantees">
              <div className="guarantee-item">
                <Truck size={18} /> Free shipping on orders over $50
              </div>
              <div className="guarantee-item">
                <RotateCcw size={18} /> 30-day return policy
              </div>
              <div className="guarantee-item">
                <Shield size={18} /> Secure encrypted checkout
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="pdp-tabs-section">
          <div className="pdp-tabs">
            <button className={`pdp-tab ${activeTab === 'desc' ? 'active' : ''}`} onClick={() => setActiveTab('desc')}>Description</button>
            <button className={`pdp-tab ${activeTab === 'info' ? 'active' : ''}`} onClick={() => setActiveTab('info')}>Additional Info</button>
            <button className={`pdp-tab ${activeTab === 'shipping' ? 'active' : ''}`} onClick={() => setActiveTab('shipping')}>Shipping</button>
          </div>
          <div className="pdp-tab-content">
            {activeTab === 'desc' && (
              <div className="tab-pane animate-fade-in">
                <p>{product.description}</p>
                <p style={{marginTop: 16}}>This product is meticulously crafted with attention to detail. The premium materials ensure both longevity and comfort, making it a perfect addition to your wardrobe.</p>
              </div>
            )}
            {activeTab === 'info' && (
              <div className="tab-pane animate-fade-in">
                <ul className="info-list">
                  <li><strong>Material:</strong> {product.material}</li>
                  <li><strong>Care Instructions:</strong> {product.care}</li>
                  <li><strong>Category:</strong> {product.categoryLabel}</li>
                </ul>
              </div>
            )}
            {activeTab === 'shipping' && (
              <div className="tab-pane animate-fade-in">
                <p><strong>Standard Shipping:</strong> 3-5 business days (Free over $50)</p>
                <p style={{marginTop: 8}}><strong>Express Shipping:</strong> 1-2 business days ($15)</p>
                <p style={{marginTop: 16}}>We ship globally via trusted courier partners. Tracking information will be provided once your order is dispatched.</p>
              </div>
            )}
          </div>
        </div>

        {/* Related */}
        {relatedProducts.length > 0 && (
          <div style={{marginTop: 80}}>
            <ProductSection 
              title="You May Also Like" 
              products={relatedProducts} 
            />
          </div>
        )}
      </div>
    </main>
  );
}
