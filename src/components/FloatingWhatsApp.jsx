import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

const FloatingWhatsApp = () => {
  const whatsappNumber = '916382428060';
  const defaultMessage = encodeURIComponent("Hello Pooja Fruits & Vegetables Market! I'm interested in placing an order.");

  return (
    <motion.a
      href={`https://wa.me/${whatsappNumber}?text=${defaultMessage}`}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: 'spring', stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-brand-whatsapp text-white shadow-xl hover:bg-brand-whatsappDark transition-all group"
      aria-label="Contact on WhatsApp"
    >
      {/* Pulse rings */}
      <span className="absolute inset-0 rounded-full bg-brand-whatsapp opacity-40 animate-ping group-hover:animate-none pointer-events-none" />
      <MessageCircle className="h-7 w-7" />
    </motion.a>
  );
};

export default FloatingWhatsApp;
