import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};

const loadFromStorage = (key, fallback) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
};

export const AppProvider = ({ children }) => {
  const [cart, setCart] = useState(() => loadFromStorage('fh_cart', []));
  const [wishlist, setWishlist] = useState(() => loadFromStorage('fh_wishlist', []));
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    localStorage.setItem('fh_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('fh_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // ── Cart ──────────────────────────────────────────────────────────────────
  const addToCart = (product, size = product.sizes[0], color = product.colors[0], qty = 1) => {
    setCart(prev => {
      const key = `${product.id}-${size}-${color}`;
      const existing = prev.find(i => i.key === key);
      if (existing) {
        return prev.map(i => i.key === key ? { ...i, quantity: i.quantity + qty } : i);
      }
      return [...prev, { ...product, key, size, color, quantity: qty }];
    });
  };

  const removeFromCart = (key) => setCart(prev => prev.filter(i => i.key !== key));

  const updateQty = (key, qty) => {
    if (qty < 1) return removeFromCart(key);
    setCart(prev => prev.map(i => i.key === key ? { ...i, quantity: qty } : i));
  };

  const clearCart = () => setCart([]);

  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);
  const cartSubtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);
  const cartSavings = cart.reduce((s, i) => s + (i.originalPrice - i.price) * i.quantity, 0);

  // ── Wishlist ──────────────────────────────────────────────────────────────
  const toggleWishlist = (product) => {
    setWishlist(prev =>
      prev.find(p => p.id === product.id)
        ? prev.filter(p => p.id !== product.id)
        : [...prev, product]
    );
  };

  const isWishlisted = (id) => wishlist.some(p => p.id === id);
  const wishlistCount = wishlist.length;

  const moveToCart = (product) => {
    addToCart(product);
    setWishlist(prev => prev.filter(p => p.id !== product.id));
  };

  return (
    <AppContext.Provider value={{
      cart, addToCart, removeFromCart, updateQty, clearCart,
      cartCount, cartSubtotal, cartSavings,
      wishlist, toggleWishlist, isWishlisted, wishlistCount, moveToCart,
      searchQuery, setSearchQuery,
    }}>
      {children}
    </AppContext.Provider>
  );
};
