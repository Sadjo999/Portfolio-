import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, ArrowUpRight, GraduationCap, Handshake, CheckCircle, Briefcase } from 'lucide-react';
import { PERSONAL_INFO } from '../constants';

// Suppression des qualités textuelles pour une approche visuelle "Avant/Après"

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-slate-50">
      {/* Orbes couleur */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-blue-100 rounded-full blur-[140px] opacity-60 pointer-events-none animate-pulse" />
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-indigo-100 rounded-full blur-[140px] opacity-60 pointer-events-none animate-pulse" style={{ animationDelay: '1.5s' }} />

      {/* Dot-grid pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{ backgroundImage: 'radial-gradient(circle, #2563eb 1px, transparent 1px)', backgroundSize: '30px 30px' }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 text-blue-700 px-4 py-2 rounded-full text-sm font-bold mb-8 shadow-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
              </span>
              {PERSONAL_INFO.name} • Votre Partenaire Digital Local
            </motion.div>

            <h1 className="text-5xl sm:text-7xl font-extrabold text-slate-900 leading-[1.1] mb-8 tracking-tight font-display">
              Gérez votre activité <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">plus simplement.</span>
            </h1>

            <p className="text-xl text-slate-600 mb-12 leading-relaxed max-w-xl">
              Je crée des sites Web et des applications Mobiles pour aider les commerçants et entrepreneurs de Conakry à gagner du temps et à toucher plus de clients.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={PERSONAL_INFO.whatsapp}
                className="group flex items-center justify-center gap-3 bg-slate-900 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-600 transition-all shadow-xl shadow-blue-900/10 active:scale-95"
              >
                Discuter de votre Projet
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#expertise"
                className="group flex items-center justify-center gap-3 bg-white border border-slate-200 text-slate-700 px-8 py-4 rounded-xl font-bold text-lg hover:border-blue-600 hover:text-blue-600 transition-all active:scale-95 hover:shadow-lg"
              >
                Mes Services
                <ArrowUpRight className="w-5 h-5 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
              </a>
            </div>
          </motion.div>

          {/* Qualités — sans chiffres */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="relative hidden lg:block"
          >
            <div className="relative w-full rounded-[3rem] overflow-hidden rotate-3 shadow-2xl shadow-blue-900/20 bg-slate-900 p-1 hover:rotate-0 transition-transform duration-500">
              <div className="bg-slate-900 w-full rounded-[2.9rem] flex flex-col overflow-hidden relative p-6 gap-6">
                <div className="absolute inset-0 opacity-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-cover" />
                <div className="absolute top-0 right-0 w-60 h-60 bg-blue-600/20 blur-[80px] rounded-full pointer-events-none" />

                <div className="relative z-10 space-y-6">
                  {/* Avant (Hier) */}
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 }}
                    className="relative group cursor-default"
                  >
                    <div className="absolute inset-0 bg-red-600/10 group-hover:bg-red-600/20 transition-colors rounded-2xl z-10" />
                    <img
                      src="https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&q=80&w=800"
                      alt="Vieux cahiers de comptes"
                      className="w-full h-32 object-cover rounded-2xl grayscale group-hover:grayscale-0 transition-all duration-500"
                    />
                    <div className="absolute bottom-3 left-4 z-20">
                      <span className="bg-red-600/90 text-white text-[10px] font-black uppercase px-2 py-1 rounded-md mb-2 inline-block">MÉTHODES D'HIER</span>
                      <p className="text-white font-bold text-sm shadow-black drop-shadow-md">Le fardeau du papier & erreurs</p>
                    </div>
                  </motion.div>

                  {/* Icone de flèche de transformation */}
                  <div className="flex justify-center -my-2 relative z-20">
                    <div className="bg-blue-600 p-2 rounded-full shadow-lg shadow-blue-600/50">
                      <ChevronRight className="w-5 h-5 text-white rotate-90" />
                    </div>
                  </div>

                  {/* Après (Demain) */}
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.9 }}
                    className="relative group cursor-default"
                  >
                    <div className="absolute inset-0 bg-emerald-600/10 group-hover:bg-emerald-600/20 transition-colors rounded-2xl z-10" />
                    <img
                      src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=800"
                      alt="Gestion moderne sur tablette"
                      className="w-full h-48 object-cover rounded-2xl group-hover:scale-105 transition-all duration-700"
                    />
                    <div className="absolute bottom-4 left-4 z-20">
                      <span className="bg-emerald-600 text-white text-[10px] font-black uppercase px-2 py-1 rounded-md mb-2 inline-block shadow-lg">VOTRE FUTUR</span>
                      <p className="text-white font-black text-lg shadow-black drop-shadow-md">La clarté du digital & profits</p>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>


          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
