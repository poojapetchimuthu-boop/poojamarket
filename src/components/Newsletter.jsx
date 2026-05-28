import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send } from 'lucide-react';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <section className="py-16 bg-white dark:bg-brand-darkBg">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Banner with dotted grid pattern and forest green background */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl bg-brand-forestDark px-6 py-12 shadow-xl dot-pattern text-white sm:px-12 sm:py-16 lg:p-20 dark:bg-emerald-950/70"
        >
          {/* Inner details */}
          <div className="relative mx-auto max-w-3xl text-center">
            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Join the Freshness Revolution
            </h2>
            
            <p className="mx-auto mt-4 max-w-xl text-sm font-semibold text-emerald-100/90 leading-relaxed">
              Get weekly updates on seasonal harvests, health tips, and exclusive offers delivered straight to your inbox.
            </p>

            {/* Subscribe Form */}
            <form onSubmit={handleSubmit} className="mt-10 sm:mx-auto sm:flex sm:max-w-md gap-3">
              <div className="relative min-w-0 flex-1">
                <label htmlFor="email-address" className="sr-only">
                  Email address
                </label>
                <input
                  id="email-address"
                  type="email"
                  required
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border-0 bg-white/95 px-5 py-4 pl-12 text-sm text-slate-800 outline-none transition-all placeholder-slate-450 focus:bg-white focus:ring-2 focus:ring-brand-orange dark:bg-slate-900 dark:text-white dark:focus:ring-brand-green-400"
                />
                <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              </div>
              
              <button
                type="submit"
                className="mt-4 sm:mt-0 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-orange px-6 py-4 text-sm font-bold text-white shadow-md transition-all hover:bg-brand-orangeDark active:scale-95 sm:w-auto shrink-0"
              >
                {subscribed ? 'Subscribed!' : 'Subscribe'}
                <Send className="h-4 w-4" />
              </button>
            </form>

            {/* Subscribed Success Banner */}
            {subscribed && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-3 text-xs text-yellow-300 font-extrabold"
              >
                🎉 Thank you! You have been successfully subscribed to our newsletter.
              </motion.p>
            )}
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Newsletter;
