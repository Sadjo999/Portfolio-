import React from 'react';
import { Mail, Phone, MapPin, MessageSquare, Github, Linkedin, Facebook } from 'lucide-react';
import { COMPANY_INFO } from '../constants';

const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-10 mb-16 text-left">
          
          {/* Brand Column */}
          <div className="sm:col-span-2 md:col-span-2">
            <a href="#accueil" className="flex items-center gap-3 mb-5 group">
              <div className="w-9 h-9 bg-gradient-to-br from-blue-600 via-indigo-600 to-cyan-500 rounded-xl flex items-center justify-center text-white font-extrabold text-base tracking-wider group-hover:scale-105 transition-transform duration-300">
                SD
              </div>
              <span className="font-extrabold text-white tracking-tight text-lg">
                SADIMA
              </span>
            </a>
            <p className="text-xs leading-relaxed text-slate-500 max-w-sm mb-6">
              Nous concevons des solutions informatiques sur mesure destinées aux entreprises, PME, ONG et institutions en Guinée pour propulser leur transformation numérique.
            </p>
            <div className="flex gap-3">
              {/* Social icons */}
              <a href={COMPANY_INFO.whatsapp} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 hover:border-blue-500/50 hover:bg-slate-850 flex items-center justify-center text-slate-450 hover:text-emerald-400 transition-all duration-300" aria-label="WhatsApp">
                <MessageSquare className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 hover:border-blue-500/50 hover:bg-slate-850 flex items-center justify-center text-slate-450 hover:text-blue-400 transition-all duration-300" aria-label="LinkedIn">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 hover:border-blue-500/50 hover:bg-slate-850 flex items-center justify-center text-slate-450 hover:text-slate-200 transition-all duration-300" aria-label="GitHub">
                <Github className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 hover:border-blue-500/50 hover:bg-slate-850 flex items-center justify-center text-slate-450 hover:text-blue-500 transition-all duration-300" aria-label="Facebook">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Solutions Column */}
          <div>
            <h4 className="font-bold text-white uppercase tracking-widest text-[10px] mb-5">Solutions</h4>
            <ul className="space-y-3 text-xs font-semibold">
              <li><a href="#solutions" className="hover:text-white transition-colors duration-200">Logiciels de Gestion</a></li>
              <li><a href="#solutions" className="hover:text-white transition-colors duration-200">Sites Internet Pro</a></li>
              <li><a href="#solutions" className="hover:text-white transition-colors duration-200">Applications Mobiles</a></li>
              <li><a href="#solutions" className="hover:text-white transition-colors duration-200">Digitalisation de Caisse</a></li>
              <li><a href="#solutions" className="hover:text-white transition-colors duration-200">Gestion des Stocks</a></li>
            </ul>
          </div>

          {/* Secteurs Column */}
          <div>
            <h4 className="font-bold text-white uppercase tracking-widest text-[10px] mb-5">Secteurs</h4>
            <ul className="space-y-3 text-xs font-semibold">
              <li><a href="#secteurs" className="hover:text-white transition-colors duration-200">Hôtels & Logement</a></li>
              <li><a href="#secteurs" className="hover:text-white transition-colors duration-200">Cliniques & Santé</a></li>
              <li><a href="#secteurs" className="hover:text-white transition-colors duration-200">Écoles & Éducation</a></li>
              <li><a href="#secteurs" className="hover:text-white transition-colors duration-200">PME & Commerces</a></li>
              <li><a href="#secteurs" className="hover:text-white transition-colors duration-200">ONG & Cabinets</a></li>
            </ul>
          </div>

          {/* Entreprise & Legal Column */}
          <div>
            <h4 className="font-bold text-white uppercase tracking-widest text-[10px] mb-5">Entreprise</h4>
            <ul className="space-y-3 text-xs font-semibold">
              <li><a href="#approche" className="hover:text-white transition-colors duration-200">Notre Approche</a></li>
              <li><a href="#realisations" className="hover:text-white transition-colors duration-200">Études de Cas</a></li>
              <li><a href="#estimation" className="hover:text-white transition-colors duration-200">Estimer mon projet</a></li>
              <li><a href="#blog" className="hover:text-white transition-colors duration-200">Blog / Conseils</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors duration-200">F.A.Q</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors duration-200">Demander un Devis</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-900 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-slate-650 font-semibold">
          <div className="flex flex-wrap gap-4 justify-center sm:justify-start">
            <span>© 2026 {COMPANY_INFO.name}. Tous droits réservés.</span>
            <span className="hidden sm:inline text-slate-800">|</span>
            <a href="#" className="hover:text-white transition-colors">Mentions Légales</a>
            <span className="text-slate-800">|</span>
            <a href="#" className="hover:text-white transition-colors">Politique de Confidentialité</a>
          </div>
          <span className="flex items-center gap-1">
            Conçu & développé localement pour la Guinée 🇬🇳
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
