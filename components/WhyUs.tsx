import React from 'react';
import { motion } from 'framer-motion';
import { XCircle, CheckCircle2, ChevronRight } from 'lucide-react';
import { COMPARISON } from '../constants';

const WhyUs: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600 dark:text-cyan-400">
          Analyse Comparative
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white mt-3 mb-6 tracking-tight font-display">
          Pourquoi sauter le pas de la digitalisation ?
        </h2>
        <p className="text-slate-600 dark:text-slate-450 text-base sm:text-lg">
          Découvrez la différence opérationnelle concrète entre la gestion administrative manuelle traditionnelle et l'implémentation de nos architectures logicielles sur mesure.
        </p>
      </div>

      {/* Comparison Grid */}
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-stretch max-w-5xl mx-auto">
        
        {/* Without Solutions Card */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="p-8 sm:p-10 rounded-3xl border border-rose-500/20 bg-rose-500/5 dark:bg-rose-950/5 relative flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between mb-8 border-b border-rose-500/10 pb-4">
              <span className="text-sm font-bold uppercase tracking-wider text-rose-500">
                Sans solution informatique
              </span>
              <XCircle className="w-6 h-6 text-rose-500 shrink-0" />
            </div>

            <ul className="space-y-6">
              {COMPARISON.without.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3.5 text-sm font-medium text-slate-600 dark:text-slate-350 leading-relaxed">
                  <XCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="mt-8 pt-6 border-t border-rose-500/10 text-xs text-rose-500/80 font-bold">
            Conséquence : Ralentissement, pertes financières, manque de visibilité stratégique.
          </div>
        </motion.div>

        {/* With Solutions Card */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="p-8 sm:p-10 rounded-3xl border border-emerald-500/20 bg-emerald-500/5 dark:bg-emerald-950/5 relative flex flex-col justify-between shadow-xl shadow-emerald-500/5"
        >
          {/* Subtle glow accent */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-emerald-500/10 rounded-full blur-[80px] pointer-events-none" />

          <div className="relative z-10">
            <div className="flex items-center justify-between mb-8 border-b border-emerald-500/10 pb-4">
              <span className="text-sm font-bold uppercase tracking-wider text-emerald-500">
                Avec nos solutions
              </span>
              <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0" />
            </div>

            <ul className="space-y-6">
              {COMPARISON.with.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3.5 text-sm font-medium text-slate-700 dark:text-slate-200 leading-relaxed">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="relative z-10 mt-8 pt-6 border-t border-emerald-500/10 text-xs text-emerald-500/85 font-bold flex items-center justify-between">
            <span>Bénéfice : Croissance accélérée, sécurité et pilotage serein.</span>
            <a href="#solutions" className="flex items-center gap-1 hover:text-emerald-400 transition-colors">
              Solutions <ChevronRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default WhyUs;
