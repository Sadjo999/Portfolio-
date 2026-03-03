
import React from 'react';
import { motion } from 'framer-motion';
import { WHY_NOW, PERSONAL_INFO } from '../constants';
import { ShieldCheck } from 'lucide-react';

const TestimonialsSection: React.FC = () => {
  return (
    <section id="pourquoi" className="py-20 px-4 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-20 items-center">
        <div className="lg:w-1/2 relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-3">Ma Vision</h2>
            <h3 className="text-4xl md:text-5xl font-black text-slate-900 mb-12 leading-tight font-display">
              Accélérer l'économie guinéenne par la <span className="text-blue-600">tech.</span>
            </h3>

            <div className="space-y-10">
              {WHY_NOW.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className="flex gap-6 group"
                >
                  <div className="mt-1 flex-shrink-0 w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center group-hover:bg-blue-600 group-hover:scale-110 transition-all duration-300 shadow-sm group-hover:shadow-blue-600/30">
                    <div className="w-3 h-3 rounded-full bg-blue-600 group-hover:bg-white transition-colors"></div>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors font-display">{item.title}</h4>
                    <p className="text-slate-600 leading-relaxed text-lg">{item.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="lg:w-1/2 w-full">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-slate-900 rounded-[3rem] p-12 md:p-16 text-white relative overflow-hidden shadow-2xl shadow-blue-900/40"
          >
            <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/30 blur-[120px] rounded-full pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500/20 blur-[100px] rounded-full pointer-events-none"></div>

            <div className="relative z-10">
              <ShieldCheck className="w-16 h-16 text-blue-400 mb-8 drop-shadow-lg" />
              <p className="text-xl sm:text-2xl font-medium italic mb-10 leading-relaxed text-blue-50 font-display">
                "Basé à Conakry, je souhaite mettre mes compétences techniques au service du développement des entreprises locales."
              </p>

              <div className="flex items-center gap-6">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-blue-600 to-emerald-500 flex items-center justify-center text-white font-black text-3xl shadow-lg ring-4 ring-white/10">
                  MD
                </div>
                <div>
                  <div className="font-bold text-2xl mb-1">{PERSONAL_INFO.name}</div>
                  <div className="text-blue-400 font-bold uppercase tracking-widest text-xs">{PERSONAL_INFO.title}</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
