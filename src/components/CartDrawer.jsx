import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, MessageCircle, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

const CartDrawer = () => {
  const { 
    cartItems, 
    isCartOpen, 
    setIsCartOpen, 
    updateQuantity, 
    removeFromCart, 
    getCartTotal, 
    getCartCount,
    generateWhatsAppLink 
  } = useCart();

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [note, setNote] = useState('');

  const handleCheckout = (e) => {
    e.preventDefault();
    if (cartItems.length === 0) return;
    
    const waLink = generateWhatsAppLink(customerName, customerPhone, note);
    window.open(waLink, '_blank');
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 z-50 bg-black"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-white shadow-2xl flex flex-col h-full dark:bg-brand-darkCard"
          >
            
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-brand-forest dark:text-brand-green-400" />
                <h2 className="text-lg font-extrabold text-slate-800 dark:text-white">Your Basket</h2>
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-650 dark:bg-slate-800 dark:text-slate-400">
                  {getCartCount()}
                </span>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="rounded-full p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 dark:text-slate-300"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Empty State */}
            {cartItems.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 mb-4 text-3xl">
                  🛒
                </div>
                <h3 className="text-base font-extrabold text-slate-750 dark:text-white">Your basket is empty</h3>
                <p className="mt-2 text-xs font-semibold text-slate-450 dark:text-slate-500 max-w-[250px]">
                  Fill it with fresh, organic harvests from our shop.
                </p>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="mt-6 rounded-xl bg-brand-forest px-5 py-3 text-xs font-bold text-white hover:bg-brand-forestDark transition-all dark:bg-brand-green-700"
                >
                  Shop Fresh Harvest
                </button>
              </div>
            ) : (
              /* Cart Contents */
              <>
                <div className="flex-1 overflow-y-auto p-6 space-y-4 no-scrollbar">
                  {cartItems.map((item) => {
                    const itemTotal = item.price * item.quantity;
                    return (
                      <div
                        key={item.id}
                        className="flex items-center gap-4 rounded-2xl border border-slate-100 p-3 dark:border-brand-darkBorder dark:bg-slate-900/40"
                      >
                        {/* Thumbnail */}
                        <div className="h-16 w-16 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 shrink-0">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-full w-full object-cover"
                          />
                        </div>

                        {/* Title & Quantities */}
                        <div className="flex-1 min-w-0">
                          <h4 className="text-xs font-extrabold text-slate-800 dark:text-white truncate">
                            {item.name}
                          </h4>
                          <p className="mt-0.5 text-[10px] font-semibold text-slate-400 dark:text-slate-500">
                            ₹{item.price.toFixed(2)} per {item.unit}
                          </p>
                          
                          {/* Quantity Modifier */}
                          <div className="flex items-center gap-3 mt-2">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="rounded bg-slate-100 p-1 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-white"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="text-xs font-bold text-slate-800 dark:text-white">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="rounded bg-slate-100 p-1 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-white"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                        </div>

                        {/* Price & Remove */}
                        <div className="flex flex-col items-end gap-2 shrink-0">
                          <span className="text-xs font-extrabold text-slate-850 dark:text-white">
                            ₹{itemTotal.toFixed(2)}
                          </span>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-slate-400 hover:text-brand-red p-1 dark:hover:text-red-400"
                            aria-label="Remove item"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                  
                  {/* Delivery Detail Form */}
                  <form onSubmit={handleCheckout} className="pt-6 border-t border-slate-100 dark:border-slate-850 space-y-4">
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                      Order Information
                    </h3>
                    
                    {/* Name */}
                    <div>
                      <input
                        type="text"
                        placeholder="Your Name (Optional)"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 px-4 text-xs text-slate-800 outline-none focus:border-brand-green-400 focus:bg-white dark:border-brand-darkBorder dark:bg-slate-900 dark:text-white"
                      />
                    </div>

                    {/* Phone */}
                    <div>
                      <input
                        type="tel"
                        placeholder="Your Phone Number (Optional)"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 px-4 text-xs text-slate-800 outline-none focus:border-brand-green-400 focus:bg-white dark:border-brand-darkBorder dark:bg-slate-900 dark:text-white"
                      />
                    </div>

                    {/* Short Notes */}
                    <div>
                      <textarea
                        placeholder="Additional instruction (e.g. Deliver by 4 PM)"
                        rows="2"
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 px-4 text-xs text-slate-800 outline-none focus:border-brand-green-400 focus:bg-white dark:border-brand-darkBorder dark:bg-slate-900 dark:text-white"
                      />
                    </div>
                  </form>
                </div>

                {/* Subtotal & Checkout Button footer */}
                <div className="p-6 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-brand-darkCard">
                  <div className="flex justify-between items-baseline mb-4">
                    <span className="text-sm font-bold text-slate-500 dark:text-slate-400">Subtotal:</span>
                    <span className="text-xl font-extrabold text-slate-900 dark:text-white">
                      ₹{getCartTotal().toFixed(2)}
                    </span>
                  </div>

                  <button
                    onClick={handleCheckout}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-whatsapp py-4 px-6 text-sm font-bold text-white shadow-md hover:bg-brand-whatsappDark transition-all active:scale-[0.98]"
                  >
                    <MessageCircle className="h-5 w-5" />
                    Checkout via WhatsApp
                  </button>
                  <p className="mt-3 text-[10px] text-center text-slate-450 dark:text-slate-500 font-semibold">
                    Orders will be sent directly to our shop via WhatsApp.
                  </p>
                </div>
              </>
            )}

          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
