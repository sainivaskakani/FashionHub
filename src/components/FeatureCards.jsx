import React from 'react';
import { Truck, RotateCcw, ShieldCheck, Clock } from 'lucide-react';
import './FeatureCards.css';

const features = [
  { icon: Truck, title: 'Free Shipping', desc: 'Free shipping on orders over $50' },
  { icon: RotateCcw, title: 'Easy Returns', desc: '30-day hassle-free returns' },
  { icon: ShieldCheck, title: 'Secure Payment', desc: '100% secure payment' },
  { icon: Clock, title: '24/7 Support', desc: 'We are here to help' },
];

export default function FeatureCards() {
  return (
    <section className="section-sm feature-section">
      <div className="container">
        <div className="feature-grid">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <div key={i} className="feature-card">
                <div className="feature-icon-wrapper">
                  <Icon size={24} className="feature-icon" />
                </div>
                <h3 className="feature-title">{f.title}</h3>
                <p className="feature-desc">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
