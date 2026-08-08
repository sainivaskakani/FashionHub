import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__bg-shapes">
        <div className="shape shape-1" />
        <div className="shape shape-2" />
        <div className="shape shape-3" />
      </div>

      <div className="container hero__container">
        {/* Left: text content */}
        <div className="hero__content animate-slide-up">
          <span className="badge"><Sparkles size={12} style={{marginRight:4}} />New Collection 2026</span>
          <h1 className="hero__title">
            Elevate<br />
            <span className="hero__title-accent">Your Style</span>
          </h1>
          <p className="hero__subtitle">
            Discover the latest trends in fashion, premium quality, and unbeatable style — curated just for you.
          </p>
          <div className="hero__actions">
            <Link to="/shop" className="btn btn-accent btn-lg">
              Shop Now <ArrowRight size={18} />
            </Link>
            <Link to="/shop?filter=new" className="btn btn-outline btn-lg">
              View Lookbook
            </Link>
          </div>

          {/* Stats */}
          <div className="hero__stats">
            <div className="stat">
              <span className="stat__num">10k+</span>
              <span className="stat__label">Products</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <span className="stat__num">50k+</span>
              <span className="stat__label">Happy Customers</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <span className="stat__num">4.9★</span>
              <span className="stat__label">Avg Rating</span>
            </div>
          </div>
        </div>

        {/* Right: image + badges */}
        <div className="hero__visual animate-fade-in">
          <div className="hero__image-wrapper">
            <img
              src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&h=750&fit=crop&crop=faces"
              alt="Fashion model"
              className="hero__image"
            />

            {/* Discount badge */}
            <div className="hero__discount-badge">
              <span className="discount-pct">50%</span>
              <span className="discount-text">OFF</span>
              <span className="discount-sub">Summer Sale</span>
            </div>

            {/* Floating card 1 */}
            <div className="hero__float-card hero__float-card--tl">
              <img
                src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=60&h=60&fit=crop"
                alt="Trending shoe"
                className="float-card-img"
              />
              <div>
                <p className="float-card-title">Trending Now</p>
                <p className="float-card-sub">Running Sneakers</p>
              </div>
            </div>

            {/* Floating card 2 */}
            <div className="hero__float-card hero__float-card--br">
              <div className="float-card-stars">★★★★★</div>
              <p className="float-card-title">4.9 / 5 Rating</p>
              <p className="float-card-sub">50k+ reviews</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero__scroll">
        <div className="scroll-dot" />
      </div>
    </section>
  );
}
