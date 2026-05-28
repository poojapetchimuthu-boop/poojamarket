import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MessageCircle, Star, Sparkles, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ProductModal = ({ product, onClose }) => {
  const { addToCart, setIsCartOpen, getLivePrice, isLiveFeed } = useCart();

  if (!product) return null;

  const handleOrder = () => {
    addToCart(product, 1);
    setIsCartOpen(true);
    onClose();
  };

  // Mock nutritional benefits for a premium feel
  const nutritionFacts = {
    vegetables: [
      { name: 'Calories', value: '22 kcal' },
      { name: 'Water', value: '94%' },
      { name: 'Fiber', value: '1.2g' },
      { name: 'Vitamin C', value: '17%' },
    ],
    fruits: [
      { name: 'Calories', value: '52 kcal' },
      { name: 'Water', value: '86%' },
      { name: 'Fiber', value: '2.4g' },
      { name: 'Vitamin C', value: '8%' },
    ],
    juices: [
      { name: 'Calories', value: '110 kcal' },
      { name: 'Water', value: '89%' },
      { name: 'Vitamin C', value: '120%' },
      { name: 'Sugars', value: '0g Added' },
    ]
  };

  const facts = nutritionFacts[product.category] || nutritionFacts.fruits;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black"
        />

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: 'spring', duration: 0.4 }}
          className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl dark:bg-brand-darkCard border border-slate-100 dark:border-brand-darkBorder z-10 flex flex-col"
        >
          
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 rounded-full bg-black/40 p-2 text-white hover:bg-black/60 transition-colors backdrop-blur-md"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Product Image Panel */}
          <div className="relative h-60 w-full bg-slate-100 dark:bg-slate-800">
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover"
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
            
            {/* Float Category Badge */}
            <span className="absolute bottom-4 left-4 rounded-full bg-white/20 px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-widest text-white backdrop-blur-md border border-white/20">
              🍃 {product.category}
            </span>
          </div>

          {/* Description Section */}
          <div className="p-6 sm:p-8 flex-1 space-y-6">
            
            {/* Header info */}
            <div>
              <div className="flex justify-between items-start gap-4">
                <h3 className="text-xl font-extrabold text-slate-850 dark:text-white sm:text-2xl">
                  {product.name}
                </h3>
                <div className="flex flex-col items-end shrink-0">
                  <span className="text-xl font-extrabold text-brand-forest dark:text-brand-green-400">
                    ₹{getLivePrice(product).toFixed(2)}
                  </span>
                  {Math.abs(getLivePrice(product) - product.price) >= 1 && (
                    <span className="text-xs font-semibold text-slate-400 line-through dark:text-slate-600">
                      ₹{product.price.toFixed(2)}
                    </span>
                  )}
                  <span className={`mt-0.5 text-[9px] font-extrabold uppercase tracking-wider ${
                    isLiveFeed ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'
                  }`}>
                    {isLiveFeed ? '🟢 Live Rate' : '🟡 Mandi Rate'}
                  </span>
                </div>
              </div>
              
              {/* Star Rating and details */}
              <div className="flex items-center gap-1.5 mt-2 text-brand-yellow">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`h-4.5 w-4.5 ${i < product.rating ? 'fill-current' : 'text-slate-250 dark:text-slate-700'}`} 
                    />
                  ))}
                </div>
                <span className="text-xs font-bold text-slate-400 dark:text-slate-500">(12+ reviews)</span>
              </div>
            </div>

            {/* Description Text */}
            <div>
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500">Description</h4>
              <p className="mt-2 text-xs font-semibold leading-relaxed text-slate-500 dark:text-slate-400">
                {product.description} Sourced directly from trusted local growers in the Madurai region. Hand-inspected for freshness and quality.
              </p>
            </div>

            {/* Nutrition Facts */}
            <div>
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500 flex items-center gap-1">
                <Sparkles className="h-3.5 w-3.5 text-brand-orange" />
                Nutrition Value (Per 100g)
              </h4>
              <div className="mt-3 grid grid-cols-4 gap-2 text-center">
                {facts.map((fact, idx) => (
                  <div key={idx} className="rounded-xl bg-slate-50 p-2.5 dark:bg-slate-900 border border-slate-100 dark:border-slate-850">
                    <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase">{fact.name}</p>
                    <p className="mt-1 text-xs font-extrabold text-slate-700 dark:text-brand-green-400">{fact.value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={handleOrder}
                className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-brand-whatsapp py-3.5 px-6 text-sm font-bold text-white shadow-md hover:bg-brand-whatsappDark transition-all active:scale-[0.98]"
              >
                <MessageCircle className="h-5 w-5" />
                Order on WhatsApp
              </button>
              
              <button 
                onClick={() => alert("Added to favorites!")}
                className="rounded-xl border border-slate-200 p-3.5 text-slate-400 hover:text-brand-red hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-900 transition-colors"
                aria-label="Add to favorites"
              >
                <Heart className="h-5 w-5 fill-current text-transparent hover:text-brand-red dark:hover:text-red-400" />
              </button>
            </div>

          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default ProductModal;
