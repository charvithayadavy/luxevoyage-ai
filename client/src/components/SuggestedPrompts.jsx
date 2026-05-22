import React from 'react';
import { motion } from 'framer-motion';
import { SUGGESTED_PROMPTS } from '../data/travelData';

export default function SuggestedPrompts({ onSelectPrompt }) {
  return (
    <div className="w-full">
      <p className="text-xs text-gray-500 uppercase tracking-widest mb-2.5 text-center font-serif italic">
        Or begin your consultation with Amelia
      </p>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-3xl mx-auto">
        {SUGGESTED_PROMPTS.map((item) => (
          <motion.button
            key={item.id}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelectPrompt(item.prompt)}
            className="flex items-center gap-3 p-3.5 glass-effect glass-effect-hover text-left rounded-xl border border-luxury-border/60 transition-all duration-300 group"
          >
            <span className="text-2xl bg-black/40 p-2 rounded-lg border border-luxury-border group-hover:border-gold/30 transition-colors">
              {item.icon}
            </span>
            <div>
              <h4 className="text-xs uppercase tracking-wider text-gold font-semibold mb-0.5">
                {item.title}
              </h4>
              <p className="text-xs text-luxury-darktext line-clamp-1 group-hover:text-white transition-colors">
                {item.prompt}
              </p>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
