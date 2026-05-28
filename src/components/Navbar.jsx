import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Leaf, Search, ShoppingCart, Sun, Moon, Menu, X, MessageCircle } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useCart } from '../context/CartContext';

const Navbar = ({ activeView, setActiveView, searchQuery, setSearchQuery }) => {
  const { darkMode, toggleDarkMode } = useTheme();
  const { getCartCount, setIsCartOpen } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showSearchInput, setShowSearchInput] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'shop', label: 'Shop' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleNavClick = (id) => {
    setMobileMenuOpen(false);
    if (id === 'about') {
      setActiveView('home');
      setTimeout(() => {
        const element = document.getElementById('why-choose-us');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      setActiveView(id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setActiveView('shop');
      setShowSearchInput(false);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-300 glass-nav">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4">
          
          {/* Logo Brand */}
          <div 
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <motion.div 
              whileHover={{ rotate: 15 }}
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-green-100 text-brand-forest dark:bg-emerald-950 dark:text-brand-green-400"
            >
              <Leaf className="h-6 w-6" />
            </motion.div>
            <span className="font-display text-xl font-bold tracking-tight text-brand-forest dark:text-white transition-colors">
              Pooja Fruits & Vegetables
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map(link => {
              const isActive = (link.id === 'about' && activeView === 'home' && false) || 
                               (link.id === activeView);
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`relative py-2 text-sm font-semibold tracking-wide transition-colors duration-200 ${
                    isActive 
                      ? 'text-brand-forest dark:text-brand-green-400' 
                      : 'text-slate-600 hover:text-brand-forest dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.div 
                      layoutId="activeIndicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-forest dark:bg-brand-green-400"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Action Toolbar */}
          <div className="flex items-center gap-3">
            
            {/* Desktop Search Bar */}
            <form onSubmit={handleSearchSubmit} className="relative hidden lg:flex items-center">
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-48 xl:w-60 rounded-full border border-slate-200 bg-slate-50 py-2 pl-4 pr-10 text-sm outline-none transition-all focus:w-56 xl:focus:w-72 focus:border-brand-green-400 focus:bg-white dark:border-brand-darkBorder dark:bg-slate-900 dark:text-white dark:focus:border-brand-green-500"
              />
              <button type="submit" className="absolute right-3 text-slate-400 hover:text-brand-forest dark:hover:text-white">
                <Search className="h-4 w-4" />
              </button>
            </form>

            {/* Mobile/Tablet Search Toggle */}
            <div className="lg:hidden relative">
              <button 
                onClick={() => setShowSearchInput(!showSearchInput)}
                className="rounded-full p-2 text-slate-600 hover:bg-slate-100 hover:text-brand-forest dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-white"
              >
                <Search className="h-5 w-5" />
              </button>
              <AnimatePresence>
                {showSearchInput && (
                  <motion.form 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    onSubmit={handleSearchSubmit}
                    className="absolute right-0 mt-3 w-64 flex items-center z-50 p-2 bg-white rounded-lg shadow-xl border border-slate-100 dark:bg-slate-900 dark:border-slate-800"
                  >
                    <input
                      type="text"
                      placeholder="Search products..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full rounded-md border border-slate-200 bg-slate-50 py-1.5 px-3 text-xs outline-none focus:border-brand-green-400 dark:border-brand-darkBorder dark:bg-slate-850 dark:text-white"
                      autoFocus
                    />
                    <button type="submit" className="ml-2 text-slate-400 hover:text-brand-forest">
                      <Search className="h-4 w-4" />
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className="rounded-full p-2 text-slate-600 hover:bg-slate-100 hover:text-brand-forest dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-white"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>

            {/* Shopping Cart Trigger Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative rounded-full p-2 text-slate-600 hover:bg-slate-100 hover:text-brand-forest dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-white"
              aria-label="Open cart"
            >
              <ShoppingCart className="h-5 w-5" />
              <AnimatePresence>
                {getCartCount() > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-brand-orange text-[10px] font-bold text-white shadow-sm"
                  >
                    {getCartCount()}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            {/* Order on WhatsApp button */}
            <a
              href="https://wa.me/916382428060"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-1.5 rounded-full bg-brand-forestDark px-4 py-2 text-xs font-semibold text-white shadow-md hover:bg-brand-forest transition-colors dark:bg-brand-green-700 dark:hover:bg-brand-green-600"
            >
              <MessageCircle className="h-4 w-4" />
              Order on WhatsApp
            </a>

            {/* Mobile Hamburger Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden rounded-full p-2 text-slate-600 hover:bg-slate-100 hover:text-brand-forest dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-white"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-slate-100 bg-white dark:border-brand-darkBorder dark:bg-brand-darkBg overflow-hidden"
          >
            <div className="space-y-1 px-4 py-4">
              {navLinks.map(link => {
                const isActive = activeView === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => handleNavClick(link.id)}
                    className={`block w-full rounded-lg px-4 py-2.5 text-left text-base font-semibold transition-colors ${
                      isActive
                        ? 'bg-brand-green-50 text-brand-forest dark:bg-emerald-950/40 dark:text-brand-green-400'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-brand-forest dark:text-slate-300 dark:hover:bg-slate-900'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}
              <a
                href="https://wa.me/916382428060"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-brand-forestDark px-4 py-3 text-center text-sm font-semibold text-white shadow-md hover:bg-brand-forest dark:bg-brand-green-700 dark:hover:bg-brand-green-600"
              >
                <MessageCircle className="h-5 w-5" />
                Order on WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
