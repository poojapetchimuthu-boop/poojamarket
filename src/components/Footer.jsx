import React from 'react';
import { Leaf, Phone, MapPin, MessageCircle, Star } from 'lucide-react';

const Footer = ({ activeView, setActiveView }) => {
  
  const handleLinkClick = (viewId) => {
    if (viewId === 'about') {
      setActiveView('home');
      setTimeout(() => {
        const element = document.getElementById('why-choose-us');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      setActiveView(viewId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#0b0f19] text-slate-300 pt-16 pb-8 border-t border-slate-900/50 dark:bg-black/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Foot top layout */}
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 pb-12 border-b border-slate-800">
          
          {/* Brand Info */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleLinkClick('home')}>
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-950 text-brand-green-400">
                <Leaf className="h-5 w-5" />
              </div>
              <span className="font-display text-lg font-bold text-white tracking-tight">
                Pooja Fruits & Vegetables
              </span>
            </div>
            <p className="text-xs leading-relaxed text-slate-400 font-semibold mt-2">
              Committed to bringing the vitality of nature's best harvests to your dining table with transparency and care.
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="text-sm font-extrabold text-white tracking-wider uppercase">Navigation</h4>
            <ul className="mt-4 space-y-2.5 text-xs font-semibold">
              <li>
                <button 
                  onClick={() => handleLinkClick('home')} 
                  className={`hover:text-brand-green-400 transition-colors ${activeView === 'home' ? 'text-brand-green-400' : ''}`}
                >
                  Home
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleLinkClick('shop')} 
                  className={`hover:text-brand-green-400 transition-colors ${activeView === 'shop' ? 'text-brand-green-400' : ''}`}
                >
                  Shop
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleLinkClick('about')} 
                  className="hover:text-brand-green-400 transition-colors"
                >
                  About
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleLinkClick('contact')} 
                  className={`hover:text-brand-green-400 transition-colors ${activeView === 'contact' ? 'text-brand-green-400' : ''}`}
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-sm font-extrabold text-white tracking-wider uppercase">Contact Us</h4>
            <ul className="mt-4 space-y-3.5 text-xs font-semibold">
              <li>
                <a 
                  href="https://wa.me/916382428060" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center gap-2 rounded-lg bg-emerald-900/30 border border-emerald-800/40 p-2 text-brand-green-400 hover:bg-emerald-900/40 w-fit"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp: 6382428060</span>
                </a>
              </li>
              <li className="flex items-center gap-2 mt-2">
                <Phone className="h-3.5 w-3.5 text-slate-400" />
                <a href="tel:6382428060" className="hover:text-white transition-colors">6382428060</a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-3.5 w-3.5 text-slate-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  Pudur Vandi Pathai Reserve Line, Madurai - 14, Tamil Nadu
                </span>
              </li>
            </ul>
          </div>

          {/* Operating Hours */}
          <div>
            <h4 className="text-sm font-extrabold text-white tracking-wider uppercase">Hours</h4>
            <ul className="mt-4 space-y-2 text-xs font-semibold text-slate-400">
              <li className="flex justify-between border-b border-slate-900/80 pb-1.5">
                <span>Mon - Sat:</span>
                <span className="text-white">6:00 AM - 8:00 PM</span>
              </li>
              <li className="flex justify-between pt-0.5">
                <span>Sunday:</span>
                <span className="text-white">6:00 AM - 12:00 PM</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Foot Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between mt-8 text-[11px] font-bold tracking-wider text-slate-500 uppercase">
          <p>© 2026 Pooja Fruits & Vegetables. Managed by P. Thangamurugan</p>
          <div className="flex gap-6 mt-4 sm:mt-0">
            <a href="#" className="hover:text-slate-400">Privacy Policy</a>
            <a href="#" className="hover:text-slate-400">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
