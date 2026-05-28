import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import { CartProvider } from './context/CartContext';

// Components
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Categories from './components/Categories';
import Offers from './components/Offers';
import WhyChooseUs from './components/WhyChooseUs';
import Reviews from './components/Reviews';
import Newsletter from './components/Newsletter';
import Products from './components/Products';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

function AppContent() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeView, setActiveView] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const pageVariants = {
    initial: { opacity: 0, y: 15 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -15 }
  };

  return (
    <>
      {/* 1. Splash Loader */}
      <AnimatePresence>
        {isLoading && (
          <Loader finishLoading={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {!isLoading && (
        <div className="flex flex-col min-h-screen bg-slate-50 dark:bg-brand-darkBg transition-colors duration-300">
          {/* 2. Sticky Navbar */}
          <Navbar 
            activeView={activeView} 
            setActiveView={setActiveView}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />

          {/* 3. Main Views router */}
          <main className="flex-grow">
            <AnimatePresence mode="wait">
              {activeView === 'home' && (
                <motion.div
                  key="home"
                  variants={pageVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  transition={{ duration: 0.4 }}
                >
                  <Hero setActiveView={setActiveView} />
                  <Categories 
                    setActiveView={setActiveView} 
                    setSelectedCategory={setSelectedCategory} 
                  />
                  <Offers setActiveView={setActiveView} />
                  <WhyChooseUs />
                  <Reviews />
                  <Newsletter />
                </motion.div>
              )}

              {activeView === 'shop' && (
                <motion.div
                  key="shop"
                  variants={pageVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  transition={{ duration: 0.4 }}
                >
                  <Products 
                    searchQuery={searchQuery}
                    setSearchQuery={setSearchQuery}
                    selectedCategory={selectedCategory}
                    setSelectedCategory={setSelectedCategory}
                  />
                </motion.div>
              )}

              {activeView === 'contact' && (
                <motion.div
                  key="contact"
                  variants={pageVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  transition={{ duration: 0.4 }}
                >
                  <Contact />
                </motion.div>
              )}
            </AnimatePresence>
          </main>

          {/* 4. Footer */}
          <Footer activeView={activeView} setActiveView={setActiveView} />

          {/* 5. Drawers / Overlays */}
          <CartDrawer />
          <FloatingWhatsApp />
        </div>
      )}
    </>
  );
}

function App() {
  return (
    <ThemeProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </ThemeProvider>
  );
}

export default App;
