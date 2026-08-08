import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useApp } from '../context/AppContext';
import ProductCard from '../components/ProductCard';

export default function Wishlist() {
  const { wishlist } = useApp();

  if (wishlist.length === 0) {
    return (
      <main className="container section text-center">
        <div style={{ maxWidth: 400, margin: '0 auto', padding: '64px 20px' }}>
          <div style={{ width: 96, height: 96, borderRadius: '50%', background: 'var(--soft-bg)', color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
            <Heart size={48} fill="currentColor" />
          </div>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', marginBottom: 16 }}>Your Wishlist is Empty</h2>
          <p className="text-muted" style={{ marginBottom: 32 }}>Save your favorite items here to review them later.</p>
          <Link to="/shop" className="btn btn-primary btn-lg">Discover Products</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="container section" style={{ paddingBottom: 80 }}>
      <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '2.2rem', marginBottom: 32, color: 'var(--primary)' }}>My Wishlist ({wishlist.length})</h1>
      <div className="product-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))' }}>
        {wishlist.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </main>
  );
}
