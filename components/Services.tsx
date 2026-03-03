
import React from 'react';
import { motion } from 'framer-motion';
import { SERVICES } from '../constants';
import { CheckCircle2 } from 'lucide-react';

const ORDINALS = ['01', '02', '03'];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 px-4 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-14 text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block"
          >
            <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-3">Mes Services</h2>
            <h3 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 leading-tight font-display">
              Des solutions pensées pour <br className="hidden md:block" />votre <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">rentabilité.</span>
            </h3>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
              whileHover={{ y: -8 }}
              className="group p-8 rounded-[2rem] bg-slate-50 border border-slate-100 hover:border-blue-200 hover:bg-white hover:shadow-2xl hover:shadow-blue-900/10 transition-all duration-300 relative overflow-hidden"
            >
              {/* Ordinal number background */}
              <div className="absolute top-4 right-6 text-[5rem] font-black text-slate-100 group-hover:text-blue-50 transition-colors leading-none select-none pointer-events-none font-display">
                {ORDINALS[index]}
              </div>

              {/* Left border accent */}
              <div className="absolute left-0 top-8 bottom-8 w-1 bg-blue-600 rounded-r-full scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-center" />

              <div className="mb-6 w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300 relative z-10">
                <div className="w-8 h-8 flex items-center justify-center [&>*]:w-full [&>*]:h-full">
                  {service.icon}
                </div>
              </div>

              <div className="text-blue-600 font-bold text-xs mb-3 uppercase tracking-widest relative z-10">{service.benefit}</div>
              <h4 className="text-2xl font-bold text-slate-900 mb-4 font-display relative z-10">{service.title}</h4>
              <p className="text-slate-600 mb-8 leading-relaxed relative z-10">{service.description}</p>

              <ul className="space-y-3 border-t border-slate-200 pt-6 relative z-10">
                {service.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-center gap-3 text-slate-700 font-medium text-sm">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
