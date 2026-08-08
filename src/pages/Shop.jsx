import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, X, ChevronDown } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/products';
import { useApp } from '../context/AppContext';
import './Shop.css';

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { searchQuery, setSearchQuery } = useApp();
  
  // Filters state
  const [category, setCategory] = useState(searchParams.get('category') || 'all');
  const [sort, setSort] = useState('newest');
  const [maxPrice, setMaxPrice] = useState(200);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Sync category param with state
  useEffect(() => {
    const catParam = searchParams.get('category');
    if (catParam) setCategory(catParam);
  }, [searchParams]);

  // Derived filtered/sorted products
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search query
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
    }

    // Category filter
    if (category !== 'all') {
      result = result.filter(p => p.category === category);
    }

    // Special filters from nav links (new/sale)
    const urlFilter = searchParams.get('filter');
    if (urlFilter === 'new') result = result.filter(p => p.isNew);
    if (urlFilter === 'sale') result = result.filter(p => p.discount > 0);
    if (urlFilter === 'featured') result = result.filter(p => p.isFeatured);

    // Price filter
    result = result.filter(p => p.price <= maxPrice);

    // Sorting
    switch (sort) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
      default:
        // Mock newest (using ID as proxy for simplicity)
        result.sort((a, b) => b.id - a.id);
        break;
    }

    return result;
  }, [products, category, sort, maxPrice, searchQuery, searchParams]);

  const clearFilters = () => {
    setCategory('all');
    setMaxPrice(200);
    setSearchQuery('');
    setSearchParams({});
  };

  return (
    <main className="shop-page">
      <div className="shop-header">
        <div className="container">
          <h1 className="shop-title">Shop Collection</h1>
          <p className="shop-subtitle">Find your perfect style from our curated catalog.</p>
        </div>
      </div>

      <div className="container shop-container">
        {/* Mobile Filter Toggle */}
        <div className="shop-toolbar-mobile">
          <button className="btn btn-outline" onClick={() => setMobileFilterOpen(true)}>
            <Filter size={16} /> Filters
          </button>
          <span className="results-count">{filteredProducts.length} Results</span>
        </div>

        {/* Sidebar Filters */}
        <aside className={`shop-sidebar ${mobileFilterOpen ? 'open' : ''}`}>
          <div className="sidebar-header">
            <h3>Filters</h3>
            <button className="action-btn" onClick={() => setMobileFilterOpen(false)}>
              <X size={20} />
            </button>
          </div>

          <div className="filter-group">
            <h4 className="filter-title">Categories</h4>
            <div className="filter-options">
              <label className="filter-label">
                <input type="radio" name="category" checked={category === 'all'} onChange={() => setCategory('all')} />
                All Products
              </label>
              {categories.map(cat => (
                <label key={cat.id} className="filter-label">
                  <input type="radio" name="category" checked={category === cat.id} onChange={() => setCategory(cat.id)} />
                  {cat.name}
                </label>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <h4 className="filter-title">Price Range</h4>
            <div className="price-slider">
              <span>$0</span>
              <input 
                type="range" 
                min="0" 
                max="200" 
                value={maxPrice} 
                onChange={(e) => setMaxPrice(Number(e.target.value))} 
                className="range-input"
              />
              <span>${maxPrice}</span>
            </div>
          </div>

          <button className="btn btn-outline-accent btn-full" onClick={clearFilters}>
            Clear Filters
          </button>
        </aside>

        {/* Product Grid */}
        <div className="shop-content">
          <div className="shop-toolbar-desktop">
            <span className="results-count">Showing {filteredProducts.length} products</span>
            <div className="sort-dropdown">
              <label>Sort by:</label>
              <div className="select-wrapper">
                <select value={sort} onChange={e => setSort(e.target.value)}>
                  <option value="newest">Newest Arrivals</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
                <ChevronDown size={14} className="select-icon" />
              </div>
            </div>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="product-grid shop-grid">
              {filteredProducts.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-icon">🔍</div>
              <h3>No products found</h3>
              <p>We couldn't find anything matching your current filters.</p>
              <button className="btn btn-primary" onClick={clearFilters}>Clear all filters</button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
