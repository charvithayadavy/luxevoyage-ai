import React, { useState } from 'react';
import { 
  Crown, Trash2, Download, Calendar, Sparkles, MapPin, 
  ChevronRight, ShieldAlert, Cpu, HeartHandshake, Compass
} from 'lucide-react';
import { SEASONAL_ADVICE } from '../data/travelData';
import { exportChatToText, exportChatToJSON } from '../utils/helpers';
import UsageTracker from './UsageTracker';

export default function Sidebar({ 
  messages, 
  tokens, 
  apiMode, 
  onClearChat, 
  isOpen, 
  onClose 
}) {
  const [selectedSeason, setSelectedSeason] = useState('Summer');

  const seasons = ['Spring', 'Summer', 'Autumn', 'Winter'];
  const seasonInfo = SEASONAL_ADVICE[selectedSeason];

  return (
    <aside className={`
      fixed lg:static top-0 left-0 z-40 w-80 h-screen 
      bg-luxury-bg/95 lg:bg-luxury-bg border-r border-luxury-border/80
      transition-transform duration-300 ease-in-out flex flex-col justify-between
      ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
    `}>
      {/* Top Branding Section */}
      <div className="p-6 border-b border-luxury-border/60">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gold-gradient rounded-xl flex items-center justify-center shadow-gold-glow">
            <Crown className="w-5.5 h-5.5 text-black" />
          </div>
          <div>
            <h1 className="font-serif text-xl font-bold text-white tracking-wide flex items-center gap-1.5">
              <span>LuxeVoyage</span>
              <span className="text-gold font-sans text-xs bg-gold/10 px-2 py-0.5 rounded-full border border-gold/20">AI</span>
            </h1>
            <p className="text-[10px] text-luxury-darktext uppercase tracking-widest mt-0.5">Bespoke Travel Concierge</p>
          </div>
        </div>
      </div>

      {/* Middle Scrolling Features Panel */}
      <div className="flex-1 overflow-y-auto p-5 space-y-6">
        
        {/* Analytics Widget */}
        <UsageTracker 
          tokens={tokens} 
          messageCount={messages.filter(m => m.role === 'user').length} 
          apiMode={apiMode} 
        />

        {/* Seasonal Travel Advice */}
        <div className="bg-luxury-card/50 border border-luxury-border/60 rounded-xl p-4">
          <h3 className="font-serif text-sm font-semibold text-gold mb-3 flex items-center gap-2 tracking-wide uppercase">
            <Calendar className="w-4 h-4" />
            <span>Seasonal Travel Guide</span>
          </h3>

          {/* Season Selector tabs */}
          <div className="grid grid-cols-4 gap-1 mb-3 bg-black/40 p-1 rounded-lg border border-luxury-border/30">
            {seasons.map(season => (
              <button
                key={season}
                onClick={() => setSelectedSeason(season)}
                className={`
                  py-1 text-[10px] font-semibold rounded transition-all duration-200
                  ${selectedSeason === season 
                    ? 'bg-gold text-black shadow-md' 
                    : 'text-luxury-darktext hover:text-white'}
                `}
              >
                {season}
              </button>
            ))}
          </div>

          <div className="space-y-3 bg-black/20 p-3 rounded-lg border border-luxury-border/20 text-xs">
            <div className="flex justify-between items-center text-gray-500 font-semibold border-b border-luxury-border/30 pb-1.5">
              <span className="uppercase tracking-widest text-[9px]">Optimal Period</span>
              <span className="text-gold">{seasonInfo.period}</span>
            </div>

            <div className="space-y-2">
              <span className="text-white font-semibold uppercase tracking-wider text-[9px] block">Recommended Sancturies</span>
              {seasonInfo.destinations.map((dest, idx) => (
                <div key={idx} className="flex gap-1.5 items-start">
                  <MapPin className="w-3.5 h-3.5 text-gold flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="text-white font-medium block">{dest.name}</span>
                    <span className="text-[10px] text-luxury-darktext">{dest.highlights}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-3 bg-gold/5 p-2 rounded border border-gold/10 italic text-[11px] text-gold-light leading-relaxed">
              <strong>Amelia's Tip:</strong> {seasonInfo.tip}
            </div>
          </div>
        </div>

        {/* Security and AI Guardrails Info */}
        <div className="bg-luxury-card/30 border border-luxury-border/40 rounded-xl p-4 text-xs space-y-2.5">
          <h3 className="font-serif text-sm font-semibold text-gold flex items-center gap-2 tracking-wide uppercase">
            <Cpu className="w-4 h-4" />
            <span>AI Safety & Guardrails</span>
          </h3>
          <p className="text-[11px] text-luxury-darktext leading-relaxed">
            Amelia Laurent is armored with real-time prompt protection.
          </p>
          <div className="space-y-1.5 text-luxury-darktext font-mono text-[10px]">
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-gold"></span>
              <span>Sanitization active</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-gold"></span>
              <span>Competitor shield enabled</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-gold"></span>
              <span>Budget thresholds checked</span>
            </div>
          </div>
        </div>

      </div>

      {/* Bottom Control Actions */}
      <div className="p-5 border-t border-luxury-border/60 space-y-3 bg-[#0d0d11]">
        
        {/* Export Chat */}
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => exportChatToText(messages)}
            disabled={messages.length <= 1}
            className="flex items-center justify-center gap-1.5 py-2 px-3 bg-black/40 hover:bg-gold/10 hover:border-gold/30 disabled:opacity-40 disabled:hover:bg-black/40 disabled:hover:border-luxury-border/40 text-xs font-semibold text-white rounded-lg border border-luxury-border transition-all duration-300"
          >
            <Download className="w-3.5 h-3.5" />
            <span>TXT Export</span>
          </button>
          <button
            onClick={() => exportChatToJSON(messages)}
            disabled={messages.length <= 1}
            className="flex items-center justify-center gap-1.5 py-2 px-3 bg-black/40 hover:bg-gold/10 hover:border-gold/30 disabled:opacity-40 disabled:hover:bg-black/40 disabled:hover:border-luxury-border/40 text-xs font-semibold text-white rounded-lg border border-luxury-border transition-all duration-300"
          >
            <Download className="w-3.5 h-3.5" />
            <span>JSON Export</span>
          </button>
        </div>

        {/* Clear Chat */}
        <button
          onClick={onClearChat}
          className="w-full flex items-center justify-center gap-2 py-2 px-3 bg-red-950/20 hover:bg-red-950/40 text-red-400 hover:text-red-300 border border-red-950/40 hover:border-red-900/60 transition-colors duration-300 text-xs font-semibold rounded-lg"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Clear Consultation</span>
        </button>

        <div className="text-center text-[10px] text-gray-500 font-serif pt-1.5">
          <span>LuxeVoyage © 2026. All rights reserved.</span>
        </div>
      </div>
    </aside>
  );
}
