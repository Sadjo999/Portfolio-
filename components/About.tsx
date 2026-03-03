import React from 'react';
import { motion } from 'framer-motion';
import { EXPERTISE, PERSONAL_INFO } from '../constants';

const About: React.FC = () => {
  return (
    <section id="expertise" className="py-20 px-4 bg-white border-y border-slate-100 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-6">Mon Approche</h2>
            <h3 className="text-3xl md:text-5xl font-black text-slate-900 mb-8 leading-tight font-display">
              Je suis là pour vous aider,<br />pas pour vous compliquer la vie.
            </h3>
            <p className="text-lg text-slate-600 mb-12 leading-relaxed">
              En Guinée, votre activité a besoin d'outils robustes, rapides et parfaitement adaptés à votre façon de travailler. <br /><br />
              Mon rôle est de simplifier votre quotidien : fini les erreurs de caisse ou les recherches interminables dans vos cahiers. On avance ensemble, étape par étape, pour digitaliser votre activité avec sérénité.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {EXPERTISE.map((item, index) => (
                <div key={index} className="p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:border-blue-100 hover:shadow-lg transition-all duration-300 group">
                  <div className="mb-4 group-hover:scale-110 transition-transform duration-300">{item.icon}</div>
                  <h4 className="font-bold text-slate-900 mb-2">{item.title}</h4>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="order-1 lg:order-2 relative">
            <div className="aspect-[4/5] bg-slate-900 rounded-[2.5rem] overflow-hidden rotate-2 shadow-2xl relative group hover:rotate-0 transition-all duration-500 border-2 border-white/20">
              <img
                src="/images/sadjo-ai-light.png"
                alt={PERSONAL_INFO.name}
                className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent"></div>

              <div className="absolute bottom-0 left-0 p-8 text-white w-full">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <p className="font-display font-black text-2xl mb-1">{PERSONAL_INFO.name}</p>
                  <p className="text-blue-400 text-sm font-bold uppercase tracking-widest">{PERSONAL_INFO.title}</p>
                </motion.div>
              </div>
            </div>

            {/* Glowing accents */}
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-blue-500/20 rounded-full blur-[80px] opacity-60 pointer-events-none animate-pulse"></div>
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-indigo-500/20 rounded-full blur-[80px] opacity-60 pointer-events-none animate-pulse" style={{ animationDelay: '2s' }}></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
