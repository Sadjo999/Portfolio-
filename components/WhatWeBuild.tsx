import React from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { WHAT_WE_BUILD } from '../constants';

const LucideIcon: React.FC<{ name: string; className?: string }> = ({ name, className }) => {
  const IconComponent = (Icons as any)[name];
  if (!IconComponent) return <Icons.Laptop className={className} />;
  return <IconComponent className={className} />;
};

const WhatWeBuild: React.FC = () => {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <div className="max-w-7xl mx-auto px-6">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600 dark:text-cyan-400">
          Nos Pôles de Compétences
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white mt-3 mb-6 tracking-tight font-display">
          Ce que nous concevons
        </h2>
        <p className="text-slate-600 dark:text-slate-450 text-base sm:text-lg">
          Des architectures logicielles modernes, robustes et performantes adaptées aux nouveaux standards du web et du mobile.
        </p>
      </div>

      {/* Grid of 4 Large Cards */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-2 gap-8"
      >
        {WHAT_WE_BUILD.map((item, idx) => (
          <motion.div
            key={idx}
            variants={cardVariants}
            className="group p-8 sm:p-10 glass-card border border-slate-200/50 dark:border-slate-800/40 relative overflow-hidden flex flex-col justify-between"
          >
            {/* Background design elements */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/5 dark:bg-cyan-500/5 rounded-bl-[100px] pointer-events-none group-hover:scale-110 transition-transform duration-500" />
            
            <div>
              {/* Header Icon & Title */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-blue-600/10 text-blue-600 dark:text-cyan-400 border border-blue-600/10 shrink-0 group-hover:scale-110 transition-transform duration-300">
                  <LucideIcon name={item.iconName} className="w-7 h-7" />
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  {item.title}
                </h3>
              </div>

              {/* Description */}
              <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 leading-relaxed mb-8">
                {item.description}
              </p>
            </div>

            {/* Feature List */}
            <div className="border-t border-slate-100 dark:border-slate-800/50 pt-6">
              <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-500 block mb-4">
                Normes & caractéristiques :
              </span>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {item.features.map((feat, fidx) => (
                  <div key={fidx} className="flex items-center gap-2.5 text-xs font-semibold text-slate-700 dark:text-slate-350">
                    <Icons.Check className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default WhatWeBuild;
