import React from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, TrendingDown, Users } from 'lucide-react';

const ProblemSection: React.FC = () => {
  return (
    <section className="py-20 px-4 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-3">Le Constat</h2>
            <h3 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 font-display">
              Le numérique, c'est d'abord <br />du temps gagné.
            </h3>
            <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-10">
              Gérer son business sur des cahiers, c'est prendre le risque de perdre de l'argent chaque jour sans s'en rendre compte.
            </p>

            <div className="inline-flex flex-col items-center bg-blue-50 border border-blue-100 rounded-3xl px-8 py-6 shadow-sm">
              <span className="text-5xl font-black text-blue-600 mb-2">91%</span>
              <span className="text-blue-900 font-bold uppercase tracking-widest text-xs">vont d'abord sur internet</span>
              <div className="w-12 h-1 bg-blue-200 mt-4 rounded-full" />
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="group p-10 rounded-[2.5rem] bg-slate-50 hover:bg-white border border-slate-100 hover:border-blue-100 hover:shadow-2xl hover:shadow-blue-900/10 transition-all duration-300">
            <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300">
              <TrendingDown className="w-8 h-8 text-red-600" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-slate-900">Perte de Marché</h3>
            <p className="text-slate-600 leading-relaxed">
              9 clients sur 10 cherchent d’abord sur internet. Sans site moderne, vos concurrents captent vos prospects à votre place.
            </p>
          </div>

          <div className="group p-10 rounded-[2.5rem] bg-slate-50 hover:bg-white border border-slate-100 hover:border-amber-100 hover:shadow-2xl hover:shadow-amber-900/10 transition-all duration-300">
            <div className="w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300">
              <AlertCircle className="w-8 h-8 text-amber-600" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-slate-900">Image Dégradée</h3>
            <p className="text-slate-600 leading-relaxed">
              Une présence web médiocre ou inexistante envoie un signal négatif : manque de sérieux ou retard technologique.
            </p>
          </div>

          <div className="group p-10 rounded-[2.5rem] bg-slate-50 hover:bg-white border border-slate-100 hover:border-blue-100 hover:shadow-2xl hover:shadow-blue-900/10 transition-all duration-300">
            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300">
              <Users className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-slate-900">Inefficacité Totale</h3>
            <p className="text-slate-600 leading-relaxed">
              La gestion manuelle engendre des pertes de temps massives et des erreurs de stock ou de saisie très coûteuses.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
