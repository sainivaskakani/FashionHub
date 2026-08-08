import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ProductCard from './ProductCard';
import './ProductSection.css';

export default function ProductSection({ title, subtitle, badge, products, viewAllLink }) {
  return (
    <section className="section product-section">
      <div className="container">
        <div className="product-section__header">
          <div>
            {badge && <span className="badge">{badge}</span>}
            <h2 className="section-title" style={{ textAlign: 'left', marginBottom: 0 }}>{title}</h2>
            {subtitle && <p className="section-subtitle" style={{ textAlign: 'left', marginBottom: 0 }}>{subtitle}</p>}
          </div>
          {viewAllLink && (
            <Link to={viewAllLink} className="btn btn-outline btn-sm view-all-btn">
              View All <ArrowRight size={14} />
            </Link>
          )}
        </div>

        <div className="product-grid">
          {products.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
    </section>
  );
}
