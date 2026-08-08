import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Globe, Hash, Camera, PlayCircle } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          {/* Brand */}
          <div className="footer-col brand-col">
            <Link to="/" className="footer-logo">
              <span className="logo-icon">F</span>
              <span className="logo-text" style={{color: '#fff'}}>Fashion<span className="logo-accent">Hub</span></span>
            </Link>
            <p className="footer-desc">
              Style that speaks for you. We provide premium fashion and clothing for the modern individual. Quality, comfort, and elegance.
            </p>
            <div className="social-links">
              <a href="#" className="social-icon"><Globe size={18} /></a>
              <a href="#" className="social-icon"><Hash size={18} /></a>
              <a href="#" className="social-icon"><Camera size={18} /></a>
              <a href="#" className="social-icon"><PlayCircle size={18} /></a>
            </div>
          </div>

          {/* Links */}
          <div className="footer-col">
            <h4 className="footer-title">Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/shop">Shop</Link></li>
              <li><Link to="/shop?filter=new">New Arrivals</Link></li>
              <li><Link to="#">About Us</Link></li>
              <li><Link to="#">Blog</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-title">Customer Service</h4>
            <ul className="footer-links">
              <li><Link to="#">My Account</Link></li>
              <li><Link to="#">Track Order</Link></li>
              <li><Link to="#">Returns & Exchanges</Link></li>
              <li><Link to="#">Shipping Info</Link></li>
              <li><Link to="#">Contact Us</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-title">Categories</h4>
            <ul className="footer-links">
              <li><Link to="/shop?category=men">Men's Fashion</Link></li>
              <li><Link to="/shop?category=women">Women's Fashion</Link></li>
              <li><Link to="/shop?category=kids">Kids & Baby</Link></li>
              <li><Link to="/shop?category=shoes">Shoes</Link></li>
              <li><Link to="/shop?category=accessories">Accessories</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="footer-col newsletter-col">
            <h4 className="footer-title">Stay in the Loop</h4>
            <p className="footer-desc">Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.</p>
            <form className="newsletter-form" onSubmit={e => e.preventDefault()}>
              <div className="newsletter-input-wrapper">
                <Mail size={16} className="newsletter-icon" />
                <input type="email" placeholder="Enter your email" className="newsletter-input" required />
              </div>
              <button type="submit" className="btn btn-accent btn-sm" style={{marginTop: 8, width: '100%'}}>Subscribe</button>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="copyright">&copy; {new Date().getFullYear()} FashionHub. All rights reserved.</p>
          <div className="payment-icons">
            {/* Payment icon placeholders */}
            <div className="pay-icon">VISA</div>
            <div className="pay-icon">MC</div>
            <div className="pay-icon">PP</div>
            <div className="pay-icon">AP</div>
          </div>
        </div>
      </div>
    </footer>
  );
}
