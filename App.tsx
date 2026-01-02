
import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import PracticeAreas from './pages/PracticeAreas';
import Team from './pages/Team';
import Blog from './pages/Blog';
import FAQ from './pages/FAQ';
import Contact from './pages/Contact';
import ChatBot from './components/ChatBot';

const Navbar = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Inicio', path: '/' },
    { name: 'Áreas de Práctica', path: '/areas' },
    { name: 'Equipo', path: '/equipo' },
    { name: 'Blog', path: '/blog' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Contacto', path: '/contacto' },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 backdrop-blur-md dark:bg-navy/95 dark:border-slate-800">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex items-center justify-center rounded bg-primary/10 p-1.5 text-primary">
            <span className="material-symbols-outlined text-3xl">balance</span>
          </div>
          <div className="flex flex-col">
            <h2 className="font-serif text-xl font-bold tracking-tight text-navy dark:text-white">VANDERBILT</h2>
            <span className="text-[10px] uppercase tracking-[0.2em] text-accent-gold font-bold">Estudio Jurídico</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-medium transition-colors ${
                location.pathname === link.path 
                ? 'text-primary dark:text-accent-gold border-b-2 border-primary dark:border-accent-gold' 
                : 'text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-white'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link to="/contacto" className="flex items-center justify-center rounded-lg bg-primary px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-primary/20 transition-all hover:bg-primary-dark">
            Agendar Cita
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden text-navy dark:text-white"
        >
          <span className="material-symbols-outlined">{isMobileMenuOpen ? 'close' : 'menu'}</span>
        </button>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-white dark:bg-navy border-b border-slate-200 dark:border-slate-800 p-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-lg font-medium text-slate-800 dark:text-white"
            >
              {link.name}
            </Link>
          ))}
          <Link to="/contacto" onClick={() => setIsMobileMenuOpen(false)} className="bg-primary text-white text-center py-3 rounded-lg font-bold">
            Agendar Cita
          </Link>
        </div>
      )}
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-navy-dark text-white pt-24 pb-12 border-t border-accent-gold/20">
    <div className="mx-auto max-w-7xl px-6 lg:px-8">
      <div className="grid gap-12 md:grid-cols-4 border-b border-white/5 pb-16">
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center gap-3 mb-6">
            <span className="material-symbols-outlined text-accent-gold text-3xl">balance</span>
            <h3 className="text-xl font-serif font-bold tracking-tight">Vanderbilt</h3>
          </div>
          <p className="text-sm text-slate-400 leading-relaxed mb-6 font-light">
            Liderazgo legal con más de 25 años de experiencia defendiendo los intereses de nuestros clientes con integridad y excelencia.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 hover:bg-accent-gold transition-colors">
              <span className="material-symbols-outlined text-sm">share</span>
            </a>
          </div>
        </div>
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-accent-gold mb-8">Enlaces</h4>
          <ul className="flex flex-col gap-4 text-sm text-slate-400">
            <li><Link to="/" className="hover:text-white">Inicio</Link></li>
            <li><Link to="/areas" className="hover:text-white">Áreas</Link></li>
            <li><Link to="/equipo" className="hover:text-white">Equipo</Link></li>
            <li><Link to="/blog" className="hover:text-white">Blog</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-accent-gold mb-8">Especialidades</h4>
          <ul className="flex flex-col gap-4 text-sm text-slate-400">
            <li>Corporativo</li>
            <li>Civil</li>
            <li>Propiedad Intelectual</li>
            <li>Litigios</li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-accent-gold mb-8">Contacto</h4>
          <ul className="flex flex-col gap-6 text-sm text-slate-400">
            <li className="flex items-start gap-3">
              <span className="material-symbols-outlined text-accent-gold text-xl">location_on</span>
              <span>Paseo de la Reforma 505,<br/>Piso 34, CDMX, México.</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="material-symbols-outlined text-accent-gold text-xl">call</span>
              <span>+52 (55) 1234-5678</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-slate-500 font-medium uppercase tracking-widest">
        <p>© 2024 Vanderbilt & Asociados. Todos los derechos reservados.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white">Privacidad</a>
          <a href="#" className="hover:text-white">Términos</a>
        </div>
      </div>
    </div>
  </footer>
);

const App: React.FC = () => {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/areas" element={<PracticeAreas />} />
            <Route path="/equipo" element={<Team />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/contacto" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
        <ChatBot />
      </div>
    </Router>
  );
};

export default App;
