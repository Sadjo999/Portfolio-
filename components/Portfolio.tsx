
import React from 'react';
import { motion } from 'framer-motion';
import { PROJECTS } from '../constants';

const Portfolio: React.FC = () => {
  return (
    <section id="projets" className="py-20 px-4 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 font-display tracking-tight">Exemples Concrets</h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Voici comment j'ai aidé d'autres entrepreneurs guinéens à s'organiser et à toucher plus de clients.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-blue-900/10 transition-all duration-500 border border-slate-100"
            >
              <div className="h-64 relative overflow-hidden bg-slate-200">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out grayscale-[20%] group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md text-blue-800 text-xs font-bold px-4 py-2 rounded-full uppercase tracking-wider shadow-lg z-10">
                  {project.category}
                </div>

                {/* Result Tag Badge */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="absolute bottom-6 right-6 bg-emerald-500 text-white text-xs font-black px-4 py-2 rounded-xl shadow-xl flex items-center gap-2 z-10"
                >
                  <span className="text-sm">🚀</span> Résultat Garanti
                </motion.div>
              </div>

              <div className="p-8">
                <h4 className="text-2xl font-bold text-slate-900 mb-8 font-display group-hover:text-blue-600 transition-colors">{project.title}</h4>

                <div className="space-y-4">
                  <div className="bg-red-50 p-4 rounded-2xl border border-red-100">
                    <span className="text-red-600 text-[10px] font-bold uppercase tracking-[0.2em] block mb-2">Le Défi</span>
                    <p className="text-slate-700 text-sm leading-relaxed font-medium">{project.problem}</p>
                  </div>

                  <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100">
                    <span className="text-blue-600 text-[10px] font-bold uppercase tracking-[0.2em] block mb-2">La Solution</span>
                    <p className="text-slate-700 text-sm leading-relaxed font-medium">{project.solution}</p>
                  </div>

                  <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100">
                    <span className="text-emerald-600 text-[10px] font-bold uppercase tracking-[0.2em] block mb-2">L'Impact</span>
                    <p className="font-bold text-slate-900 text-base">{project.result}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
