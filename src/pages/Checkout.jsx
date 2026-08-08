import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { CheckCircle } from 'lucide-react';
import './Checkout.css';

export default function Checkout() {
  const { cart, cartSubtotal, clearCart } = useApp();
  const navigate = useNavigate();
  const [isSuccess, setIsSuccess] = useState(false);

  const shipping = cartSubtotal > 50 || cart.length === 0 ? 0 : 15;
  const total = cartSubtotal + shipping;

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate order processing
    setIsSuccess(true);
    clearCart();
    window.scrollTo(0, 0);
  };

  if (isSuccess) {
    return (
      <main className="container section text-center" style={{ paddingBottom: 120 }}>
        <div className="success-card animate-slide-up">
          <CheckCircle size={64} color="var(--success)" className="success-icon" />
          <h1 className="success-title">Order Confirmed!</h1>
          <p className="success-desc">Thank you for your purchase. Your order has been received and is being processed.</p>
          <p className="order-number">Order #ORD-{Math.floor(100000 + Math.random() * 900000)}</p>
          <Link to="/shop" className="btn btn-primary btn-lg mt-4">Continue Shopping</Link>
        </div>
      </main>
    );
  }

  if (cart.length === 0) {
    return (
      <main className="container section text-center">
        <h2>Your cart is empty</h2>
        <p className="text-muted" style={{ margin: '16px 0 24px' }}>Add some items before proceeding to checkout.</p>
        <Link to="/shop" className="btn btn-primary">Go to Shop</Link>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <div className="container">
        <h1 className="page-title">Checkout</h1>

        <div className="checkout-layout">
          {/* Form */}
          <div className="checkout-form-section">
            <form onSubmit={handleSubmit} id="checkout-form">
              
              <div className="checkout-block">
                <h2 className="block-title">Contact Information</h2>
                <div className="form-grid">
                  <div className="form-group col-span-2">
                    <label className="label">Email Address</label>
                    <input type="email" className="input" placeholder="you@example.com" required />
                  </div>
                </div>
              </div>

              <div className="checkout-block">
                <h2 className="block-title">Shipping Address</h2>
                <div className="form-grid">
                  <div className="form-group">
                    <label className="label">First Name</label>
                    <input type="text" className="input" required />
                  </div>
                  <div className="form-group">
                    <label className="label">Last Name</label>
                    <input type="text" className="input" required />
                  </div>
                  <div className="form-group col-span-2">
                    <label className="label">Address</label>
                    <input type="text" className="input" placeholder="123 Main St" required />
                  </div>
                  <div className="form-group">
                    <label className="label">City</label>
                    <input type="text" className="input" required />
                  </div>
                  <div className="form-group">
                    <label className="label">Postal Code</label>
                    <input type="text" className="input" required />
                  </div>
                </div>
              </div>

              <div className="checkout-block">
                <h2 className="block-title">Payment Method</h2>
                <div className="payment-methods">
                  <label className="payment-option">
                    <input type="radio" name="payment" defaultChecked />
                    <span className="payment-name">Credit Card</span>
                  </label>
                  <label className="payment-option">
                    <input type="radio" name="payment" />
                    <span className="payment-name">PayPal</span>
                  </label>
                </div>
                
                <div className="form-grid" style={{ marginTop: 20 }}>
                  <div className="form-group col-span-2">
                    <label className="label">Card Number</label>
                    <input type="text" className="input" placeholder="0000 0000 0000 0000" required />
                  </div>
                  <div className="form-group">
                    <label className="label">Expiry Date</label>
                    <input type="text" className="input" placeholder="MM/YY" required />
                  </div>
                  <div className="form-group">
                    <label className="label">CVC</label>
                    <input type="text" className="input" placeholder="123" required />
                  </div>
                </div>
              </div>
              
              <button type="submit" className="btn btn-primary btn-lg btn-full mobile-submit">
                Place Order — ${total.toFixed(2)}
              </button>

            </form>
          </div>

          {/* Order Summary */}
          <div className="checkout-summary-section">
            <div className="checkout-summary">
              <h3 className="summary-title">Order Summary</h3>
              
              <div className="checkout-items">
                {cart.map(item => (
                  <div key={item.key} className="checkout-item">
                    <div className="co-item-img-wrap">
                      <img src={item.image} alt={item.name} className="co-item-img" />
                      <span className="co-item-qty">{item.quantity}</span>
                    </div>
                    <div className="co-item-info">
                      <p className="co-item-name">{item.name}</p>
                      <p className="co-item-var">{item.size} / {item.colorNames ? item.colorNames[item.colors.indexOf(item.color)] || item.color : item.color}</p>
                    </div>
                    <div className="co-item-price">${(item.price * item.quantity).toFixed(2)}</div>
                  </div>
                ))}
              </div>

              <div className="divider"></div>

              <div className="summary-row">
                <span className="text-muted">Subtotal</span>
                <span>${cartSubtotal.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span className="text-muted">Shipping</span>
                <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
              </div>
              
              <div className="divider"></div>
              
              <div className="summary-row summary-total">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>

              <button form="checkout-form" type="submit" className="btn btn-primary btn-lg btn-full desktop-submit" style={{ marginTop: 24 }}>
                Place Order
              </button>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}
