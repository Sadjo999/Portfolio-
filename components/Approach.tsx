import React from 'react';
import { motion } from 'framer-motion';
import { APPROACH_STEPS } from '../constants';

const Approach: React.FC = () => {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <div className="max-w-7xl mx-auto px-6">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600 dark:text-cyan-400">
          Méthodologie Projet
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white mt-3 mb-6 tracking-tight font-display">
          Notre Approche en 9 Étapes
        </h2>
        <p className="text-slate-600 dark:text-slate-450 text-base sm:text-lg">
          De l'audit de vos besoins à l'accompagnement post-déploiement, nous suivons un processus rigoureux garantissant le succès de votre transition numérique.
        </p>
      </div>

      {/* Grid of Steps */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {APPROACH_STEPS.map((step, idx) => (
          <motion.div
            key={idx}
            variants={cardVariants}
            className="group p-6 glass-card border border-slate-205/50 dark:border-slate-800/40 relative overflow-hidden flex flex-col items-start text-left"
          >
            {/* Top Indicator */}
            <div className="flex items-center justify-between w-full mb-4">
              <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-br from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-cyan-400">
                {step.phase}
              </span>
              <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center text-[10px] font-bold text-slate-400 dark:text-slate-600">
                Étape
              </div>
            </div>

            {/* Title */}
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 tracking-tight group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors duration-200">
              {step.title}
            </h3>

            {/* Description */}
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              {step.desc}
            </p>
            
            {/* Corner visual border indicator */}
            <div className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-cyan-400 group-hover:w-full transition-all duration-300" />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default Approach;
