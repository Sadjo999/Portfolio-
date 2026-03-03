
import React from 'react';
import { Mail, Phone, MapPin, MessageSquare, Github } from 'lucide-react';
import { PERSONAL_INFO } from '../constants';

const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-400">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center text-white font-black text-lg shadow-lg shadow-blue-700/30">
                V
              </div>
              <span className="font-black text-white tracking-tight text-lg">Vision Digitale Guinée</span>
            </div>
            <p className="text-sm leading-relaxed text-slate-500 max-w-xs">
              Création de sites et solutions sur internet pour aider les entreprises guinéennes à grandir.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-white uppercase tracking-widest text-xs mb-5">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-sm hover:text-white transition-colors">
                <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                <a href={`mailto:${PERSONAL_INFO.email}`}>{PERSONAL_INFO.email}</a>
              </li>
              <li className="flex items-center gap-3 text-sm hover:text-white transition-colors">
                <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                <a href={`tel:${PERSONAL_INFO.phone}`}>{PERSONAL_INFO.phone}</a>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0" />
                <span>{PERSONAL_INFO.address}</span>
              </li>
            </ul>
          </div>

          {/* Socials */}
          <div>
            <h4 className="font-bold text-white uppercase tracking-widest text-xs mb-5">Réseaux</h4>
            <div className="flex flex-col gap-3">
              <a
                href={PERSONAL_INFO.whatsapp}
                className="flex items-center gap-3 text-sm hover:text-white transition-colors group"
              >
                <div className="w-8 h-8 bg-emerald-600/20 rounded-lg flex items-center justify-center group-hover:bg-emerald-600/40 transition-colors">
                  <MessageSquare className="w-4 h-4 text-emerald-400" />
                </div>
                WhatsApp
              </a>
              <a
                href="#"
                className="flex items-center gap-3 text-sm hover:text-white transition-colors group"
              >
                <div className="w-8 h-8 bg-blue-600/20 rounded-lg flex items-center justify-center group-hover:bg-blue-600/40 transition-colors">
                  <svg className="w-4 h-4 text-blue-400" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
                </div>
                LinkedIn
              </a>
              <a
                href="#"
                className="flex items-center gap-3 text-sm hover:text-white transition-colors group"
              >
                <div className="w-8 h-8 bg-slate-600/40 rounded-lg flex items-center justify-center group-hover:bg-slate-500/40 transition-colors">
                  <Github className="w-4 h-4 text-slate-400" />
                </div>
                GitHub
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-600">
          <span>© {year} Mamoudou Sadjo Diallo — Tous droits réservés.</span>
          <span className="flex items-center gap-1">Conçu & développé avec <span className="text-red-500">❤</span> à Conakry, Guinée</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
