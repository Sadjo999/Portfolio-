import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';
import { SOLUTIONS } from '../constants';
import { Solution } from '../types';

const LucideIcon: React.FC<{ name: string; className?: string }> = ({ name, className }) => {
  const IconComponent = (Icons as any)[name];
  if (!IconComponent) return <Icons.HelpCircle className={className} />;
  return <IconComponent className={className} />;
};

// Interactive SVG component to display in the modal based on solution type
const SolutionVisualizer: React.FC<{ category: string; title: string }> = ({ category, title }) => {
  if (category === 'gestion') {
    return (
      <svg viewBox="0 0 320 200" fill="none" className="w-full h-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
        <rect width="320" height="24" className="fill-slate-50 dark:fill-slate-900 border-b border-slate-200 dark:border-slate-800" />
        <circle cx="12" cy="12" r="3" fill="#FF5F56" />
        <circle cx="20" cy="12" r="3" fill="#FFBD2E" />
        <circle cx="28" cy="12" r="3" fill="#27C93F" />
        
        {/* Table Data list mockup */}
        <rect x="15" y="38" width="100" height="10" rx="3" className="fill-blue-500/20" />
        <rect x="250" y="38" width="55" height="10" rx="3" className="fill-slate-100 dark:fill-slate-800" />
        
        {/* Rows */}
        {[55, 80, 105, 130, 155].map((y, idx) => (
          <g key={idx}>
            <circle cx="20" cy={y + 5} r="6" className="fill-slate-100 dark:fill-slate-800" />
            <rect x="35" y={y + 1} width="110" height="8" rx="2" className="fill-slate-200 dark:fill-slate-850" />
            <rect x="160" y={y + 1} width="40" height="8" rx="2" className="fill-slate-100 dark:fill-slate-800" />
            <rect x="250" y={y} width="55" height="10" rx="4" className={idx % 2 === 0 ? "fill-emerald-500/10" : "fill-blue-500/10"} />
            <rect x="260" y={y + 3} width="35" height="4" rx="2" className={idx % 2 === 0 ? "fill-emerald-500" : "fill-blue-500"} />
          </g>
        ))}
      </svg>
    );
  }

  if (category === 'web-mobile') {
    return (
      <div className="flex gap-4 items-center justify-center w-full">
        {/* Web browser mockup */}
        <svg viewBox="0 0 200 180" fill="none" className="w-[60%] h-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
          <rect width="200" height="18" className="fill-slate-50 dark:fill-slate-900" />
          <circle cx="8" cy="9" r="2" fill="#FF5F56" />
          <circle cx="14" cy="9" r="2" fill="#FFBD2E" />
          <circle cx="20" cy="9" r="2" fill="#27C93F" />
          
          <rect x="10" y="28" width="180" height="50" rx="6" className="fill-gradient bg-blue-600/10 dark:fill-blue-600/5 stroke-blue-500/20" strokeWidth="1" />
          <circle cx="35" cy="53" r="14" className="fill-blue-500/20" />
          <rect x="60" y="44" width="80" height="8" rx="2" className="fill-slate-700 dark:fill-slate-300" />
          <rect x="60" y="56" width="50" height="6" rx="2" className="fill-slate-400 dark:fill-slate-500" />
          
          {/* Grid cards */}
          <rect x="10" y="90" width="85" height="75" rx="6" className="fill-slate-50 dark:fill-slate-900 stroke-slate-100 dark:stroke-slate-800" />
          <rect x="18" y="140" width="60" height="6" rx="2" className="fill-slate-200 dark:fill-slate-800" />
          <rect x="18" y="150" width="40" height="6" rx="2" className="fill-blue-500" />

          <rect x="105" y="90" width="85" height="75" rx="6" className="fill-slate-50 dark:fill-slate-900 stroke-slate-100 dark:stroke-slate-800" />
          <rect x="113" y="140" width="60" height="6" rx="2" className="fill-slate-200 dark:fill-slate-800" />
          <rect x="113" y="150" width="40" height="6" rx="2" className="fill-blue-500" />
        </svg>

        {/* Mobile Phone Mockup */}
        <svg viewBox="0 0 100 180" fill="none" className="w-[35%] h-auto rounded-2xl border-2 border-slate-350 dark:border-slate-800 bg-white dark:bg-slate-950">
          <rect x="35" y="6" width="30" height="6" rx="3" className="fill-slate-200 dark:fill-slate-800" />
          <circle cx="80" cy="9" r="2" className="fill-slate-200 dark:fill-slate-800" />
          
          <circle cx="50" cy="55" r="22" className="stroke-blue-600 dark:stroke-cyan-400" strokeWidth="4" />
          <rect x="35" y="92" width="30" height="8" rx="2" className="fill-slate-700 dark:fill-slate-350" />
          
          {/* List group */}
          <rect x="10" y="115" width="80" height="15" rx="4" className="fill-slate-50 dark:fill-slate-900" />
          <circle cx="18" cy="122.5" r="3" className="fill-emerald-500" />
          <rect x="28" y="120" width="50" height="5" rx="1.5" className="fill-slate-200 dark:fill-slate-800" />

          <rect x="10" y="135" width="80" height="15" rx="4" className="fill-slate-50 dark:fill-slate-900" />
          <circle cx="18" cy="142.5" r="3" className="fill-blue-500" />
          <rect x="28" y="140" width="40" height="5" rx="1.5" className="fill-slate-200 dark:fill-slate-800" />

          <rect x="10" y="155" width="80" height="15" rx="4" className="fill-slate-50 dark:fill-slate-900" />
        </svg>
      </div>
    );
  }

  // Digitalisation
  return (
    <svg viewBox="0 0 320 200" fill="none" className="w-full h-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
      {/* Workflow nodes */}
      <circle cx="50" cy="100" r="20" className="fill-blue-600/10 stroke-blue-500" strokeWidth="2" />
      <path d="M45 100 L49 104 L56 97" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="25" y="130" width="50" height="8" rx="2" className="fill-slate-700 dark:fill-slate-350" />

      {/* Connection arrow */}
      <path d="M80 100 L120 100" stroke="#94A3B8" strokeWidth="2" strokeDasharray="4 4" />
      <path d="M115 96 L121 100 L115 104" stroke="#94A3B8" strokeWidth="2" strokeLinejoin="round" />

      {/* Middle Node */}
      <circle cx="160" cy="100" r="22" className="fill-cyan-500/10 stroke-cyan-400" strokeWidth="2" />
      <path d="M152 100 L168 100 M160 92 L160 108" stroke="#06B6D4" strokeWidth="3" strokeLinecap="round" />
      <rect x="135" y="132" width="50" height="8" rx="2" className="fill-slate-700 dark:fill-slate-350" />

      {/* Connection arrow */}
      <path d="M192 100 L232 100" stroke="#94A3B8" strokeWidth="2" strokeDasharray="4 4" />
      <path d="M227 96 L233 100 L227 104" stroke="#94A3B8" strokeWidth="2" strokeLinejoin="round" />

      {/* End Node */}
      <circle cx="270" cy="100" r="20" className="fill-indigo-600/10 stroke-indigo-500" strokeWidth="2" />
      <circle cx="270" cy="100" r="10" className="stroke-indigo-500" strokeWidth="2" strokeDasharray="8 4" />
      <rect x="245" y="130" width="50" height="8" rx="2" className="fill-slate-700 dark:fill-slate-350" />
    </svg>
  );
};

