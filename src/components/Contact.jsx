import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Phone, MapPin, User, Send, ShieldCheck, Truck, Sprout } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    subject: 'Wholesale Inquiry',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.phone) {
      setSubmitted(true);
      // Wait shortly and reset
      setTimeout(() => {
        setSubmitted(false);
        setFormData({
          name: '',
          phone: '',
          subject: 'Wholesale Inquiry',
          message: ''
        });
      }, 5000);
    }
  };

  return (
    <div className="bg-slate-50 dark:bg-brand-darkBg min-h-screen">
      
      {/* 1. Contact Banner Header */}
      <div className="relative overflow-hidden bg-brand-forestDark py-16 text-center text-white dark:bg-emerald-950/80">
        {/* Background Image of Veggies with blur and overlay */}
        <div className="absolute inset-0 bg-cover bg-center opacity-25" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&q=80&w=1200')" }} />
        <div className="absolute inset-0 bg-brand-forestDark/80 dark:bg-slate-950/80" />
        
        <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-orange px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-white mb-4 shadow-sm">
            Get In Touch
          </span>
          <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
            Farm Fresh Quality, <br />
            Straight to Your Home.
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm font-semibold text-emerald-100/90 leading-relaxed">
            Whether you're looking for seasonal organic produce or daily essentials, we're here to help you get the best nature has to offer.
          </p>
        </div>
      </div>

      {/* 2. Main Form & Info Section */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          
          {/* Left Column: Form Card */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-white p-8 shadow-sm dark:bg-brand-darkCard border border-slate-100 dark:border-brand-darkBorder">
              <h2 className="font-display text-2xl font-extrabold text-slate-800 dark:text-white">
                Send us a Message
              </h2>
              
              <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {/* Name field */}
                  <div>
                    <label htmlFor="user-name" className="block text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                      Your Name
                    </label>
                    <input
                      id="user-name"
                      type="text"
                      required
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 px-4 text-sm text-slate-800 outline-none transition-all focus:border-brand-green-400 focus:bg-white dark:border-brand-darkBorder dark:bg-slate-900 dark:text-white"
                    />
                  </div>

                  {/* Phone field */}
                  <div>
                    <label htmlFor="user-phone" className="block text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                      Phone Number
                    </label>
                    <input
                      id="user-phone"
                      type="tel"
                      required
                      placeholder="6382428060"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 px-4 text-sm text-slate-800 outline-none transition-all focus:border-brand-green-400 focus:bg-white dark:border-brand-darkBorder dark:bg-slate-900 dark:text-white"
                    />
                  </div>
                </div>

                {/* Subject Dropdown */}
                <div>
                  <label htmlFor="subject" className="block text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    Subject
                  </label>
                  <select
                    id="subject"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 px-4 text-sm text-slate-800 outline-none transition-all focus:border-brand-green-400 focus:bg-white dark:border-brand-darkBorder dark:bg-slate-900 dark:text-white"
                  >
                    <option value="Wholesale Inquiry">Wholesale Inquiry</option>
                    <option value="Home Delivery Order">Home Delivery Order</option>
                    <option value="Product Availability">Product Availability</option>
                    <option value="Feedback / Query">Feedback / Query</option>
                  </select>
                </div>

                {/* Message Box */}
                <div>
                  <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    rows="4"
                    required
                    placeholder="How can we help you today?"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 px-4 text-sm text-slate-800 outline-none transition-all focus:border-brand-green-400 focus:bg-white dark:border-brand-darkBorder dark:bg-slate-900 dark:text-white"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-forestDark px-6 py-4 text-sm font-bold text-white shadow-md transition-all hover:bg-brand-forest active:scale-[0.98] dark:bg-brand-green-700 dark:hover:bg-brand-green-600"
                >
                  Send Message
                  <Send className="h-4 w-4" />
                </button>

                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-xl bg-emerald-50 p-4 text-xs font-bold text-brand-green-800 dark:bg-emerald-950/30 dark:text-brand-green-400"
                  >
                    🎉 Thank you! Your message has been sent successfully. We will get back to you shortly.
                  </motion.div>
                )}
              </form>
            </div>
          </div>

          {/* Right Column: Contact Details Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Owner Details Card */}
            <div className="rounded-3xl bg-slate-100 p-6 dark:bg-slate-900 border border-slate-200/50 dark:border-brand-darkBorder">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-green-100 text-brand-forest dark:bg-emerald-950 dark:text-brand-green-400">
                  <User className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-slate-800 dark:text-white">P. Thangamurugan</h3>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Owner & Founder</p>
                </div>
              </div>

              <div className="mt-6 space-y-4 text-sm font-semibold text-slate-650 dark:text-slate-350">
                <a href="tel:6382428060" className="flex items-center gap-3 hover:text-brand-forest dark:hover:text-brand-green-400">
                  <Phone className="h-4 w-4 text-brand-orange" />
                  6382428060
                </a>
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-brand-orange shrink-0 mt-0.5" />
                  <span>
                    Pudur Vandi Pathai Reserve Line, <br />
                    Madurai - 14, Tamil Nadu
                  </span>
                </div>
              </div>
            </div>

            {/* Fast Support / WhatsApp Card */}
            <div className="rounded-3xl bg-brand-forest/10 p-6 border border-brand-forest/20 dark:bg-emerald-950/20 dark:border-emerald-800/30">
              <h3 className="text-lg font-extrabold text-brand-forest dark:text-brand-green-400">Fast Support?</h3>
              <p className="mt-2 text-xs font-semibold leading-relaxed text-slate-600 dark:text-slate-300">
                Send us a direct message on WhatsApp for instant orders and quick replies regarding item availability.
              </p>
              
              <a
                href="https://wa.me/916382428060?text=Hello%20Pooja%20Fruits%20and%20Vegetables%20Market!%20I%20have%20a%20question."
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-brand-whatsapp px-5 py-3 text-xs font-extrabold text-white shadow-md hover:bg-brand-whatsappDark transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                Start a Chat
              </a>
            </div>

            {/* Live Map Card */}
            <div className="rounded-3xl bg-white overflow-hidden shadow-sm dark:bg-brand-darkCard border border-slate-100 dark:border-brand-darkBorder p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3 flex items-center gap-1">
                <MapPin className="h-4 w-4" /> Local Presence
              </p>
              <div className="relative h-44 w-full rounded-2xl overflow-hidden bg-slate-150">
                {/* Embed Real Responsive Google Maps */}
                <iframe
                  title="Pooja Market Madurai Location"
                  src="https://maps.google.com/maps?q=Pudur%20Vandi%20Pathai%20Reserve%20Line%2C%20Madurai&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  className="absolute inset-0 h-full w-full border-0 rounded-2xl"
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* 3. Bottom Trust Badge Banner */}
      <div className="bg-[#090D16] text-white py-12 dark:bg-black/40 border-t border-brand-darkBorder/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="font-display text-2xl font-extrabold">We value your Trust</h3>
          <p className="mx-auto mt-3 max-w-2xl text-xs font-semibold leading-relaxed text-slate-400">
            Pooja Fruits & Vegetables is committed to delivering only the finest hand-picked produce to your kitchen table every single morning.
          </p>

          <div className="mt-8 flex flex-wrap justify-center items-center gap-8 sm:gap-16">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-green-900/40 text-brand-green-400 border border-brand-green-800">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <span className="text-xs font-extrabold tracking-wider uppercase">100% Organic</span>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-green-900/40 text-brand-green-400 border border-brand-green-800">
                <Truck className="h-5 w-5" />
              </div>
              <span className="text-xs font-extrabold tracking-wider uppercase">Fast Delivery</span>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-green-900/40 text-brand-green-400 border border-brand-green-800">
                <Sprout className="h-5 w-5" />
              </div>
              <span className="text-xs font-extrabold tracking-wider uppercase">Farm Direct</span>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Contact;
