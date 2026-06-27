import React, { useState } from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { SECTORS, SOLUTIONS } from '../constants';

const LucideIcon: React.FC<{ name: string; className?: string }> = ({ name, className }) => {
  const IconComponent = (Icons as any)[name];
  if (!IconComponent) return <Icons.Briefcase className={className} />;
  return <IconComponent className={className} />;
};

const SectorsSection: React.FC = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.03
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } }
  };

  return (
    <div className="max-w-7xl mx-auto px-6">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600 dark:text-cyan-400">
          Notre Expertise Métier
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white mt-3 mb-6 tracking-tight font-display">
          Secteurs d'Activité Accompagnés
        </h2>
        <p className="text-slate-600 dark:text-slate-450 text-base sm:text-lg">
          Chaque métier a ses propres exigences. Nous concevons des outils informatiques répondant précisément aux défis et flux de travail de votre domaine d'activité.
        </p>
      </div>

      {/* Sectors Grid */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      >
        {SECTORS.map((sec, idx) => {
          // Resolve solution names
          const recommendedSolutions = SOLUTIONS.filter(sol => sec.solutions.includes(sol.id));
          
          return (
            <motion.div
              key={sec.id}
              variants={cardVariants}
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="group p-6 glass-card border border-slate-200/50 dark:border-slate-800/40 relative flex flex-col justify-between overflow-hidden"
            >
              {/* Subtle background gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-indigo-500/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div>
                {/* Icon & Title */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-blue-500/10 text-blue-600 dark:text-cyan-400 border border-blue-500/10 shrink-0 group-hover:scale-105 transition-transform duration-300">
                    <LucideIcon name={sec.iconName} className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white tracking-tight group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors duration-200">
                    {sec.name}
                  </h3>
                </div>

                {/* Description */}
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
                  {sec.description}
                </p>
              </div>

              {/* Recommended Solutions Pills */}
              <div className="border-t border-slate-100 dark:border-slate-800/50 pt-4 mt-auto">
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-500 block mb-2">
                  Solutions conseillées :
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {recommendedSolutions.map((sol) => (
                    <a
                      key={sol.id}
                      href="#solutions"
                      className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[10px] font-semibold text-slate-600 dark:text-slate-350 hover:bg-blue-600 hover:text-white dark:hover:bg-cyan-500 dark:hover:text-slate-950 transition-colors duration-200"
                    >
                      {sol.title.replace("Logiciel de ", "").replace("Système de ", "").replace("Plateforme ", "")}
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
};

export default SectorsSection;
