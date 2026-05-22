import React from 'react';
import { motion } from 'framer-motion';
import { Star, ShieldCheck, MapPin, DollarSign } from 'lucide-react';

export default function TravelCard({ hotel, onInquire }) {
  const { name, location, price, rating, perks, imageDesc } = hotel;

  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ duration: 0.3 }}
      className="glass-effect glass-effect-hover rounded-xl overflow-hidden shadow-gold-glow flex flex-col h-full border border-luxury-border"
    >
      <div className="h-44 bg-gradient-to-br from-luxury-cardHover to-[#191924] relative flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-black/40 z-10" />
        {/* Placeholder image representation with elegant typography */}
        <div className="z-20 text-center">
          <MapPin className="text-gold w-8 h-8 mx-auto mb-2 opacity-80" />
          <span className="font-serif italic text-gold text-lg block">{location}</span>
          <span className="text-white font-semibold text-sm tracking-wide uppercase mt-1 block">{name}</span>
        </div>
        <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-gold/30 z-20 flex items-center gap-1">
          <Star className="w-3.5 h-3.5 fill-gold text-gold" />
          <span className="text-xs font-semibold text-white">{rating}</span>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-serif text-white text-lg font-semibold mb-2">{name}</h3>
          
          <div className="space-y-2 mb-4">
            {perks.map((perk, index) => (
              <div key={index} className="flex items-start gap-2 text-xs text-luxury-darktext">
                <ShieldCheck className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                <span>{perk}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-luxury-border/60 flex items-center justify-between">
          <div>
            <span className="text-[10px] text-gray-500 uppercase tracking-widest block">Starting At</span>
            <div className="flex items-center text-gold font-serif font-bold text-lg">
              <DollarSign className="w-4 h-4" />
              <span>{price.toLocaleString()}</span>
              <span className="text-xs text-luxury-darktext font-sans font-normal ml-1">/ night</span>
            </div>
          </div>

          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => onInquire(`Tell me more about staying at ${name} in ${location}. What VIP experiences and packages can LuxeVoyage arrange there?`)}
            className="px-4 py-2 bg-gradient-to-r from-gold-dark to-gold text-black font-semibold text-xs rounded-lg hover:from-gold hover:to-gold-light transition-all duration-300 shadow-md"
          >
            Inquire VIP
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
