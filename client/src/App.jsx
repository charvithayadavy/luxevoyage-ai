import React, { useState, useEffect } from 'react';
import { Menu, Crown, MessageSquare, Compass, Award } from 'lucide-react';
import Sidebar from './components/Sidebar';
import ChatInterface from './components/ChatInterface';
import TravelCard from './components/TravelCard';
import { HOTEL_RECOMMENDATIONS } from './data/travelData';
import { sendChatMessage, checkServerHealth } from './services/api';

const DEFAULT_GREETING = {
  role: 'assistant',
  content: `Greetings. I am Amelia Laurent, Senior Luxury Travel Consultant at LuxeVoyage. It is an honor to assist you. 

LuxeVoyage specializes in curating premium five-star sanctuaries, private yacht charters, and VIP experiences worldwide. Whether you are dreaming of a romantic honeymoon on the Amalfi Coast, a serene overwater villa retreat in the Maldives, or a private heli-skiing adventure in the Swiss Alps, I am here to orchestrate every detail flawlessly.

Where in the world may I guide you on your next exquisite journey?`
};

export default function App() {
  const [messages, setMessages] = useState([DEFAULT_GREETING]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  
  // Track tokens used during this session
  const [tokens, setTokens] = useState({ prompt: 0, completion: 0 });
  const [apiMode, setApiMode] = useState('simulator'); // 'simulator' or 'openai'
  
  // Mobile sidebar open state
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Check health and identify mode
  useEffect(() => {
    async function determineMode() {
      // Basic check
      const healthy = await checkServerHealth();
      // In this setup, we will just retrieve backend response to check mode.
      // We will perform a simple test or assume mode is returned on first call.
    }
    determineMode();
  }, []);

  const handleSendMessage = async (textToSend) => {
    const text = textToSend || inputValue;
    if (!text.trim()) return;

    // Clear input
    if (!textToSend) setInputValue('');
    setHasError(false);

    // Add user message to UI
    const newUserMessage = { role: 'user', content: text };
    const updatedMessages = [...messages, newUserMessage];
    setMessages(updatedMessages);
    setIsLoading(true);

    try {
      // Call API Endpoint
      // Note: We send the entire conversation thread excluding system message if any
      const response = await sendChatMessage(updatedMessages);

      if (response && response.message) {
        // Update messages with assistant response
        setMessages(prev => [...prev, {
          role: 'assistant',
          content: response.message.content,
          securityFlagged: response.securityFlagged
        }]);

        // Accumulate tokens
        if (response.tokens) {
          setTokens(prev => ({
            prompt: prev.prompt + (response.tokens.prompt_tokens || 0),
            completion: prev.completion + (response.tokens.completion_tokens || 0)
          }));
        }

        // Set active mode based on response behavior
        if (response.tokens && response.tokens.prompt_tokens > 100) {
          // Real OpenAI usage typically consumes substantial prompt tokens with SYSTEM_PROMPT included
          setApiMode('openai');
        } else {
          // Real backend server sets simulator if OpenAI is empty
          setApiMode('simulator');
        }
      }
    } catch (err) {
      console.error('API execution error:', err);
      setHasError(true);
      
      // Add error disclaimer in console and update loading state
      setIsLoading(false);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleSendMessage();
  };

  const handleSelectPrompt = (promptText) => {
    handleSendMessage(promptText);
  };

  const handleClearChat = () => {
    setMessages([DEFAULT_GREETING]);
    setInputValue('');
    setTokens({ prompt: 0, completion: 0 });
    setHasError(false);
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-luxury-bg text-gray-200 font-sans">
      
      {/* Sidebar (Tablet/Desktop drawer, mobile hidden) */}
      <Sidebar
        messages={messages}
        tokens={tokens}
        apiMode={apiMode}
        onClearChat={handleClearChat}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Overlay to close sidebar on mobile */}
      {sidebarOpen && (
        <div 
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 lg:hidden"
        />
      )}

      {/* Main Container */}
      <div className="flex-1 flex flex-col h-full relative overflow-hidden">
        
        {/* Header Bar */}
        <header className="h-16 border-b border-luxury-border/60 bg-[#0c0c0e]/85 backdrop-blur-md flex items-center justify-between px-4 md:px-6 z-20">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 -ml-2 text-gold hover:bg-gold/10 rounded-lg lg:hidden transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="flex items-center gap-2 lg:hidden">
              <Crown className="w-5 h-5 text-gold" />
              <span className="font-serif font-bold text-sm tracking-wider uppercase text-white">LuxeVoyage</span>
            </div>
            <div className="hidden lg:flex items-center gap-2 text-xs text-luxury-darktext">
              <Award className="w-4.5 h-4.5 text-gold" />
              <span>Amelia Laurent, Senior Travel Advisor — Online & Ready</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-[10px] md:text-xs text-gold font-medium bg-gold/10 border border-gold/20 px-3 py-1 rounded-full flex items-center gap-1.5 shadow-gold-glow">
              <Compass className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '6s' }} />
              <span>Bespoke Consultation Service</span>
            </div>
          </div>
        </header>

        {/* Content Panel */}
        <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
          
          {/* Main Chat Interface */}
          <div className="flex-1 flex flex-col h-full border-r border-luxury-border/30">
            <ChatInterface
              messages={messages}
              inputValue={inputValue}
              onInputChange={(e) => setInputValue(e.target.value)}
              onSubmit={handleSubmit}
              isLoading={isLoading}
              onSelectPrompt={handleSelectPrompt}
              hasError={hasError}
            />
          </div>

          {/* Travel Recommendations Sidebar Panel (Visible on large screens when chat has started, or can toggle. Let's make it a smart panel that displays luxury hotels on the side to inspire users during chat!) */}
          {messages.length > 1 && (
            <div className="hidden xl:flex w-80 h-full bg-[#0d0d11]/80 backdrop-blur-lg flex-col border-l border-luxury-border/30 p-5 overflow-y-auto space-y-5">
              <div>
                <h3 className="font-serif text-sm font-semibold text-gold mb-1 flex items-center gap-1.5 uppercase tracking-wider">
                  <Compass className="w-4 h-4" />
                  <span>VIP Inspirations</span>
                </h3>
                <p className="text-[10px] text-luxury-darktext leading-relaxed">
                  Click any card to consult Amelia about the sanctuary or customize its private experiences.
                </p>
              </div>

              <div className="space-y-4">
                {HOTEL_RECOMMENDATIONS.map((hotel) => (
                  <TravelCard 
                    key={hotel.id} 
                    hotel={hotel} 
                    onInquire={handleSelectPrompt} 
                  />
                ))}
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
