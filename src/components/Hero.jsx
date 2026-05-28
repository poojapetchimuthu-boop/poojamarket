import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, ArrowRight } from 'lucide-react';

const Hero = ({ setActiveView }) => {
  // Floating elements to add nature-inspired creativity
  const floatingItems = [
    { emoji: '🍎', className: 'top-12 left-[10%] animate-float-slow text-3xl md:text-4xl' },
    { emoji: '🥦', className: 'top-1/3 left-[5%] animate-float-medium text-2xl md:text-3xl' },
    { emoji: '🥕', className: 'bottom-20 left-[15%] animate-float-fast text-3xl md:text-4xl' },
    { emoji: '🍓', className: 'top-16 right-[15%] animate-float-fast text-2xl md:text-3xl' },
    { emoji: '🍋', className: 'top-1/2 right-[8%] animate-float-slow text-3xl md:text-4xl' },
    { emoji: '🍅', className: 'bottom-24 right-[12%] animate-float-medium text-3xl md:text-4xl' },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-green-50 via-white to-orange-50/50 py-16 dark:from-brand-darkBg dark:via-slate-950 dark:to-brand-darkBg md:py-24 lg:py-32">
      
      {/* Decorative Blur Orbs */}
      <div className="absolute top-1/4 left-10 h-72 w-72 rounded-full bg-brand-green-200/30 blur-3xl dark:bg-emerald-950/20" />
      <div className="absolute bottom-10 right-10 h-96 w-96 rounded-full bg-brand-orange/10 blur-3xl dark:bg-orange-950/15" />

      {/* Floating Interactive Elements */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden hidden sm:block">
        {floatingItems.map((item, idx) => (
          <span 
            key={idx} 
            className={`absolute filter drop-shadow-md opacity-80 dark:opacity-40 ${item.className}`}
          >
            {item.emoji}
          </span>
        ))}
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          
          {/* Text Content Column */}
          <div className="text-center lg:col-span-6 lg:text-left">
            
            {/* Small Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-1.5 rounded-full bg-brand-green-100 px-3.5 py-1.5 text-xs font-semibold tracking-wider text-brand-forest uppercase dark:bg-emerald-950/70 dark:text-brand-green-400"
            >
              <span className="h-2 w-2 rounded-full bg-brand-green-600 animate-pulse dark:bg-brand-green-400" />
              Fresh from the farm
            </motion.div>

            {/* Sub-heading */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-4 font-display text-base font-extrabold tracking-widest text-slate-400 uppercase dark:text-slate-500"
            >
              FRESH & ORGANIC <span className="font-serif italic capitalize tracking-normal text-brand-orange font-semibold">Harvest Market</span>
            </motion.p>

            {/* Main Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-3 font-display text-4xl font-extrabold leading-tight tracking-tight text-slate-900 dark:text-white sm:text-5xl md:text-6xl"
            >
              Nature's Freshest <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-brand-forest to-brand-green-600 bg-clip-text text-transparent dark:from-brand-green-400 dark:to-emerald-300">
                Harvest
              </span> Delivered to <br className="hidden sm:inline" />
              Your Door.
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mx-auto mt-6 max-w-xl text-base font-medium leading-relaxed text-slate-500 dark:text-slate-400 lg:mx-0"
            >
              Sourced directly from local farmers to ensure your kitchen is always stocked with nutrient-rich, pesticide-free produce and pure goodness.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start"
            >
              <button
                onClick={() => {
                  setActiveView('shop');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-brand-forestDark px-6 py-4 text-sm font-bold text-white shadow-lg shadow-brand-green-900/10 transition-all hover:bg-brand-forest hover:shadow-xl sm:w-auto dark:bg-brand-green-700 dark:hover:bg-brand-green-600 dark:shadow-none"
              >
                Shop Now
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>

              <a
                href="https://wa.me/916382428060?text=Hello%20Pooja%20Fruits%20and%20Vegetables%20Market!%20I%20would%20like%20to%20place%20an%20order."
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-brand-forestDark bg-transparent px-6 py-4 text-sm font-bold text-brand-forestDark transition-all hover:bg-brand-green-50 sm:w-auto dark:border-brand-green-500 dark:text-brand-green-400 dark:hover:bg-slate-900"
              >
                <MessageCircle className="h-5 w-5" />
                Order via WhatsApp
              </a>
            </motion.div>
          </div>

          {/* Graphic Showcase Column */}
          <div className="relative lg:col-span-6 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative w-full max-w-md md:max-w-lg"
            >
              {/* Main Image Frame with Premium Shadows & Borders */}
              <div className="relative overflow-hidden rounded-3xl border-4 border-white bg-slate-100 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
                <img
                  src="https://images.unsplash.com/photo-1610397613050-3ee99ae404de?auto=format&fit=crop&q=80&w=800"
                  alt="Fresh Organic Vegetables and Juices"
                  className="h-80 w-full object-cover sm:h-96 md:h-[420px] transition-transform duration-700 hover:scale-105"
                />
                
                {/* Gradient overlay overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Side Floating Infocard (Glassmorphic) */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="absolute -bottom-6 -left-6 hidden sm:flex items-center gap-3 rounded-2xl bg-white/95 p-4 shadow-xl border border-slate-100 backdrop-blur-md dark:bg-slate-900/95 dark:border-slate-800"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-green-100 text-brand-forest dark:bg-emerald-950 dark:text-brand-green-400 font-bold text-xl">
                  🚀
                </div>
                <div>
                  <p className="text-[10px] font-bold tracking-wider text-brand-orange uppercase">Quick Delivery</p>
                  <p className="text-xs font-extrabold text-slate-800 dark:text-white">Madurai Doorstep in 24h</p>
                </div>
              </motion.div>

              {/* Top Floating Badge */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="absolute -top-4 -right-4 bg-brand-orange px-4 py-2.5 rounded-2xl text-xs font-bold text-white shadow-lg animate-bounce"
              >
                🔥 Up to 30% OFF
              </motion.div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
