import React from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { categoriesData } from '../data/productsData';

const Categories = ({ setActiveView, setSelectedCategory }) => {
  
  // Dynamic icon component resolver
  const renderIcon = (iconName, className) => {
    const IconComponent = Icons[iconName] || Icons.HelpCircle;
    return <IconComponent className={className} />;
  };

  const handleCategoryClick = (categoryId) => {
    setSelectedCategory(categoryId);
    setActiveView('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="bg-slate-50/50 py-16 dark:bg-slate-900/30 border-y border-slate-100 dark:border-slate-800/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Our Fresh Categories
          </h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-brand-forest dark:bg-brand-green-400" />
        </div>

        {/* Categories Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {categoriesData.map((category, idx) => {
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -8 }}
                onClick={() => handleCategoryClick(category.id)}
                className={`group cursor-pointer rounded-3xl border border-slate-100 bg-white p-8 shadow-sm transition-all hover:border-slate-200 hover:shadow-premium dark:border-brand-darkBorder dark:bg-brand-darkCard dark:hover:border-slate-800 dark:hover:shadow-none`}
              >
                {/* Image zoom wrapper */}
                <div className="relative h-48 w-full overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-800">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  {/* Subtle Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent opacity-65 group-hover:opacity-85 transition-opacity" />
                  
                  {/* Category Title floating on image */}
                  <span className="absolute bottom-4 left-4 text-lg font-bold text-white tracking-wide">
                    {category.name}
                  </span>
                </div>

                {/* Content Section */}
                <div className="mt-6 flex items-start gap-4">
                  {/* Icon Frame */}
                  <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${category.bgColor}`}>
                    {renderIcon(category.icon, 'h-6 w-6')}
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-bold text-slate-850 dark:text-white transition-colors group-hover:text-brand-forest dark:group-hover:text-brand-green-400">
                      {category.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400 font-medium line-clamp-3">
                      {category.description}
                    </p>
                    
                    {/* Link Action */}
                    <div className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-brand-forest dark:text-brand-green-400 hover:underline">
                      Explore Category
                      <Icons.ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Categories;
