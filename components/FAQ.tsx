import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { GENERAL_FAQS } from '../constants';

const FAQItemComponent: React.FC<{ question: string; answer: string; isOpen: boolean; onToggle: () => void }> = ({
  question,
  answer,
  isOpen,
  onToggle,
}) => {
  return (
    <div className="border-b border-slate-200/50 dark:border-slate-800/40 py-4 last:border-b-0">
      <button
        onClick={onToggle}
        className="flex items-center justify-between w-full text-left py-2 font-bold text-sm sm:text-base text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-cyan-400 transition-colors duration-200"
      >
        <span className="pr-4">{question}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-slate-400 dark:text-slate-500 shrink-0"
        >
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="pt-2 pb-4 text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleToggle = (index: number) => {
    setOpenIndex(prev => (prev === index ? null : index));
  };

  return (
    <div className="max-w-4xl mx-auto px-6">
      {/* Section Header */}
      <div className="text-center mb-16">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600 dark:text-cyan-400">
          Questions & Réponses
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white mt-3 mb-6 tracking-tight font-display">
          Foire Aux Questions
        </h2>
        <p className="text-slate-600 dark:text-slate-450 text-base sm:text-lg">
          Retrouvez les réponses aux interrogations les plus fréquentes concernant nos méthodes de travail, tarifs, délais et maintenance logicielle.
        </p>
      </div>

      {/* Accordion container */}
      <div className="glass-card p-6 sm:p-10 border border-slate-200/50 dark:border-slate-800/40 relative">
        <div className="absolute top-0 right-0 w-24 h-24 bg-blue-600/5 dark:bg-cyan-500/5 rounded-bl-[100px] pointer-events-none" />
        
        <div className="space-y-2">
          {GENERAL_FAQS.map((faq, index) => (
            <FAQItemComponent
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              onToggle={() => handleToggle(index)}
            />
          ))}
        </div>
      </div>

      {/* Under FAQ banner */}
      <div className="text-center mt-10">
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-semibold">
          Une autre question spécifique ?{' '}
          <a href="#contact" className="text-blue-650 dark:text-cyan-400 font-bold hover:underline">
            Posez-la directement à notre équipe &rarr;
          </a>
        </p>
      </div>
    </div>
  );
};

export default FAQ;
