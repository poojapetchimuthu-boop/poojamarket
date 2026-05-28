import React from 'react';
import { Star } from 'lucide-react';
import { testimonialsData } from '../data/productsData';

const Reviews = () => {
  return (
    <section className="bg-slate-50 py-16 dark:bg-brand-darkBg/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8 items-center">
          
          {/* Left Column: Testimonial Header */}
          <div className="lg:col-span-4 text-center lg:text-left">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              What Our Happy <br className="hidden lg:inline" /> Customers Say
            </h2>
            <div className="mx-auto lg:mx-0 mt-3 h-1 w-16 rounded-full bg-brand-forest dark:bg-brand-green-400" />
            <p className="mt-6 text-sm font-semibold leading-relaxed text-slate-500 dark:text-slate-400">
              Real stories from the families we serve across the community. Read why they choose us for their daily health and wellness needs.
            </p>
          </div>

          {/* Right Column: Customer Testimonial Cards */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonialsData.slice(0, 2).map((item, idx) => (
              <div
                key={item.id}
                className="rounded-3xl border border-slate-100 bg-white p-8 shadow-sm dark:border-brand-darkBorder dark:bg-brand-darkCard"
              >
                {/* Star Ratings */}
                <div className="flex gap-1 text-brand-yellow">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="h-4.5 w-4.5 fill-current" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="mt-5 text-sm font-medium italic leading-relaxed text-slate-655 dark:text-slate-350">
                  "{item.text}"
                </p>

                {/* Profile Details */}
                <div className="mt-6 flex items-center gap-3">
                  {/* Colored circle placeholder / custom avatar */}
                  {item.avatar ? (
                    <img
                      src={item.avatar}
                      alt={item.name}
                      className="h-10 w-10 rounded-full object-cover border border-slate-100 dark:border-slate-800"
                    />
                  ) : (
                    <div className={`h-10 w-10 rounded-full ${item.color}`} />
                  )}
                  <span className="text-sm font-extrabold text-slate-800 dark:text-white">
                    — {item.name}
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Reviews;
