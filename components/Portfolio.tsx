import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, AlertTriangle, ArrowRight, Laptop, Cpu, Settings } from 'lucide-react';
import { PROJECTS } from '../constants';
import { Project } from '../types';

const Portfolio: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const handleRequestSimilar = (title: string) => {
    setSelectedProject(null);
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        const textarea = document.getElementById('project-description') as HTMLTextAreaElement;
        if (textarea) {
          textarea.value = `Bonjour, j'ai vu votre étude de cas "${title}" et j'aimerais concevoir une solution similaire pour mon entreprise. Merci de me recontacter.`;
          textarea.focus();
        }
      }, 800);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600 dark:text-cyan-400">
          Nos Capacités
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white mt-3 mb-6 tracking-tight font-display">
          Ce que nous pouvons réaliser
        </h2>
        <p className="text-slate-600 dark:text-slate-450 text-base sm:text-lg">
          Découvrez des exemples de solutions de transformation digitale que nous sommes en mesure de concevoir pour moderniser les activités des organisations guinéennes.
        </p>
      </div>

      {/* Case Studies Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {PROJECTS.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group flex flex-col glass-card border border-slate-200/50 dark:border-slate-800/40 relative overflow-hidden"
          >
            {/* Image / Header area */}
            <div className="h-56 relative overflow-hidden bg-slate-100 dark:bg-slate-950">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
              
              {/* Category Pill */}
              <div className="absolute top-4 left-4 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm text-blue-600 dark:text-cyan-400 text-[10px] font-black px-3 py-1.5 rounded-lg uppercase tracking-wider shadow-md">
                {project.category}
              </div>

              {/* Demo Badge */}
              {project.isDemo && (
                <div className="absolute top-4 right-4 bg-amber-500 text-white text-[9px] font-black px-2.5 py-1.5 rounded-lg uppercase tracking-widest shadow-md border border-amber-400">
                  CAS D'USAGE
                </div>
              )}

              {/* Primary Metric Overlay */}
              <div className="absolute bottom-4 left-4 right-4 text-left">
                <span className="text-[10px] text-emerald-400 font-extrabold uppercase tracking-widest block mb-1">
                  RÉSULTAT CLÉ
                </span>
                <p className="text-white font-extrabold text-sm sm:text-base drop-shadow-md leading-tight">
                  {project.result}
                </p>
              </div>
            </div>

            {/* Content area */}
            <div className="p-6 flex flex-col justify-between flex-grow">
              <div className="text-left">
                <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mb-4 tracking-tight group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors duration-250 font-display">
                  {project.title}
                </h3>

                <div className="space-y-4 mb-6">
                  <div className="flex items-start gap-2.5">
                    <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-wider text-slate-450 dark:text-slate-500 block">Le Problème</span>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{project.problem}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-wider text-slate-450 dark:text-slate-500 block">La Solution</span>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{project.solution}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                {/* Tech stack tags */}
                <div className="flex flex-wrap gap-1.5 mb-6 border-t border-slate-100 dark:border-slate-800/50 pt-4">
                  {project.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800/60 border border-slate-200/20 dark:border-slate-700/20 rounded text-[9px] font-bold text-slate-500 dark:text-slate-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Case Study Details CTA */}
                <button
                  onClick={() => setSelectedProject(project)}
                  className="flex items-center justify-center gap-1.5 w-full py-2.5 bg-slate-900 hover:bg-blue-600 dark:bg-slate-950 dark:hover:bg-cyan-500 text-white dark:text-slate-350 dark:hover:text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl transition-all duration-300"
                >
                  Découvrir le projet
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Case Study Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              className="relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl w-full max-w-2xl max-h-[85vh] overflow-y-auto shadow-2xl flex flex-col z-10 text-left"
            >
              <div className="h-2 w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500" />
              
              <div className="p-6 sm:p-8 flex items-start justify-between border-b border-slate-200/60 dark:border-slate-800/60">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 dark:text-cyan-400 bg-blue-500/10 px-2.5 py-0.5 rounded-md">
                    {selectedProject.category}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mt-1.5 font-display">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-6 overflow-y-auto">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-red-50 dark:bg-red-950/10 p-5 rounded-2xl border border-red-100/50 dark:border-red-900/30">
                    <span className="text-red-600 dark:text-red-400 text-[10px] font-black uppercase tracking-wider block mb-2">Le Défi Opérationnel</span>
                    <p className="text-slate-755 dark:text-slate-300 text-xs leading-relaxed">{selectedProject.problem}</p>
                  </div>

                  <div className="bg-blue-50 dark:bg-blue-950/10 p-5 rounded-2xl border border-blue-100/50 dark:border-blue-900/30">
                    <span className="text-blue-600 dark:text-blue-400 text-[10px] font-black uppercase tracking-wider block mb-2">La Réponse Technique</span>
                    <p className="text-slate-755 dark:text-slate-300 text-xs leading-relaxed">{selectedProject.solution}</p>
                  </div>
                </div>

                <div>
                  <span className="text-slate-400 dark:text-slate-500 text-[10px] font-black uppercase tracking-wider block mb-3">Résultats et Impacts Mesurables</span>
                  <div className="p-5 bg-emerald-500/5 dark:bg-emerald-950/5 border border-emerald-500/20 rounded-2xl space-y-3">
                    <p className="font-extrabold text-emerald-600 dark:text-emerald-450 text-sm mb-2">
                      🚀 {selectedProject.result}
                    </p>
                    <ul className="space-y-2">
                      {selectedProject.resultsDetail.map((detail, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-350">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="p-6 border-t border-slate-200/60 dark:border-slate-800/60 bg-slate-50/50 dark:bg-slate-900/50 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-xs text-slate-500 dark:text-slate-450 text-center sm:text-left">
                  <p className="font-bold text-slate-700 dark:text-slate-300">Besoin d'un résultat similaire ?</p>
                  <p>Contactez-nous pour échanger sur vos processus.</p>
                </div>
                
                <button
                  onClick={() => handleRequestSimilar(selectedProject.title)}
                  className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all duration-300 active:scale-95 shadow-md w-full sm:w-auto"
                >
                  Concevoir une solution similaire
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Portfolio;
