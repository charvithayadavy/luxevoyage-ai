import React from 'react';
import { Cpu, DollarSign, MessageSquare, ShieldCheck } from 'lucide-react';
import { calculateTokenCost } from '../utils/helpers';

export default function UsageTracker({ tokens, messageCount, apiMode }) {
  const cost = calculateTokenCost(tokens.prompt, tokens.completion);

  return (
    <div className="bg-luxury-card/90 border border-luxury-border rounded-xl p-4 shadow-gold-glow">
      <h3 className="font-serif text-sm font-semibold text-gold mb-3 flex items-center gap-2 tracking-wide uppercase">
        <Cpu className="w-4 h-4" />
        <span>Consultation Analytics</span>
      </h3>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-black/30 p-2.5 rounded-lg border border-luxury-border/40">
          <span className="text-[10px] text-gray-500 block uppercase tracking-wider">Messages</span>
          <div className="flex items-center gap-1.5 mt-1">
            <MessageSquare className="w-3.5 h-3.5 text-gold/80" />
            <span className="text-sm font-semibold text-white">{messageCount}</span>
          </div>
        </div>

        <div className="bg-black/30 p-2.5 rounded-lg border border-luxury-border/40">
          <span className="text-[10px] text-gray-500 block uppercase tracking-wider">Estimated Cost</span>
          <div className="flex items-center gap-0.5 mt-1 text-gold font-semibold">
            <DollarSign className="w-3.5 h-3.5" />
            <span className="text-sm">{cost}</span>
          </div>
        </div>
      </div>

      <div className="space-y-1.5 text-xs border-t border-luxury-border/40 pt-3">
        <div className="flex justify-between text-luxury-darktext">
          <span>Prompt Tokens:</span>
          <span className="font-mono text-white">{tokens.prompt.toLocaleString()}</span>
        </div>
        <div className="flex justify-between text-luxury-darktext">
          <span>Completion Tokens:</span>
          <span className="font-mono text-white">{tokens.completion.toLocaleString()}</span>
        </div>
        <div className="flex justify-between text-luxury-darktext pt-1.5 border-t border-luxury-border/20">
          <span>Consultant Mode:</span>
          <span className="font-semibold text-green-500 flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5" />
            {apiMode === 'openai' ? 'OpenAI GPT-4o' : 'Amelia Simulator'}
          </span>
        </div>
      </div>
    </div>
  );
}
