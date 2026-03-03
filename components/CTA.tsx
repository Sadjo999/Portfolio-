import React from 'react';
import { MessageSquare, PhoneCall, ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { PERSONAL_INFO } from '../constants';

const CTA: React.FC = () => {
  return (
    <section className="py-16 px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-5xl mx-auto rounded-[2.5rem] p-12 text-center text-white relative overflow-hidden shadow-2xl shadow-blue-700/40"
        style={{
          background: 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 40%, #4f46e5 70%, #1e3a8a 100%)',
          backgroundSize: '300% 300%',
        }}
      >
        {/* Animated gradient overlay */}
        <motion.div
          className="absolute inset-0 rounded-[2.5rem]"
          animate={{
            background: [
              'linear-gradient(135deg, rgba(37,99,235,0.5) 0%, rgba(79,70,229,0.5) 100%)',
              'linear-gradient(135deg, rgba(79,70,229,0.5) 0%, rgba(37,99,235,0.5) 100%)',
              'linear-gradient(135deg, rgba(37,99,235,0.5) 0%, rgba(79,70,229,0.5) 100%)',
            ]
          }}
          transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
        />

        {/* Floating sparkles */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full opacity-40"
            style={{
              left: `${15 + i * 15}%`,
              top: `${20 + (i % 2) * 60}%`,
            }}
            animate={{ y: [-10, 10, -10], opacity: [0.2, 0.7, 0.2] }}
            transition={{ duration: 2 + i * 0.4, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}

        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-2 rounded-full text-sm font-bold mb-6">
            <Sparkles className="w-4 h-4" />
            Audit Gratuit Offert
          </div>

          <h2 className="text-3xl md:text-5xl font-black mb-6 leading-tight font-display">
            On discute de votre <br />projet <span className="text-blue-200">autour d'un café ?</span>
          </h2>
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto font-medium">
            Pas besoin de s'engager tout de suite. <br />
            Expliquez-moi vos blocages, et je vous dirai honnêtement si je peux vous aider.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href={PERSONAL_INFO.whatsapp}
              className="flex items-center justify-center gap-3 bg-white text-blue-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-50 transition-all shadow-lg active:scale-95 group"
            >
              <MessageSquare className="w-5 h-5 text-emerald-500" /> Demander mon Audit Gratuit <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href={`tel:${PERSONAL_INFO.phone}`}
              className="flex items-center justify-center gap-3 bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/20 transition-all border border-white/30 shadow-lg active:scale-95"
            >
              <PhoneCall className="w-5 h-5" /> Appel Direct
            </a>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-4 text-blue-200 font-bold uppercase tracking-widest text-[10px]">
            <span className="bg-white/10 px-3 py-1.5 rounded-full">✓ Diplômé UNC</span>

            <span className="bg-white/10 px-3 py-1.5 rounded-full">✓ À l'écoute</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
export default CTA;
