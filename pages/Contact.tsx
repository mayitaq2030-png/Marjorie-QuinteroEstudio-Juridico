
import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    area: 'Derecho Corporativo',
    date: '',
    time: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    // Simulamos una petición al servidor
    setTimeout(() => {
      setFormStatus('success');
    }, 2000);
  };

  if (formStatus === 'success') {
    return (
      <div className="bg-navy min-h-screen flex items-center justify-center px-6">
        <div className="max-w-md w-full bg-navy-light p-12 rounded-sm border border-accent-gold text-center animate-fade-in-up luxury-shadow">
          <div className="w-20 h-20 bg-accent-gold/20 rounded-full flex items-center justify-center mx-auto mb-8">
            <span className="material-symbols-outlined text-4xl text-accent-gold animate-bounce">check_circle</span>
          </div>
          <h2 className="text-3xl font-serif font-bold text-white mb-4">Cita Agendada</h2>
          <p className="text-slate-400 font-light mb-8">
            Su solicitud ha sido procesada con éxito. Un socio de nuestra firma se pondrá en contacto con usted en las próximas 2 horas hábiles.
          </p>
          <button 
            onClick={() => setFormStatus('idle')}
            className="text-accent-gold text-xs font-bold uppercase tracking-widest border-b border-accent-gold pb-1 hover:text-white hover:border-white transition-all"
          >
            Volver al Formulario
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-navy min-h-screen">
      <section className="relative py-24 px-6 lg:px-8 border-b border-white/5 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000" className="w-full h-full object-cover grayscale" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl text-center">
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 animate-fade-in">Agenda de Élite <br/><span className="italic font-light text-slate-400">Su tiempo, nuestra prioridad</span></h1>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto font-light">
            Seleccione el horario que mejor se adapte a su agenda para una sesión de consultoría estratégica privada.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Appointment Form */}
            <div className="flex-1 bg-navy-light rounded-sm border border-white/10 p-10 luxury-shadow">
              <div className="mb-10 border-l-4 border-primary pl-4">
                <h2 className="text-2xl font-bold text-white">Reserva de Consultoría</h2>
                <p className="text-sm text-slate-400">Garantizamos discreción absoluta desde el primer contacto.</p>
              </div>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Nombre Completo</label>
                    <input 
                      required
                      type="text" 
                      className="w-full bg-navy border-white/10 rounded-sm text-white focus:border-accent-gold focus:ring-1 focus:ring-accent-gold placeholder-white/20" 
                      placeholder="Roberto García"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Correo Electrónico Corporativo</label>
                    <input 
                      required
                      type="email" 
                      className="w-full bg-navy border-white/10 rounded-sm text-white focus:border-accent-gold focus:ring-1 focus:ring-accent-gold placeholder-white/20" 
                      placeholder="director@empresa.com"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Fecha Preferida</label>
                    <input 
                      required
                      type="date" 
                      className="w-full bg-navy border-white/10 rounded-sm text-white focus:border-accent-gold focus:ring-1 focus:ring-accent-gold"
                      value={formData.date}
                      onChange={(e) => setFormData({...formData, date: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Horario</label>
                    <select 
                      required
                      className="w-full bg-navy border-white/10 rounded-sm text-white focus:border-accent-gold focus:ring-1 focus:ring-accent-gold"
                      value={formData.time}
                      onChange={(e) => setFormData({...formData, time: e.target.value})}
                    >
                      <option value="">Seleccione Hora</option>
                      <option>09:00 AM</option>
                      <option>11:30 AM</option>
                      <option>02:30 PM</option>
                      <option>04:00 PM</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Área de Interés</label>
                  <select 
                    className="w-full bg-navy border-white/10 rounded-sm text-white focus:border-accent-gold focus:ring-1 focus:ring-accent-gold"
                    value={formData.area}
                    onChange={(e) => setFormData({...formData, area: e.target.value})}
                  >
                    <option>Derecho Corporativo</option>
                    <option>Derecho Civil</option>
                    <option>Propiedad Intelectual</option>
                    <option>Litigio Internacional</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Notas de Confidencialidad</label>
                  <textarea 
                    rows={4} 
                    className="w-full bg-navy border-white/10 rounded-sm text-white focus:border-accent-gold focus:ring-1 focus:ring-accent-gold placeholder-white/20" 
                    placeholder="Detalles breves del asunto..."
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                  ></textarea>
                </div>
                <button 
                  disabled={formStatus === 'submitting'}
                  className="w-full bg-accent-gold text-navy py-4 rounded-sm font-bold uppercase text-xs tracking-widest hover:bg-white transition-all disabled:opacity-50"
                >
                  {formStatus === 'submitting' ? 'Procesando Reserva...' : 'Confirmar Solicitud de Cita'}
                </button>
              </form>
            </div>

            {/* Support Info */}
            <div className="w-full lg:w-[400px] space-y-6">
              {[
                { title: 'Sede Global', icon: 'location_on', body: 'Torre Vanderbilt, Paseo de la Reforma 505,\nPiso 34, CDMX.' },
                { title: 'Línea de Asistencia', icon: 'call', body: '+52 (55) 1234-5678\nAtención 24/7' },
                { title: 'Correo Seguro', icon: 'mail', body: 'reservas@vanderbilt.law' }
              ].map((item, i) => (
                <div key={i} className="bg-navy-light p-8 rounded-sm border border-white/10 group hover:border-accent-gold transition-colors">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-accent-gold group-hover:bg-accent-gold group-hover:text-navy transition-all">
                      <span className="material-symbols-outlined text-xl">{item.icon}</span>
                    </div>
                    <h3 className="font-bold text-white">{item.title}</h3>
                  </div>
                  <p className="text-sm text-slate-400 whitespace-pre-line ml-14 font-light leading-relaxed">{item.body}</p>
                </div>
              ))}
              
              {/* Premium Map Visual */}
              <div className="h-64 rounded-sm relative overflow-hidden group luxury-shadow border border-white/10">
                 <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover grayscale brightness-50 contrast-125 group-hover:scale-105 transition-transform duration-1000" alt="Localización" />
                 <div className="absolute inset-0 bg-navy/40 flex flex-col items-center justify-center p-6 text-center">
                    <span className="material-symbols-outlined text-accent-gold text-4xl mb-2">explore</span>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-white">Ubicación Privada</p>
                    <button className="mt-4 px-6 py-2 border border-white/30 text-[10px] font-bold uppercase tracking-widest text-white hover:bg-white hover:text-navy transition-all">Ver en Google Maps</button>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
