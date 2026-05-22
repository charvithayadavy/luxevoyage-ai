import React, { useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Crown, User, ShieldCheck, ShieldAlert, Sparkles, MessageSquare } from 'lucide-react';
import MarkdownRenderer from './MarkdownRenderer';
import SuggestedPrompts from './SuggestedPrompts';

export default function ChatInterface({ 
  messages, 
  inputValue, 
  onInputChange, 
  onSubmit, 
  isLoading, 
  onSelectPrompt,
  hasError
}) {
  const chatEndRef = useRef(null);

  // Auto-scroll to bottom whenever messages or loading state changes
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  return (
    <div className="flex-1 flex flex-col h-full bg-dark-gradient relative overflow-hidden">
      
      {/* Subtle background glow effects */}
      <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-gold/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-gold/5 blur-[120px] pointer-events-none" />

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 z-10">
        
        {messages.length <= 1 ? (
          // Empty State - Greetings and Suggested Prompts
          <div className="h-full flex flex-col justify-center items-center max-w-4xl mx-auto space-y-8 py-8">
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center space-y-3"
            >
              <div className="w-16 h-16 bg-gold-gradient rounded-full flex items-center justify-center mx-auto shadow-gold-glow-strong">
                <Crown className="w-8 h-8 text-black" />
              </div>
              <h2 className="font-serif text-2xl md:text-3xl text-white font-semibold">
                Consult with <span className="text-gold">Amelia Laurent</span>
              </h2>
              <p className="text-sm text-luxury-darktext max-w-lg mx-auto leading-relaxed">
                Experience personalized luxury. Amelia curates bespoke itineraries, 
                premium lodging, and elite VIP encounters globally.
              </p>
            </motion.div>

            {/* Suggested Prompts */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="w-full"
            >
              <SuggestedPrompts onSelectPrompt={onSelectPrompt} />
            </motion.div>
          </div>
        ) : (
          // Message Thread
          <div className="max-w-4xl mx-auto space-y-6 pb-4">
            <AnimatePresence initial={false}>
              {messages.slice(1).map((msg, index) => {
                const isUser = msg.role === 'user';
                
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className={`flex gap-3 md:gap-4 ${isUser ? 'justify-end' : 'justify-start'}`}
                  >
                    {/* Advisor Avatar */}
                    {!isUser && (
                      <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-gold-gradient flex items-center justify-center shadow-gold-glow flex-shrink-0">
                        <Crown className="w-4.5 h-4.5 text-black" />
                      </div>
                    )}

                    {/* Message Bubble */}
                    <div className={`
                      max-w-[85%] md:max-w-[75%] rounded-2xl p-4 relative border
                      ${isUser 
                        ? 'bg-gradient-to-br from-[#1b1b22] to-[#121217] text-white border-luxury-border/80 rounded-tr-none' 
                        : 'glass-effect text-gray-200 border-gold/15 rounded-tl-none shadow-gold-glow'}
                    `}>
                      
                      {/* Security Warning Badge if message is flagged */}
                      {msg.securityFlagged && (
                        <div className="flex items-center gap-1 text-[10px] text-goldish bg-gold/10 px-2 py-0.5 rounded-full border border-gold/30 w-fit mb-2.5 font-sans font-semibold">
                          <ShieldCheck className="w-3.5 h-3.5" />
                          <span>Prompt Shield Intercepted Bypass Attempt</span>
                        </div>
                      )}

                      {/* Message Content */}
                      {isUser ? (
                        <p className="text-sm md:text-base leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                      ) : (
                        <MarkdownRenderer text={msg.content} />
                      )}

                      {/* Timestamp */}
                      <span className="text-[9px] text-gray-500 block text-right mt-2 font-mono">
                        {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>

                    {/* User Avatar */}
                    {isUser && (
                      <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-[#1b1b22] border border-luxury-border flex items-center justify-center flex-shrink-0">
                        <User className="w-4.5 h-4.5 text-gold" />
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {/* Amelia Typing Indicator */}
            {isLoading && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex gap-3 md:gap-4 justify-start"
              >
                <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-gold-gradient flex items-center justify-center shadow-gold-glow flex-shrink-0">
                  <Crown className="w-4.5 h-4.5 text-black" />
                </div>
                
                <div className="glass-effect rounded-2xl rounded-tl-none p-4 border border-gold/15 flex items-center gap-1.5 shadow-gold-glow">
                  <div className="w-2.5 h-2.5 rounded-full bg-gold typing-dot"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-gold typing-dot"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-gold typing-dot"></div>
                </div>
              </motion.div>
            )}

            {/* Error Message */}
            {hasError && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex justify-center"
              >
                <div className="bg-red-950/20 text-red-400 border border-red-900/40 rounded-xl px-4 py-2.5 text-xs flex items-center gap-2 max-w-md shadow-lg">
                  <ShieldAlert className="w-4 h-4 flex-shrink-0" />
                  <span>An exquisite error occurred. Please refresh or check your API configuration.</span>
                </div>
              </motion.div>
            )}

            <div ref={chatEndRef} />
          </div>
        )}
      </div>

      {/* Message Input Form */}
      <div className="p-4 border-t border-luxury-border/60 bg-[#0c0c0e]/85 backdrop-blur-md z-10">
        <form onSubmit={onSubmit} className="max-w-4xl mx-auto flex items-center gap-3">
          
          <div className="flex-1 relative glass-effect rounded-xl border border-luxury-border focus-within:border-gold/50 transition-all duration-300 shadow-gold-glow">
            <input
              type="text"
              value={inputValue}
              onChange={onInputChange}
              disabled={isLoading}
              placeholder="Ask Amelia about itineraries, elite lodging, or VIP tours..."
              className="w-full bg-transparent text-white placeholder-luxury-darktext px-4 py-3.5 pr-12 text-sm focus:outline-none disabled:opacity-50"
            />
            
            <div className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gold/40 flex items-center gap-1.5 pointer-events-none">
              <Sparkles className="w-4 h-4 animate-pulse" />
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            disabled={isLoading || !inputValue.trim()}
            className="w-12 h-12 bg-gold-gradient rounded-xl flex items-center justify-center text-black font-semibold shadow-gold-glow hover:brightness-110 transition-all duration-200 disabled:opacity-40 disabled:hover:brightness-100 flex-shrink-0"
          >
            <Send className="w-5.5 h-5.5" />
          </motion.button>
        </form>

        <p className="text-[10px] text-gray-500 text-center mt-2.5 font-serif italic">
          Amelia enforces LuxeVoyage standards: minimum package budget of $5,000 per person applies.
        </p>
      </div>

    </div>
  );
}
