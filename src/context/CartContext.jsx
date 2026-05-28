import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import {
  computePrice,
  fetchLiveMandiRates,
  mergeLiveRates,
  getStoredApiKey,
  saveApiKey,
  MANDI_LOCATIONS,
  LOCATION_STATE_MAP,
} from '../services/mandiService';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  // ── Cart state ──────────────────────────────────────────────────────────
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem('pooja_cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [isCartOpen, setIsCartOpen] = useState(false);

  // ── Live Mandi state ─────────────────────────────────────────────────────
  const [mandiLocation, setMandiLocation] = useState('madurai');
  const [govtApiKey, setGovtApiKey] = useState(getStoredApiKey());
  const [isLiveFeed, setIsLiveFeed] = useState(false);
  const [isFetching, setIsFetching] = useState(false);
  const [lastSyncedTime, setLastSyncedTime] = useState(null);
  // mergedRatesRef holds the currently-active wholesale rates (baseline or live)
  const mergedRatesRef = useRef(null);
  const [rateVersion, setRateVersion] = useState(0); // bump to force re-renders

  // ── Persist cart ─────────────────────────────────────────────────────────
  useEffect(() => {
    localStorage.setItem('pooja_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // ── Save API key to localStorage whenever it changes ────────────────────
  useEffect(() => {
    saveApiKey(govtApiKey);
  }, [govtApiKey]);

  // ── Fetch / refresh live Mandi rates ─────────────────────────────────────
  const refreshLiveRates = useCallback(async () => {
    if (!govtApiKey) return;
    const state = LOCATION_STATE_MAP[mandiLocation] ?? 'Tamil Nadu';
    setIsFetching(true);
    try {
      const live = await fetchLiveMandiRates(govtApiKey, state);
      const merged = mergeLiveRates(live);
      mergedRatesRef.current = merged;
      setIsLiveFeed(true);
      setLastSyncedTime(new Date());
      setRateVersion(v => v + 1);
    } catch (err) {
      console.warn('Live Mandi fetch failed, using fallback baseline.', err);
      mergedRatesRef.current = null;
      setIsLiveFeed(false);
    } finally {
      setIsFetching(false);
    }
  }, [govtApiKey, mandiLocation]);

  // Auto-refresh when location or API key changes
  useEffect(() => {
    if (govtApiKey) {
      refreshLiveRates();
    } else {
      mergedRatesRef.current = null;
      setIsLiveFeed(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mandiLocation, govtApiKey]);

  // ── Dynamic price getter ─────────────────────────────────────────────────
  const locationMultiplier =
    MANDI_LOCATIONS.find(l => l.id === mandiLocation)?.multiplier ?? 1.0;

  const getLivePrice = useCallback(
    (product) => computePrice(product, locationMultiplier),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [locationMultiplier, rateVersion]
  );

  // ── Cart operations ───────────────────────────────────────────────────────
  const addToCart = (product, qty = 1) => {
    const livePrice = getLivePrice(product);
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + qty, price: livePrice }
            : item
        );
      }
      return [...prev, { ...product, price: livePrice, quantity: qty }];
    });
  };

  const removeFromCart = (id) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id, newQty) => {
    if (newQty <= 0) { removeFromCart(id); return; }
    setCartItems(prev =>
      prev.map(item => item.id === id ? { ...item, quantity: newQty } : item)
    );
  };

  const clearCart = () => setCartItems([]);

  const getCartTotal = () =>
    cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const getCartCount = () =>
    cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // ── WhatsApp checkout link ─────────────────────────────────────────────
  const generateWhatsAppLink = (customerName = '', customerPhone = '', customMsg = '') => {
    const whatsappNum = '916382428060';
    const loc = MANDI_LOCATIONS.find(l => l.id === mandiLocation)?.label ?? mandiLocation;
    let message = `*POOJA FRUITS & VEGETABLES MARKET*\n`;
    message += `--------------------------------------\n`;
    message += `*New Order Details:*\n\n`;

    cartItems.forEach(item => {
      const itemTotal = item.price * item.quantity;
      message += `• *${item.name}* (${item.quantity} x ₹${item.price.toFixed(2)}) = *₹${itemTotal.toFixed(2)}*\n`;
    });

    message += `\n--------------------------------------\n`;
    message += `*Total Amount: ₹${getCartTotal().toFixed(2)}*\n`;
    message += `*Price based on ${loc} Mandi rates*\n\n`;

    if (customerName) message += `*Customer Name:* ${customerName}\n`;
    if (customerPhone) message += `*Customer Phone:* ${customerPhone}\n`;
    if (customMsg) message += `*Note:* ${customMsg}\n`;

    message += `\nThank you for shopping with us! Please confirm my order.`;

    return `https://wa.me/${whatsappNum}?text=${encodeURIComponent(message)}`;
  };

  return (
    <ThemeContextProvider>
      <CartContext.Provider value={{
        // cart
        cartItems, isCartOpen, setIsCartOpen,
        addToCart, removeFromCart, updateQuantity, clearCart,
        getCartTotal, getCartCount, generateWhatsAppLink,
        // live mandi
        mandiLocation, setMandiLocation,
        govtApiKey, setGovtApiKey,
        isLiveFeed, isFetching,
        lastSyncedTime, refreshLiveRates,
        getLivePrice,
        MANDI_LOCATIONS,
      }}>
        {children}
      </CartContext.Provider>
    </ThemeContextProvider>
  );
};

// Dummy wrapper to avoid React runtime context errors
const ThemeContextProvider = ({ children }) => children;

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
};
