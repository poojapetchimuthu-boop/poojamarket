import React from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { whyChooseUsData } from '../data/productsData';

const WhyChooseUs = () => {
  // Map strings to Lucide components
  const iconMap = {
    LeafyGreen: Icons.Leaf,
    Truck: Icons.Truck,
    BadgeCheck: Icons.BadgeCheck,
    Coins: Icons.Coins
  };

  return (
    <section id="why-choose-us" className="relative py-16 bg-white dark:bg-brand-darkBg overflow-hidden">
      
      {/* Decorative SVG grid background overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-5 dark:opacity-[0.02]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl"
          >
            Why Choose Our Market?
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            className="mx-auto mt-3 h-1 w-16 rounded-full bg-brand-forest dark:bg-brand-green-400" 
          />
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.7 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-sm font-medium leading-relaxed text-slate-500 dark:text-slate-400"
          >
            We are dedicated to bringing health and vitality to your dining table by sourcing the absolute best local produce with unmatched customer service.
          </motion.p>
        </div>

        {/* Benefits Grid */}
        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {whyChooseUsData.map((item, idx) => {
            const IconComponent = iconMap[item.icon] || Icons.HelpCircle;
            
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="relative rounded-3xl border border-slate-100 bg-slate-50/50 p-6 text-center shadow-sm dark:border-brand-darkBorder dark:bg-brand-darkCard/50"
              >
                {/* Icon Container */}
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-green-100 text-brand-forest shadow-sm dark:bg-emerald-950 dark:text-brand-green-400">
                  <IconComponent className="h-7 w-7" />
                </div>

                <h3 className="mt-5 text-lg font-bold text-slate-850 dark:text-white">
                  {item.title}
                </h3>
                
                <p className="mt-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400 font-medium">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;
