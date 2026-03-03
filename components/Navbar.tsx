
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { PERSONAL_INFO } from '../constants';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: "#expertise", label: "Expertise" },
    { href: "#services", label: "Services" },
    { href: "#projets", label: "Résultats" },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30 text-white font-bold text-xl">
            D
          </div>
          <div className="flex flex-col">
            <span className={`font-bold tracking-tight text-lg leading-tight ${scrolled ? 'text-slate-900' : 'text-slate-900'}`}>
              Mamoudou Sadjo Diallo
            </span>
            <span className="text-[10px] text-blue-600 font-bold uppercase tracking-[0.2em]">
              Développeur Web & Applications
            </span>
          </div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex gap-10 items-center">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-semibold text-slate-600 hover:text-blue-600 tracking-wide uppercase transition-colors relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all group-hover:w-full"></span>
            </a>
          ))}
          <a
            href={PERSONAL_INFO.whatsapp}
            className="px-6 py-2.5 bg-slate-900 text-white rounded-full font-semibold text-sm hover:bg-blue-600 transition-all shadow-lg hover:shadow-blue-500/30 active:scale-95"
          >
            Me Contacter
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden text-slate-800"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-b border-slate-100 overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-lg font-semibold text-slate-800"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={PERSONAL_INFO.whatsapp}
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-3 bg-blue-600 text-white rounded-xl font-bold"
              >
                Me Contacter
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
