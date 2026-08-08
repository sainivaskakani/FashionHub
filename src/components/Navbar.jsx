import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingBag, Heart, User, Menu, X, ChevronDown } from 'lucide-react';
import { useApp } from '../context/AppContext';
import './Navbar.css';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'New Arrivals', to: '/shop?filter=new' },
  { label: 'Offers', to: '/shop?filter=sale' },
  { label: 'Blog', to: '#' },
  { label: 'Contact', to: '#' },
];

const categories = [
  { label: 'Men', to: '/shop?category=men' },
  { label: 'Women', to: '/shop?category=women' },
  { label: 'Kids', to: '/shop?category=kids' },
  { label: 'Shoes', to: '/shop?category=shoes' },
  { label: 'Accessories', to: '/shop?category=accessories' },
];

export default function Navbar() {
  const { cartCount, wishlistCount, searchQuery, setSearchQuery } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const searchRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (searchOpen && searchRef.current) searchRef.current.focus();
  }, [searchOpen]);

  // close mobile menu on route change
  useEffect(() => { setMobileOpen(false); }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
    }
  };

  return (
    <>
      <header className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
        <div className="container navbar__inner">
          {/* Logo */}
          <Link to="/" className="navbar__logo">
            <span className="logo-icon">F</span>
            <span className="logo-text">Fashion<span className="logo-accent">Hub</span></span>
          </Link>

          {/* Desktop Nav */}
          <nav className="navbar__links">
            {navLinks.slice(0, 2).map(l => (
              <Link key={l.label} to={l.to} className="nav-link">{l.label}</Link>
            ))}

            {/* Categories dropdown */}
            <div
              className="nav-dropdown"
              onMouseEnter={() => setCatOpen(true)}
              onMouseLeave={() => setCatOpen(false)}
            >
              <button className="nav-link nav-link--dropdown">
                Categories <ChevronDown size={14} className={`dropdown-arrow${catOpen ? ' open' : ''}`} />
              </button>
              {catOpen && (
                <div className="dropdown-menu">
                  {categories.map(c => (
                    <Link key={c.label} to={c.to} className="dropdown-item" onClick={() => setCatOpen(false)}>
                      {c.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {navLinks.slice(2).map(l => (
              <Link key={l.label} to={l.to} className="nav-link">{l.label}</Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="navbar__actions">
            {/* Desktop search bar */}
            <form className="search-bar" onSubmit={handleSearch}>
              <Search size={16} className="search-icon" />
              <input
                className="search-input"
                placeholder="Search products..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
            </form>

            <Link to="/wishlist" className="action-btn" title="Wishlist">
              <Heart size={20} />
              {wishlistCount > 0 && <span className="action-badge">{wishlistCount}</span>}
            </Link>

            <Link to="/cart" className="action-btn" title="Cart">
              <ShoppingBag size={20} />
              {cartCount > 0 && <span className="action-badge">{cartCount}</span>}
            </Link>

            <button className="action-btn" title="Account">
              <User size={20} />
            </button>

            {/* Mobile icons */}
            <button className="action-btn mobile-search-btn" onClick={() => setSearchOpen(s => !s)} title="Search">
              <Search size={20} />
            </button>
            <Link to="/cart" className="action-btn mobile-cart-btn" title="Cart">
              <ShoppingBag size={20} />
              {cartCount > 0 && <span className="action-badge">{cartCount}</span>}
            </Link>
            <button className="hamburger" onClick={() => setMobileOpen(o => !o)} aria-label="Menu">
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        {searchOpen && (
          <div className="mobile-search">
            <form className="mobile-search__form" onSubmit={handleSearch}>
              <input
                ref={searchRef}
                className="mobile-search__input"
                placeholder="Search products..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
              <button type="submit" className="btn btn-accent btn-sm">Search</button>
            </form>
          </div>
        )}
      </header>

      {/* Mobile Drawer */}
      <div className={`mobile-drawer${mobileOpen ? ' open' : ''}`}>
        <div className="mobile-drawer__content">
          <div className="mobile-drawer__header">
            <Link to="/" className="navbar__logo" onClick={() => setMobileOpen(false)}>
              <span className="logo-icon">F</span>
              <span className="logo-text">Fashion<span className="logo-accent">Hub</span></span>
            </Link>
            <button onClick={() => setMobileOpen(false)} className="action-btn"><X size={22} /></button>
          </div>

          <nav className="mobile-nav">
            {navLinks.map(l => (
              <Link key={l.label} to={l.to} className="mobile-nav__link" onClick={() => setMobileOpen(false)}>
                {l.label}
              </Link>
            ))}
            <div className="mobile-nav__section">Categories</div>
            {categories.map(c => (
              <Link key={c.label} to={c.to} className="mobile-nav__link mobile-nav__link--sub" onClick={() => setMobileOpen(false)}>
                {c.label}
              </Link>
            ))}
          </nav>

          <div className="mobile-drawer__footer">
            <Link to="/cart" className="btn btn-primary btn-full" onClick={() => setMobileOpen(false)}>
              <ShoppingBag size={16} /> Cart {cartCount > 0 && `(${cartCount})`}
            </Link>
            <Link to="/wishlist" className="btn btn-outline btn-full" onClick={() => setMobileOpen(false)}>
              <Heart size={16} /> Wishlist {wishlistCount > 0 && `(${wishlistCount})`}
            </Link>
          </div>
        </div>
      </div>
      {mobileOpen && <div className="drawer-overlay" onClick={() => setMobileOpen(false)} />}
    </>
  );
}
