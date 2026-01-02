
import React, { useState, useRef, useEffect } from 'react';
import { getLegalAssistantResponse } from '../geminiService';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const ChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Bienvenido a Vanderbilt & Asociados. Soy su asistente virtual. ¿En qué asunto legal puedo asistirle hoy?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    const response = await getLegalAssistantResponse(userMessage);
    
    setMessages(prev => [...prev, { role: 'assistant', content: response }]);
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100] font-sans">
      {/* Trigger Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`flex h-16 w-16 items-center justify-center rounded-full shadow-2xl transition-all duration-300 transform hover:scale-110 ${isOpen ? 'bg-navy text-accent-gold rotate-90' : 'bg-primary text-white'}`}
      >
        <span className="material-symbols-outlined text-3xl">
          {isOpen ? 'close' : 'smart_toy'}
        </span>
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="absolute bottom-20 right-0 w-[380px] h-[550px] bg-white dark:bg-navy-light rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden animate-fade-in-up">
          {/* Header */}
          <div className="bg-primary p-6 text-white flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
              <span className="material-symbols-outlined text-accent-gold">balance</span>
            </div>
            <div>
              <h3 className="font-serif font-bold text-lg leading-tight">Vanderbilt AI</h3>
              <p className="text-[10px] uppercase tracking-widest text-blue-200">Asistente Legal Virtual</p>
            </div>
          </div>

          {/* Messages Area */}
          <div ref={scrollRef} className="flex-grow p-6 overflow-y-auto space-y-4 bg-slate-50 dark:bg-navy">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed ${
                  msg.role === 'user' 
                    ? 'bg-primary text-white rounded-tr-none' 
                    : 'bg-white dark:bg-navy-light text-slate-700 dark:text-slate-200 shadow-sm border border-slate-100 dark:border-slate-800 rounded-tl-none'
                }`}>
                  {msg.content}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white dark:bg-navy-light p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 rounded-tl-none flex gap-1">
                  <div className="w-1.5 h-1.5 bg-accent-gold rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-accent-gold rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-1.5 h-1.5 bg-accent-gold rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
              </div>
            )}
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white dark:bg-navy-light border-t border-slate-100 dark:border-slate-800">
            <div className="relative flex items-center">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Escriba su consulta..."
                className="w-full pl-4 pr-12 py-3 bg-slate-100 dark:bg-navy border-none rounded-xl text-sm focus:ring-2 focus:ring-primary dark:text-white"
              />
              <button 
                onClick={handleSend}
                disabled={isLoading}
                className="absolute right-2 text-primary hover:text-primary-dark transition-colors disabled:opacity-50"
              >
                <span className="material-symbols-outlined">send</span>
              </button>
            </div>
            <p className="text-[9px] text-center text-slate-400 mt-3 uppercase tracking-tighter">
              Asistencia preliminar generada por IA • Sujeta a términos de uso
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatBot;
