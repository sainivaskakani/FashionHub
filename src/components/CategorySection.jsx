import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { categories } from '../data/products';
import './CategorySection.css';

export default function CategorySection() {
  return (
    <section className="section category-section">
      <div className="container">
        <div className="section-header text-center">
          <span className="badge">Shop by Category</span>
          <h2 className="section-title">Browse Collections</h2>
          <p className="section-subtitle">Find exactly what you're looking for across our curated categories</p>
        </div>
        <div className="category-grid">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/shop?category=${cat.id}`}
              className="category-card"
            >
              <div className="category-card__img-wrapper">
                <img src={cat.image} alt={cat.name} className="category-card__img" />
                <div className="category-card__overlay">
                  <span className="category-card__explore">
                    Explore <ArrowRight size={14} />
                  </span>
                </div>
              </div>
              <div className="category-card__info">
                <h3 className="category-card__name">{cat.name}</h3>
                <p className="category-card__count">{cat.count}+ items</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
