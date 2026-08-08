import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import './Cart.css';

export default function Cart() {
  const { cart, removeFromCart, updateQty, cartSubtotal, cartSavings } = useApp();
  const navigate = useNavigate();

  const shipping = cartSubtotal > 50 || cart.length === 0 ? 0 : 15;
  const total = cartSubtotal + shipping;

  if (cart.length === 0) {
    return (
      <main className="container section text-center">
        <div className="empty-cart">
          <div className="empty-cart-icon"><ShoppingBag size={48} /></div>
          <h2>Your cart is empty</h2>
          <p className="text-muted" style={{margin: '16px 0 32px'}}>Looks like you haven't added anything to your cart yet.</p>
          <Link to="/shop" className="btn btn-primary btn-lg">Start Shopping</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="cart-page">
      <div className="container">
        <h1 className="page-title">Shopping Cart</h1>

        <div className="cart-layout">
          {/* Cart Items */}
          <div className="cart-items">
            <div className="cart-header">
              <span>Product</span>
              <span className="text-center">Quantity</span>
              <span className="text-right">Total</span>
            </div>
            
            {cart.map((item) => (
              <div key={item.key} className="cart-row animate-fade-in">
                <div className="cart-product">
                  <Link to={`/product/${item.id}`} className="cart-img-wrap">
                    <img src={item.image} alt={item.name} className="cart-img" />
                  </Link>
                  <div className="cart-product-info">
                    <Link to={`/product/${item.id}`} className="cart-name">{item.name}</Link>
                    <p className="cart-variant">Size: {item.size} | Color: {item.colorNames ? item.colorNames[item.colors.indexOf(item.color)] || item.color : item.color}</p>
                    <div className="cart-price-mobile">${item.price.toFixed(2)}</div>
                    <button className="cart-remove-mobile" onClick={() => removeFromCart(item.key)}>
                      Remove
                    </button>
                  </div>
                </div>

                <div className="cart-qty">
                  <div className="qty-control qty-sm">
                    <button onClick={() => updateQty(item.key, item.quantity - 1)}>-</button>
                    <input type="number" value={item.quantity} readOnly />
                    <button onClick={() => updateQty(item.key, item.quantity + 1)}>+</button>
                  </div>
                  <button className="cart-remove-desktop" onClick={() => removeFromCart(item.key)} title="Remove item">
                    <Trash2 size={18} />
                  </button>
                </div>

                <div className="cart-total text-right">
                  <span className="item-total-price">${(item.price * item.quantity).toFixed(2)}</span>
                  {item.originalPrice > item.price && (
                    <div className="item-savings">Save ${( (item.originalPrice - item.price) * item.quantity ).toFixed(2)}</div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="cart-summary-wrapper">
            <div className="cart-summary">
              <h3 className="summary-title">Order Summary</h3>
              
              <div className="summary-row">
                <span className="text-muted">Subtotal</span>
                <span>${cartSubtotal.toFixed(2)}</span>
              </div>
              
              {cartSavings > 0 && (
                <div className="summary-row text-accent">
                  <span>Discount</span>
                  <span>-${cartSavings.toFixed(2)}</span>
                </div>
              )}
              
              <div className="summary-row">
                <span className="text-muted">Shipping</span>
                <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
              </div>
              
              <div className="divider" style={{margin: '16px 0'}}></div>
              
              <div className="summary-row summary-total">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
              
              <button 
                className="btn btn-primary btn-lg btn-full" 
                style={{marginTop: 24}}
                onClick={() => navigate('/checkout')}
              >
                Proceed to Checkout <ArrowRight size={18} />
              </button>
              
              <div className="summary-footer">
                <p>Secure Checkout</p>
                <div className="payment-icons" style={{justifyContent: 'center', marginTop: 8}}>
                  <div className="pay-icon" style={{border: '1px solid var(--border)'}}>VISA</div>
                  <div className="pay-icon" style={{border: '1px solid var(--border)'}}>MC</div>
                  <div className="pay-icon" style={{border: '1px solid var(--border)'}}>PP</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
