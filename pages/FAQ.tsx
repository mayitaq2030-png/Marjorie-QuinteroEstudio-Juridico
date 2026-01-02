
import React, { useState } from 'react';
import { FAQS } from '../constants';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="bg-navy min-h-screen text-white">
      <section className="py-32 px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 blur-sm">
          <img src="https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&q=80&w=2000" className="w-full h-full object-cover grayscale" />
        </div>
        <div className="relative z-10 mx-auto max-w-4xl text-center">
           <span className="text-accent-gold text-xs font-bold uppercase tracking-widest mb-4 block">Centro de Ayuda</span>
           <h1 className="text-5xl md:text-7xl font-serif font-bold mb-8">Respuestas a tus Dudas Legales</h1>
           <p className="text-lg text-slate-300 font-light max-w-2xl mx-auto">Claridad y Confianza. Un recurso diseñado para explicar nuestro compromiso con su tranquilidad.</p>
        </div>
      </section>

      <section className="py-24 px-6 lg:px-8">
        <div className="mx-auto max-w-3xl space-y-4">
          {FAQS.map((faq, idx) => (
            <div 
              key={idx} 
              className={`border border-white/5 rounded-xl transition-all ${openIndex === idx ? 'bg-navy-light border-accent-gold/30' : 'bg-[#161b2c] hover:border-white/20'}`}
            >
              <button 
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full text-left px-8 py-6 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-6">
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center font-serif font-bold text-sm transition-colors ${openIndex === idx ? 'bg-accent-gold text-navy' : 'bg-white/5 text-accent-gold'}`}>
                    {idx + 1}
                  </span>
                  <h3 className="font-medium text-lg pr-4">{faq.question}</h3>
                </div>
                <span className={`material-symbols-outlined transition-transform duration-300 ${openIndex === idx ? 'rotate-180 text-accent-gold' : 'text-slate-500'}`}>expand_more</span>
              </button>
              {openIndex === idx && (
                <div className="px-8 pb-8 pl-[5.5rem] pr-12 animate-fade-in">
                  <div className="h-[1px] bg-white/5 mb-6"></div>
                  <p className="text-slate-300 leading-relaxed font-light">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
      
      <section className="py-24 bg-white/5">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-3xl font-serif font-bold mb-8">¿Su pregunta requiere una respuesta a medida?</h2>
          <div className="flex justify-center gap-4">
            <button className="bg-primary px-8 py-4 rounded-lg font-bold uppercase text-xs tracking-widest">Solicitar Consulta Privada</button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;
