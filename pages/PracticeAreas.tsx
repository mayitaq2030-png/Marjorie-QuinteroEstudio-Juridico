
import React from 'react';
import { Link } from 'react-router-dom';
import { PRACTICE_AREAS } from '../constants';

const PracticeAreas: React.FC = () => {
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=1000&auto=format&fit=crop';
    e.currentTarget.className = 'w-full h-full object-cover opacity-50 grayscale';
  };

  return (
    <div className="bg-[#f8f9fc] dark:bg-navy">
      <section className="py-24 bg-white dark:bg-navy-light border-b border-slate-100 dark:border-slate-800">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <span className="text-accent-gold text-xs font-bold uppercase tracking-widest mb-4 block">Especialidades</span>
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-navy dark:text-white mb-6">Nuestras Áreas de Expertise</h1>
          <p className="text-xl text-slate-500 max-w-3xl mx-auto font-light leading-relaxed">
            Combinamos rigor académico con una visión comercial pragmática para convertir obstáculos regulatorios en ventajas competitivas.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PRACTICE_AREAS.map((area) => (
              <div key={area.id} className="group flex flex-col bg-white dark:bg-navy-light rounded-sm overflow-hidden border border-slate-100 dark:border-slate-800 luxury-shadow luxury-hover">
                <div className="h-48 overflow-hidden relative bg-navy/10">
                  <img 
                    src={area.image} 
                    alt={area.title} 
                    onError={handleImageError}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  />
                  <div className="absolute inset-0 bg-navy/20 group-hover:bg-transparent transition-colors"></div>
                  <div className="absolute top-4 left-4 p-3 bg-white/90 backdrop-blur text-primary rounded-sm group-hover:bg-primary group-hover:text-white transition-all">
                    <span className="material-symbols-outlined text-2xl">{area.icon}</span>
                  </div>
                </div>
                <div className="p-10 flex-grow flex flex-col">
                  <h3 className="text-2xl font-serif font-bold mb-4">{area.title}</h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed font-light mb-8">
                    {area.description}
                  </p>
                  <Link to="/contacto" className="mt-auto flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary group-hover:text-accent-gold transition-colors">
                    Solicitar Información <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-primary text-white text-center">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-8">¿Su caso requiere una estrategia especializada?</h2>
          <p className="text-blue-100 text-lg mb-10 font-light">Agende una consulta privada para discutir sus necesidades legales con la máxima confidencialidad.</p>
          <div className="flex justify-center gap-4">
            <Link to="/contacto" className="bg-white text-primary px-10 py-4 rounded-sm font-bold uppercase text-xs tracking-widest hover:bg-accent-gold hover:text-navy transition-all shadow-xl">
              Agendar Cita Ahora
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PracticeAreas;
