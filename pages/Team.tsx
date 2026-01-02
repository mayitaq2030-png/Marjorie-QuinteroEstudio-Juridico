
import React from 'react';
import { TEAM } from '../constants';

const Team: React.FC = () => {
  return (
    <div className="bg-white dark:bg-navy">
      <section className="py-24 px-6 lg:px-8 border-b border-slate-100 dark:border-slate-800">
        <div className="mx-auto max-w-7xl flex flex-col lg:flex-row justify-between items-end gap-12">
          <div className="max-w-3xl">
            <span className="text-accent-gold text-xs font-bold uppercase tracking-widest mb-4 block">Nuestros Pilares</span>
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-navy dark:text-white leading-tight">Experiencia y Visión al Servicio de Tu Éxito</h1>
          </div>
          <p className="max-w-md text-slate-500 dark:text-slate-400 border-l-2 border-accent-gold pl-6 font-light leading-relaxed italic">
            "Combinamos rigor académico con una visión estratégica para ofrecer soluciones jurídicas de excelencia."
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="text-3xl font-serif font-bold mb-16 border-b border-slate-100 dark:border-slate-800 pb-8 uppercase text-xs tracking-[0.3em] text-slate-400">Socios Fundadores</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            {TEAM.map((member) => (
              <div key={member.id} className="group">
                <div className="relative aspect-[4/5] overflow-hidden rounded-sm mb-8 bg-slate-100 grayscale transition-all duration-500 group-hover:grayscale-0">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-8 flex flex-col justify-end">
                    <button className="bg-accent-gold text-navy w-fit px-6 py-2 rounded-full text-xs font-bold uppercase">Ver Perfil</button>
                  </div>
                </div>
                <div className="space-y-4 pr-12">
                  <h3 className="text-3xl font-serif font-bold text-navy dark:text-white">{member.name}</h3>
                  <p className="text-accent-gold text-xs font-bold uppercase tracking-widest">{member.role} — {member.specialty}</p>
                  <p className="text-slate-500 dark:text-slate-400 leading-relaxed font-light">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Team;
