
import React from 'react';
import { Link } from 'react-router-dom';
import { PRACTICE_AREAS } from '../constants';

const Home: React.FC = () => {
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1000&auto=format&fit=crop';
    e.currentTarget.className = 'w-full h-full object-cover opacity-30 grayscale';
  };

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[700px] flex items-center overflow-hidden bg-navy">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000&auto=format&fit=crop" 
            alt="Vanderbilt Offices" 
            onError={handleImageError}
            className="w-full h-full object-cover opacity-30 grayscale brightness-75"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/40 to-transparent"></div>
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 w-full">
          <div className="max-w-3xl animate-fade-in">
            <span className="mb-6 inline-block rounded-full border border-accent-gold/40 bg-accent-gold/10 px-6 py-2 text-xs font-bold uppercase tracking-[0.3em] text-accent-gold backdrop-blur-sm">
              Prestigio Internacional • CDMX
            </span>
            <h1 className="mb-8 font-serif text-6xl md:text-8xl font-bold text-white leading-[1.05]">
              Arquitectura <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-gold via-white to-accent-gold">Legal Superior.</span>
            </h1>
            <p className="mb-10 text-lg md:text-xl text-slate-300 font-light max-w-2xl leading-relaxed border-l-2 border-accent-gold pl-8">
              Defendemos el legado de las corporaciones más influyentes. Estrategias disruptivas diseñadas con precisión quirúrgica y una ética inquebrantable.
            </p>
            <div className="flex flex-wrap gap-6">
              <Link to="/contacto" className="bg-accent-gold text-navy px-10 py-5 rounded-sm font-bold uppercase text-xs tracking-widest hover:bg-white hover:scale-105 transition-all shadow-2xl shadow-accent-gold/20">
                Agendar Cita Privada
              </Link>
              <Link to="/areas" className="group border border-white/20 text-white px-10 py-5 rounded-sm font-bold uppercase text-xs tracking-widest hover:bg-white/10 transition-all flex items-center gap-2">
                Nuestras Áreas <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="bg-white py-16 dark:bg-navy-dark border-b border-slate-100 dark:border-white/5">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
            <span className="flex items-center gap-2 font-serif text-xl font-bold"><span className="material-symbols-outlined text-accent-gold">verified</span> Legal 500</span>
            <span className="flex items-center gap-2 font-serif text-xl font-bold"><span className="material-symbols-outlined text-accent-gold">gavel</span> Bar Council</span>
            <span className="flex items-center gap-2 font-serif text-xl font-bold"><span className="material-symbols-outlined text-accent-gold">balance</span> Chambers & Partners</span>
            <span className="flex items-center gap-2 font-serif text-xl font-bold"><span className="material-symbols-outlined text-accent-gold">workspace_premium</span> Global Law Awards</span>
          </div>
        </div>
      </section>

      {/* Areas Section */}
      <section className="py-32 bg-white dark:bg-navy-dark">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-2xl">
              <span className="text-accent-gold text-xs font-bold uppercase tracking-widest mb-4 block">Especialidades de Firma</span>
              <h2 className="text-4xl md:text-6xl font-serif font-bold">Dominios de Expertise</h2>
            </div>
            <Link to="/areas" className="text-primary font-bold uppercase text-xs tracking-widest border-b-2 border-primary pb-1 hover:text-accent-gold hover:border-accent-gold transition-all">Explorar todas las Áreas</Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {PRACTICE_AREAS.slice(0, 3).map((area) => (
              <div key={area.id} className="group flex flex-col h-full bg-[#f8f9fc] dark:bg-navy-light rounded-sm overflow-hidden border border-slate-100 dark:border-white/5 transition-all hover:luxury-shadow">
                <div className="h-64 overflow-hidden relative bg-navy/5">
                   <img 
                    src={area.image} 
                    alt={area.title} 
                    onError={handleImageError}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                   />
                   <div className="absolute inset-0 bg-navy/20 group-hover:bg-transparent transition-colors"></div>
                </div>
                <div className="p-10 flex-grow flex flex-col">
                  <span className="material-symbols-outlined text-3xl text-primary mb-6">{area.icon}</span>
                  <h3 className="text-2xl font-serif font-bold mb-4">{area.title}</h3>
                  <p className="text-slate-500 dark:text-slate-400 font-light leading-relaxed mb-8">{area.description}</p>
                  <Link to="/contacto" className="mt-auto text-xs font-bold uppercase tracking-widest text-primary group-hover:text-accent-gold flex items-center gap-2 transition-colors">
                    Consultar caso <span className="material-symbols-outlined text-sm">open_in_new</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="bg-navy py-40 text-white relative overflow-hidden">
        <div className="absolute right-0 top-0 w-1/2 h-full opacity-10 blur-3xl bg-accent-gold rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            <div className="relative">
              <div className="absolute -left-6 -top-6 w-full h-full border border-accent-gold/40 transition-transform"></div>
              <img 
                src="https://images.unsplash.com/photo-1521791136064-7986c2923216?q=80&w=1200&auto=format&fit=crop" 
                alt="Strategy Vision" 
                onError={handleImageError}
                className="relative z-10 w-full aspect-[4/5] object-cover grayscale brightness-50"
              />
              <div className="absolute bottom-10 -right-10 z-20 bg-accent-gold p-10 text-navy hidden md:block shadow-2xl">
                 <p className="text-4xl font-serif font-bold">25+</p>
                 <p className="text-[10px] font-bold uppercase tracking-widest">Años de Liderazgo</p>
              </div>
            </div>
            <div className="space-y-12">
              <h2 className="text-5xl md:text-7xl font-serif font-bold leading-tight">La Diferencia <br/><span className="italic font-light text-slate-400">Vanderbilt.</span></h2>
              <div className="space-y-10">
                {[
                  { title: 'Excelencia Ejecutiva', desc: 'No somos solo abogados, somos socios estratégicos en su modelo de negocio.', icon: 'military_tech' },
                  { title: 'Global Reach, Local Depth', desc: 'Sólida red internacional combinada con un profundo entendimiento del mercado local.', icon: 'language' }
                ].map((item, i) => (
                  <div key={i} className="flex gap-8 group">
                    <div className="shrink-0 w-16 h-16 rounded bg-white/5 border border-white/10 flex items-center justify-center text-accent-gold group-hover:bg-accent-gold group-hover:text-navy transition-all duration-500">
                      <span className="material-symbols-outlined text-3xl">{item.icon}</span>
                    </div>
                    <div>
                      <h3 className="text-2xl font-serif font-bold mb-3 group-hover:text-accent-gold transition-colors">{item.title}</h3>
                      <p className="text-slate-400 font-light text-base leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Link to="/contacto" className="inline-block mt-8 text-accent-gold text-sm font-bold uppercase tracking-widest border-b-2 border-accent-gold pb-1 hover:text-white hover:border-white transition-all">
                Solicitar Diagnóstico Estratégico →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
