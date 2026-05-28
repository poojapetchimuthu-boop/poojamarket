import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, MessageCircle, Star, SlidersHorizontal, Leaf, X, Check,
  Wifi, WifiOff, RefreshCw, MapPin, KeyRound, ChevronDown, ChevronUp, TrendingUp
} from 'lucide-react';
import { productsData } from '../data/productsData';
import { useCart } from '../context/CartContext';
import ProductModal from './ProductModal';

/* ─────────────────────────────────────────────────────────────────────────── */
/*  Helpers                                                                    */
/* ─────────────────────────────────────────────────────────────────────────── */
const timeAgo = (date) => {
  if (!date) return null;
  const diff = Math.floor((Date.now() - date.getTime()) / 1000);
  if (diff < 60) return `${diff}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  return `${Math.floor(diff / 3600)}h ago`;
};

/* ─────────────────────────────────────────────────────────────────────────── */
/*  Live Mandi Monitor sidebar card                                            */
/* ─────────────────────────────────────────────────────────────────────────── */
const LiveMandiMonitor = () => {
  const {
    mandiLocation, setMandiLocation,
    govtApiKey, setGovtApiKey,
    isLiveFeed, isFetching,
    lastSyncedTime, refreshLiveRates,
    MANDI_LOCATIONS,
  } = useCart();

  const [keyInput, setKeyInput] = useState(govtApiKey);
  const [showKeyInput, setShowKeyInput] = useState(false);

  const handleSaveKey = () => {
    setGovtApiKey(keyInput.trim());
    setShowKeyInput(false);
  };

  const statusColor = isLiveFeed
    ? 'text-emerald-600 dark:text-emerald-400'
    : 'text-amber-500 dark:text-amber-400';
  const statusBg = isLiveFeed
    ? 'bg-emerald-50 border-emerald-200 dark:bg-emerald-950/30 dark:border-emerald-800'
    : 'bg-amber-50 border-amber-200 dark:bg-amber-950/30 dark:border-amber-800';

  return (
    <div className={`rounded-2xl border p-4 ${statusBg} space-y-4`}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <TrendingUp className={`h-4 w-4 ${statusColor}`} />
          <span className={`text-xs font-extrabold uppercase tracking-wider ${statusColor}`}>
            Live Mandi Rates
          </span>
        </div>
        <button
          onClick={refreshLiveRates}
          disabled={isFetching || !govtApiKey}
          title="Refresh rates"
          className={`rounded-full p-1 transition-all disabled:opacity-40 ${statusColor} hover:bg-white/50 dark:hover:bg-white/10`}
        >
          <RefreshCw className={`h-3.5 w-3.5 ${isFetching ? 'animate-spin' : ''}`} />
        </button>
      </div>

      {/* Status pill */}
      <div className="flex items-center gap-1.5">
        {isLiveFeed ? (
          <Wifi className="h-3 w-3 text-emerald-500" />
        ) : (
          <WifiOff className="h-3 w-3 text-amber-500" />
        )}
        <span className={`text-[10px] font-bold ${statusColor}`}>
          {isLiveFeed ? 'Live Feed Active' : 'Using Fallback Data'}
        </span>
        {lastSyncedTime && (
          <span className="ml-auto text-[9px] text-slate-400 dark:text-slate-500">
            {timeAgo(lastSyncedTime)}
          </span>
        )}
      </div>

      {/* Source note */}
      {!isLiveFeed && (
        <p className="text-[9px] text-amber-600 dark:text-amber-400 font-semibold leading-relaxed">
          Prices reflect latest Mandi reports (Madurai APMC, May 2026). Enter your api.data.gov.in key below for real-time rates.
        </p>
      )}

      {/* Location selector */}
      <div>
        <div className="flex items-center gap-1.5 mb-1.5">
          <MapPin className="h-3 w-3 text-slate-500 dark:text-slate-400" />
          <span className="text-[10px] font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider">
            Market Location
          </span>
        </div>
        <select
          id="mandi-location-select"
          value={mandiLocation}
          onChange={(e) => setMandiLocation(e.target.value)}
          className="w-full rounded-xl border border-slate-200 bg-white py-2 px-3 text-[11px] font-semibold text-slate-700 outline-none focus:border-emerald-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
        >
          {MANDI_LOCATIONS.map((loc) => (
            <option key={loc.id} value={loc.id}>
              {loc.label}
            </option>
          ))}
        </select>
      </div>

      {/* API Key section */}
      <div>
        <button
          onClick={() => setShowKeyInput(!showKeyInput)}
          className="flex items-center gap-1.5 w-full text-[10px] font-bold text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors"
        >
          <KeyRound className="h-3 w-3" />
          {govtApiKey ? 'Update API Key' : 'Add api.data.gov.in Key'}
          {showKeyInput ? <ChevronUp className="h-3 w-3 ml-auto" /> : <ChevronDown className="h-3 w-3 ml-auto" />}
        </button>

        <AnimatePresence>
          {showKeyInput && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden mt-2 space-y-2"
            >
              <input
                type="text"
                value={keyInput}
                onChange={(e) => setKeyInput(e.target.value)}
                placeholder="Paste your data.gov.in API key…"
                className="w-full rounded-xl border border-slate-200 bg-white py-2 px-3 text-[10px] font-mono text-slate-700 outline-none focus:border-emerald-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
              />
              <p className="text-[9px] text-slate-400 dark:text-slate-500 leading-relaxed">
                Register free at{' '}
                <a
                  href="https://data.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline text-emerald-600 dark:text-emerald-400"
                >
                  data.gov.in
                </a>{' '}
                to get your key and unlock live AGMARKNET prices.
              </p>
              <button
                onClick={handleSaveKey}
                className="w-full rounded-xl bg-emerald-600 py-2 text-[10px] font-bold text-white hover:bg-emerald-700 transition-all"
              >
                Save & Connect
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

/* ─────────────────────────────────────────────────────────────────────────── */
/*  Main Products component                                                    */
/* ─────────────────────────────────────────────────────────────────────────── */
const Products = ({ searchQuery, setSearchQuery, selectedCategory, setSelectedCategory }) => {
  const {
    addToCart, setIsCartOpen,
    getLivePrice, isLiveFeed, mandiLocation, MANDI_LOCATIONS,
  } = useCart();

  const [maxPrice, setMaxPrice] = useState(500);
  const [sortBy, setSortBy] = useState('popularity');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const filterCategories = [
    { id: 'all',        label: 'All Products' },
    { id: 'fruits',     label: 'Fruits'       },
    { id: 'vegetables', label: 'Vegetables'   },
    { id: 'juices',     label: 'Juices'       },
  ];

  const handleCategoryToggle = (catId) => {
    setSelectedCategory(catId === 'all' ? 'all' : catId);
  };

  const currentLocationLabel =
    MANDI_LOCATIONS.find((l) => l.id === mandiLocation)?.label ?? mandiLocation;

  // 1. Filter
  const filteredProducts = useMemo(() => {
    return productsData.filter((product) => {
      const lp = getLivePrice(product);
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      const matchesSearch =
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesPrice = lp <= maxPrice;
      return matchesCategory && matchesSearch && matchesPrice;
    });
  }, [searchQuery, selectedCategory, maxPrice, getLivePrice]);

  // 2. Sort
  const sortedProducts = useMemo(() => {
    const list = [...filteredProducts];
    if (sortBy === 'popularity') return list.sort((a, b) => b.rating - a.rating);
    if (sortBy === 'price-low')  return list.sort((a, b) => getLivePrice(a) - getLivePrice(b));
    if (sortBy === 'price-high') return list.sort((a, b) => getLivePrice(b) - getLivePrice(a));
    return list;
  }, [filteredProducts, sortBy, getLivePrice]);

  const handleAddToCart = (product) => {
    addToCart(product, 1);
    setIsCartOpen(true);
  };

  const getBadgeClass = (badgeType) => {
    switch (badgeType) {
      case 'instock':    return 'bg-red-500 text-white';
      case 'bestseller': return 'bg-orange-500 text-white';
      case 'organic':    return 'bg-yellow-500 text-slate-900';
      case 'new':        return 'bg-emerald-500 text-white';
      default:           return 'bg-slate-500 text-white';
    }
  };

  /* ── Sidebar shared filter block ── */
  const FiltersBlock = ({ mobile = false }) => (
    <div className="space-y-6">
      {/* Search */}
      <div>
        <label htmlFor={mobile ? 'mobile-search' : 'sidebar-search'} className="sr-only">Search products</label>
        <div className="relative">
          <input
            id={mobile ? 'mobile-search' : 'sidebar-search'}
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-4 pr-10 text-xs outline-none focus:border-brand-green-400 focus:bg-white dark:border-brand-darkBorder dark:bg-slate-900 dark:text-white"
          />
          <Search className="absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        </div>
      </div>

      {/* Categories */}
      <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
        <h3 className="text-sm font-extrabold text-slate-800 dark:text-white uppercase tracking-wider">Categories</h3>
        <div className="mt-4 space-y-3.5">
          {filterCategories.map((cat) => {
            const isChecked = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => handleCategoryToggle(cat.id)}
                className="flex items-center gap-3 w-full text-left text-xs font-semibold text-slate-650 hover:text-brand-forest dark:text-slate-300 dark:hover:text-white group"
              >
                <div className={`flex h-5 w-5 items-center justify-center rounded border transition-all ${
                  isChecked
                    ? 'border-brand-forest bg-brand-forest text-white dark:border-brand-green-500 dark:bg-brand-green-500'
                    : 'border-slate-200 group-hover:border-slate-350 dark:border-slate-700'
                }`}>
                  {isChecked && <Check className="h-3.5 w-3.5" />}
                </div>
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Range */}
      <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
        <div className="flex justify-between items-center">
          <h3 className="text-sm font-extrabold text-slate-800 dark:text-white uppercase tracking-wider">Price Range</h3>
        </div>
        <div className="mt-4">
          <input
            type="range" min="0" max="500"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer dark:bg-slate-700 accent-brand-forest dark:accent-brand-green-400"
          />
          <div className="mt-2 flex justify-between text-xs font-bold text-slate-500 dark:text-slate-400">
            <span>₹0</span>
            <span className="text-brand-forest dark:text-brand-green-400">₹{maxPrice}+</span>
          </div>
        </div>
      </div>

      {/* Delivery leaf card */}
      <div className="mt-6 rounded-2xl bg-brand-green-100/50 p-4 border border-brand-green-100 dark:bg-emerald-950/20 dark:border-emerald-900/30">
        <div className="flex items-start gap-3 text-brand-forest dark:text-brand-green-400">
          <Leaf className="h-5 w-5 shrink-0 mt-0.5" />
          <p className="text-[11px] font-bold leading-relaxed">
            Farm-fresh products delivered straight to your doorstep within 24 hours.
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 dark:bg-brand-darkBg">
      <div className="flex flex-col lg:flex-row gap-8">

        {/* ═══════════════════ DESKTOP SIDEBAR ═══════════════════ */}
        <aside className="hidden lg:block w-72 shrink-0 space-y-6">
          <div className="rounded-3xl bg-white p-6 shadow-sm border border-slate-100 dark:bg-brand-darkCard dark:border-brand-darkBorder space-y-6">
            <FiltersBlock />
          </div>

          {/* Live Mandi Monitor widget */}
          <LiveMandiMonitor />
        </aside>

        {/* ═══════════════════ MAIN LISTING ═══════════════════ */}
        <main className="flex-1">

          {/* Header row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-3 flex-wrap">
              {/* Mobile Filter Toggle */}
              <button
                onClick={() => setMobileFiltersOpen(true)}
                className="lg:hidden flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-600 dark:border-slate-800 dark:bg-brand-darkCard dark:text-slate-300"
              >
                <SlidersHorizontal className="h-4 w-4" />
                Filters
              </button>
              <span className="text-xs font-bold text-slate-500 dark:text-slate-450">
                Showing {sortedProducts.length} products
              </span>

              {/* Live rates pill */}
              <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-wider ${
                isLiveFeed
                  ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400'
                  : 'bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-400'
              }`}>
                <span className={`h-1.5 w-1.5 rounded-full ${isLiveFeed ? 'bg-emerald-500' : 'bg-amber-500'} animate-pulse`} />
                {isLiveFeed ? `Live · ${currentLocationLabel}` : `Mandi Rates · ${currentLocationLabel}`}
              </span>
            </div>

            {/* Sort */}
            <div className="flex items-center gap-2 self-end sm:self-auto">
              <label htmlFor="sort-dropdown" className="text-xs font-bold text-slate-500 dark:text-slate-455">
                Sort by:
              </label>
              <select
                id="sort-dropdown"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white py-1.5 px-3 text-xs font-bold text-slate-700 outline-none dark:border-slate-800 dark:bg-brand-darkCard dark:text-slate-350"
              >
                <option value="popularity">Popularity</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Empty state */}
          {sortedProducts.length === 0 && (
            <div className="text-center py-20">
              <p className="text-slate-400 dark:text-slate-600 text-6xl">🔍</p>
              <h3 className="mt-4 text-lg font-bold text-slate-750 dark:text-white">No products found</h3>
              <p className="mt-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                Try adjusting your search keywords or category filters.
              </p>
            </div>
          )}

          {/* Product Cards Grid */}
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
            <AnimatePresence>
              {sortedProducts.map((product) => {
                const livePrice = getLivePrice(product);
                const basePrice = product.price;
                const hasChanged = Math.abs(livePrice - basePrice) >= 1;
                const isHigher = livePrice > basePrice;

                return (
                  <motion.div
                    layout
                    key={product.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className="group relative rounded-3xl border border-slate-100 bg-white p-4 shadow-sm hover:shadow-premium dark:border-brand-darkBorder dark:bg-brand-darkCard"
                  >
                    {/* Image */}
                    <div
                      onClick={() => setSelectedProduct(product)}
                      className="relative h-44 w-full overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-800 cursor-pointer"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />

                      {/* Status badge */}
                      {product.badge && (
                        <span className={`absolute top-3 right-3 rounded-full px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-wider shadow-sm ${getBadgeClass(product.badgeType)}`}>
                          {product.badge}
                        </span>
                      )}

                      {/* Live rate change indicator */}
                      {hasChanged && (
                        <span className={`absolute top-3 left-3 rounded-full px-2 py-0.5 text-[8px] font-extrabold uppercase tracking-wider shadow-sm flex items-center gap-0.5 ${
                          isHigher
                            ? 'bg-red-500/90 text-white'
                            : 'bg-emerald-500/90 text-white'
                        }`}>
                          {isHigher ? '▲' : '▼'} Mandi
                        </span>
                      )}
                    </div>

                    {/* Text */}
                    <div className="mt-4">
                      <h3
                        onClick={() => setSelectedProduct(product)}
                        className="text-base font-extrabold text-slate-850 dark:text-white cursor-pointer hover:text-brand-forest dark:hover:text-brand-green-400"
                      >
                        {product.name}
                      </h3>
                      <p className="mt-1 text-[11px] font-semibold text-slate-400 dark:text-slate-500 truncate">
                        {product.description}
                      </p>

                      {/* Stars */}
                      <div className="mt-2 flex items-center gap-0.5 text-brand-yellow">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-3 w-3 ${i < product.rating ? 'fill-current' : 'text-slate-200 dark:text-slate-700'}`}
                          />
                        ))}
                      </div>

                      {/* Pricing */}
                      <div className="mt-4 flex flex-col gap-3">
                        <div className="flex justify-between items-baseline">
                          <div className="flex items-baseline gap-1.5 flex-wrap">
                            {/* Live / computed price */}
                            <span className="text-base font-extrabold text-slate-900 dark:text-white">
                              ₹{livePrice.toFixed(2)}
                            </span>
                            {/* Strike-through original if changed */}
                            {hasChanged && (
                              <span className="text-[10px] font-semibold text-slate-400 line-through dark:text-slate-600">
                                ₹{basePrice.toFixed(2)}
                              </span>
                            )}
                            <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500">
                              per {product.unit}
                            </span>
                          </div>
                          <span className="rounded-md bg-slate-100/80 px-2 py-0.5 text-[10px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                            Qty: {product.unit}
                          </span>
                        </div>

                        {/* Live rate label */}
                        <div className={`flex items-center gap-1 text-[9px] font-bold ${
                          isLiveFeed
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-amber-600 dark:text-amber-400'
                        }`}>
                          <span className={`h-1.5 w-1.5 rounded-full animate-pulse ${isLiveFeed ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                          {isLiveFeed ? 'Live Mandi Rate' : 'Latest Mandi Rate'}
                        </div>

                        {/* Order button */}
                        <button
                          onClick={() => handleAddToCart(product)}
                          className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-brand-whatsapp py-3 px-4 text-xs font-bold text-white shadow-sm hover:bg-brand-whatsappDark transition-all active:scale-[0.98]"
                        >
                          <MessageCircle className="h-4 w-4" />
                          Order on WhatsApp
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Bottom note */}
          {sortedProducts.length > 0 && (
            <div className="mt-12 text-center space-y-2">
              <p className="text-[10px] text-slate-400 dark:text-slate-600 font-semibold">
                Prices are dynamically calculated from{' '}
                <span className="text-brand-forest dark:text-brand-green-400 font-bold">
                  {currentLocationLabel}
                </span>{' '}
                wholesale Mandi rates.
              </p>
            </div>
          )}
        </main>
      </div>

      {/* ══════════════════ MOBILE FILTER OVERLAY ══════════════════ */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFiltersOpen(false)}
              className="fixed inset-0 z-50 bg-black"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed inset-y-0 left-0 z-50 w-72 max-w-[80vw] bg-white p-6 dark:bg-brand-darkCard flex flex-col h-full"
            >
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
                <h2 className="text-base font-extrabold text-slate-800 dark:text-white uppercase tracking-wider">Filters</h2>
                <button
                  onClick={() => setMobileFiltersOpen(false)}
                  className="rounded-full p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 dark:text-slate-300"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto py-6 space-y-6 no-scrollbar">
                <FiltersBlock mobile />
                {/* Live Mandi Monitor in mobile panel too */}
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                  <LiveMandiMonitor />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => setMobileFiltersOpen(false)}
                  className="w-full rounded-xl bg-brand-forest py-3 text-xs font-bold text-white hover:bg-brand-forestDark dark:bg-brand-green-700"
                >
                  Apply Filters
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Product Detail Modal */}
      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </div>
  );
};

export default Products;
