import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Tag, ArrowRight, Percent } from 'lucide-react';

const Offers = ({ setActiveView }) => {
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0);
      const difference = midnight - now;

      let hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      let minutes = Math.floor((difference / 1000 / 60) % 60);
      let seconds = Math.floor((difference / 1000) % 60);

      setTimeLeft({
        hours: hours < 10 ? `0${hours}` : hours,
        minutes: minutes < 10 ? `0${minutes}` : minutes,
        seconds: seconds < 10 ? `0${seconds}` : seconds,
      });
    };

    calculateTimeLeft();
    const interval = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-16 bg-slate-50 dark:bg-slate-900/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Banner with Premium Orange/Red Gradients and Glassmorphism details */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-brand-orange to-red-500 py-12 px-6 shadow-xl sm:px-12 md:py-16 lg:px-16"
        >
          {/* Decorative shapes */}
          <div className="absolute top-0 right-0 -mt-10 -mr-10 h-40 w-40 rounded-full bg-white/10 blur-xl" />
          <div className="absolute bottom-0 left-0 -mb-10 -ml-10 h-60 w-60 rounded-full bg-black/10 blur-2xl" />

          <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            
            {/* Promo Info */}
            <div className="lg:col-span-7 text-center lg:text-left text-white">
              <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider backdrop-blur-md">
                <Tag className="h-3.5 w-3.5 text-yellow-300" />
                Today's Fresh Deals
              </span>
              
              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl leading-tight">
                Up to <span className="text-yellow-300">30% OFF</span> on <br />
                Organic Fruits & Juices
              </h2>
              
              <p className="mt-4 max-w-lg text-sm font-semibold text-orange-50/90 leading-relaxed">
                Taste the pure, sweet elixir of local orchards and fresh harvests at unbeatable prices. Sourced from local fields and delivered straight to your door.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
                <button
                  onClick={() => {
                    setActiveView('shop');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-extrabold text-brand-orange shadow-md transition-all hover:bg-orange-50 hover:shadow-lg"
                >
                  Shop Deals Now
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Countdown Timer Widget */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center">
              <p className="text-xs font-extrabold uppercase tracking-widest text-white/90 mb-4 flex items-center gap-1">
                <Percent className="h-4 w-4 text-yellow-300" />
                DEAL ENDS IN
              </p>
              
              {/* Countdown numbers grid */}
              <div className="flex gap-3 sm:gap-4">
                {/* Hours */}
                <div className="flex flex-col items-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-2xl font-extrabold text-white shadow-inner backdrop-blur-md border border-white/20 sm:h-20 sm:w-20 sm:text-3xl">
                    {timeLeft.hours}
                  </div>
                  <span className="mt-2 text-[10px] font-extrabold tracking-wider text-orange-100 uppercase">Hours</span>
                </div>

                <div className="text-2xl font-bold text-white self-center -translate-y-3 sm:text-3xl">:</div>

                {/* Minutes */}
                <div className="flex flex-col items-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-2xl font-extrabold text-white shadow-inner backdrop-blur-md border border-white/20 sm:h-20 sm:w-20 sm:text-3xl">
                    {timeLeft.minutes}
                  </div>
                  <span className="mt-2 text-[10px] font-extrabold tracking-wider text-orange-100 uppercase">Mins</span>
                </div>

                <div className="text-2xl font-bold text-white self-center -translate-y-3 sm:text-3xl">:</div>

                {/* Seconds */}
                <div className="flex flex-col items-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-2xl font-extrabold text-white shadow-inner backdrop-blur-md border border-white/20 sm:h-20 sm:w-20 sm:text-3xl">
                    {timeLeft.seconds}
                  </div>
                  <span className="mt-2 text-[10px] font-extrabold tracking-wider text-orange-100 uppercase">Secs</span>
                </div>
              </div>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Offers;