const SolutionsLibrary: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'gestion' | 'web-mobile' | 'digitalisation'>('all');
  const [selectedSolution, setSelectedSolution] = useState<Solution | null>(null);

  const tabs = [
    { id: 'all', label: 'Toutes les solutions' },
    { id: 'gestion', label: 'Logiciels de Gestion' },
    { id: 'web-mobile', label: 'Web & Mobile' },
    { id: 'digitalisation', label: 'Digitalisation PME' }
  ];

  const filteredSolutions = activeTab === 'all' 
    ? SOLUTIONS 
    : SOLUTIONS.filter(sol => sol.category === activeTab);

  const handleOpenModal = (solution: Solution) => {
    setSelectedSolution(solution);
  };

  const handleCloseModal = () => {
    setSelectedSolution(null);
  };

  const handleRequestQuote = (solutionTitle: string) => {
    handleCloseModal();
    // Scroll to contact form and set description
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
      // Send dynamic event or set textarea
      setTimeout(() => {
        const textarea = document.getElementById('project-description') as HTMLTextAreaElement;
        if (textarea) {
          textarea.value = `Bonjour, je suis intéressé par votre solution : "${solutionTitle}". Merci de me recontacter pour un devis.`;
          textarea.focus();
        }
        const select = document.getElementById('project-sector') as HTMLSelectElement;
        if (select) {
          // Preselect generic option or adjust if possible
        }
      }, 800);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600 dark:text-cyan-400">
          Notre Catalogue d'Offres
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white mt-3 mb-6 tracking-tight font-display">
          Bibliothèque de Solutions Informatiques
        </h2>
        <p className="text-slate-600 dark:text-slate-450 text-base sm:text-lg">
          Explorez notre gamme complète de logiciels métiers et plateformes digitales conçues pour automatiser, sécuriser et accélérer vos activités quotidiennes.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap justify-center gap-2 mb-12 border-b border-slate-200/60 dark:border-slate-800/60 pb-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-300 ${
              activeTab === tab.id
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20'
                : 'bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-450 hover:bg-slate-200 dark:hover:bg-slate-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Solutions Grid */}
      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filteredSolutions.map((sol) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              key={sol.id}
              className="group flex flex-col p-6 glass-card border border-slate-200/50 dark:border-slate-800/40 relative"
            >
              {/* Category indicator pill */}
              <div className="absolute top-6 right-6 px-2.5 py-0.5 rounded-md text-[9px] font-black uppercase tracking-wider bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200/30 dark:border-slate-700/30">
                {sol.category === 'gestion' ? 'Logiciel' : sol.category === 'web-mobile' ? 'Web & Mobile' : 'Digitalisation'}
              </div>

              {/* Icon */}
              <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-blue-500/10 dark:bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-cyan-400 mb-5 group-hover:scale-105 transition-transform duration-300">
                <LucideIcon name={sol.iconName} className="w-6 h-6" />
              </div>

              {/* Title & Description */}
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors duration-200">
                {sol.title}
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-4 flex-grow">
                {sol.description}
              </p>

              {/* Business Benefit */}
              <div className="border-t border-slate-100 dark:border-slate-800/50 pt-4 mt-auto">
                <p className="text-xs font-semibold text-slate-450 dark:text-slate-500 italic">
                  Bénéfice : {sol.benefit}
                </p>
              </div>

              {/* CTA button */}
              <button
                onClick={() => handleOpenModal(sol)}
                className="mt-5 flex items-center justify-center gap-1.5 w-full py-2.5 bg-slate-50 hover:bg-blue-600 dark:bg-slate-900 dark:hover:bg-cyan-500 hover:text-white dark:hover:text-slate-950 text-slate-700 dark:text-slate-350 border border-slate-250/50 dark:border-slate-800 font-bold text-xs uppercase tracking-wider rounded-xl transition-all duration-300"
              >
                Découvrir la solution
                <Icons.ArrowRight className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Solutions Detail Modal */}
      <AnimatePresence>
        {selectedSolution && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Dark Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseModal}
              className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl w-full max-w-4xl max-h-[85vh] overflow-y-auto shadow-2xl flex flex-col z-10 text-left"
            >
              {/* Top Banner Accent */}
              <div className="h-2 w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500" />
              
              {/* Header */}
              <div className="p-6 sm:p-8 flex items-start justify-between border-b border-slate-200/60 dark:border-slate-800/60">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-blue-500/10 text-blue-600 dark:text-cyan-400 border border-blue-500/20 shrink-0">
                    <LucideIcon name={selectedSolution.iconName} className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 dark:text-cyan-400 bg-blue-500/10 px-2 py-0.5 rounded-md">
                      {selectedSolution.category === 'gestion' ? 'Logiciel de Gestion' : selectedSolution.category === 'web-mobile' ? 'Web & Mobile' : 'Digitalisation'}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mt-1.5 font-display">
                      {selectedSolution.title}
                    </h3>
                  </div>
                </div>
                
                <button
                  onClick={handleCloseModal}
                  className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 transition-colors"
                >
                  <Icons.X className="w-5 h-5" />
                </button>
              </div>

              {/* Content body */}
              <div className="p-6 sm:p-8 grid md:grid-cols-2 gap-8 overflow-y-auto">
                
                {/* Left Side: Presentation, Features, Advantages */}
                <div className="space-y-6">
                  <div>
                    <h4 className="text-xs font-black uppercase tracking-wider text-slate-450 dark:text-slate-500 mb-2">Présentation</h4>
                    <p className="text-sm text-slate-650 dark:text-slate-300 leading-relaxed">
                      {selectedSolution.description}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-black uppercase tracking-wider text-slate-450 dark:text-slate-500 mb-3">Fonctionnalités Clés</h4>
                    <ul className="space-y-2">
                      {selectedSolution.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-350 leading-normal">
                          <Icons.CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-cyan-400 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xs font-black uppercase tracking-wider text-slate-450 dark:text-slate-500 mb-3">Avantages Métiers</h4>
                    <ul className="space-y-2">
                      {selectedSolution.advantages.map((adv, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-350 leading-normal">
                          <Icons.Sparkles className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span className="font-semibold text-slate-700 dark:text-slate-200">{adv}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Right Side: Interactive Mockup & specific FAQ */}
                <div className="space-y-6 flex flex-col justify-between">
                  <div>
                    <h4 className="text-xs font-black uppercase tracking-wider text-slate-450 dark:text-slate-500 mb-3">Aperçu Visuel de l'Interface</h4>
                    <SolutionVisualizer category={selectedSolution.category} title={selectedSolution.title} />
                  </div>

                  <div className="bg-slate-50 dark:bg-slate-950/60 border border-slate-100 dark:border-slate-800/80 rounded-2xl p-5">
                    <h4 className="text-xs font-black uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3 flex items-center gap-1.5">
                      <Icons.HelpCircle className="w-4 h-4 text-blue-500" />
                      Question Fréquente
                    </h4>
                    {selectedSolution.faq.map((item, idx) => (
                      <div key={idx} className="text-xs">
                        <p className="font-bold text-slate-900 dark:text-white mb-1.5">{item.question}</p>
                        <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{item.answer}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer CTA */}
              <div className="p-6 border-t border-slate-200/60 dark:border-slate-800/60 bg-slate-50/50 dark:bg-slate-900/50 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-xs text-slate-500 dark:text-slate-400 text-center sm:text-left">
                  <p className="font-bold text-slate-700 dark:text-slate-300">Intéressé(e) par cette solution ?</p>
                  <p>Étude de cadrage technique et devis personnalisés gratuits.</p>
                </div>
                
                <button
                  onClick={() => handleRequestQuote(selectedSolution.title)}
                  className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all duration-300 active:scale-95 shadow-md shadow-blue-500/10 w-full sm:w-auto"
                >
                  Demander un devis pour cette solution
                  <Icons.ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SolutionsLibrary;
