import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, ArrowRight, BookOpen, X } from 'lucide-react';
import { BLOG_ARTICLES } from '../constants';
import { BlogArticle } from '../types';

const Blog: React.FC = () => {
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(null);

  return (
    <div className="max-w-7xl mx-auto px-6">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600 dark:text-cyan-400">
          Ressources & Conseils
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white mt-3 mb-6 tracking-tight font-display">
          Notre Blog d'Entreprise
        </h2>
        <p className="text-slate-600 dark:text-slate-450 text-base sm:text-lg">
          Découvrez nos analyses, guides pratiques et conseils pour réussir la transition numérique de votre organisation en Guinée.
        </p>
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {BLOG_ARTICLES.map((art) => (
          <motion.article
            key={art.id}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="group flex flex-col glass-card border border-slate-200/50 dark:border-slate-800/40 relative overflow-hidden"
          >
            {/* Cover Image */}
            <div className="h-48 relative overflow-hidden bg-slate-100 dark:bg-slate-950">
              <img
                src={art.image}
                alt={art.title}
                className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent opacity-40" />
              <div className="absolute top-4 left-4 bg-blue-600 text-white text-[9px] font-black px-2.5 py-1 rounded-md uppercase tracking-wider">
                {art.category}
              </div>
            </div>

            {/* Content info */}
            <div className="p-6 flex flex-col justify-between flex-grow text-left">
              <div>
                {/* Meta details */}
                <div className="flex items-center gap-4 text-[10px] font-semibold text-slate-400 dark:text-slate-500 mb-3">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {art.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {art.readTime}
                  </span>
                </div>

                {/* Title & Excerpt */}
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 line-clamp-2 tracking-tight group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors duration-200">
                  {art.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-6 line-clamp-3">
                  {art.excerpt}
                </p>
              </div>

              {/* Read button */}
              <button
                onClick={() => setSelectedArticle(art)}
                className="flex items-center gap-1 text-xs font-bold text-blue-600 dark:text-cyan-400 hover:text-blue-700 dark:hover:text-cyan-300 group-hover:gap-2 transition-all mt-auto self-start"
              >
                Lire l'article
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Article Reading Modal */}
      <AnimatePresence>
        {selectedArticle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedArticle(null)}
              className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              className="relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl w-full max-w-2xl max-h-[85vh] overflow-y-auto shadow-2xl flex flex-col z-10 text-left"
            >
              <div className="h-2 w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500" />
              
              {/* Header with image background or cover */}
              <div className="relative h-60 w-full overflow-hidden shrink-0">
                <img
                  src={selectedArticle.image}
                  alt={selectedArticle.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="absolute top-4 right-4 p-1.5 rounded-lg bg-slate-900/80 hover:bg-slate-900 text-white backdrop-blur-sm transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="absolute bottom-6 left-6 right-6">
                  <span className="bg-blue-600 text-white text-[9px] font-black px-2.5 py-1 rounded-md uppercase tracking-wider">
                    {selectedArticle.category}
                  </span>
                  <h3 className="text-lg sm:text-2xl font-extrabold text-white mt-3 leading-tight drop-shadow-md font-display">
                    {selectedArticle.title}
                  </h3>
                </div>
              </div>

              {/* Meta details */}
              <div className="px-6 py-4 bg-slate-50 dark:bg-slate-950/40 border-b border-slate-200/50 dark:border-slate-800/60 flex items-center gap-6 text-xs text-slate-400 dark:text-slate-500 font-semibold shrink-0">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" />
                  Publié le {selectedArticle.date}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4" />
                  {selectedArticle.readTime}
                </span>
              </div>

              {/* Scrollable Content Body */}
              <div className="p-6 sm:p-8 overflow-y-auto space-y-4 text-slate-650 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                {selectedArticle.content.split('\n\n').map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
                
                <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800/50 text-xs text-slate-450 flex items-center justify-between">
                  <span className="font-bold">SADIMA Guinée — Rédaction B2B</span>
                  <a href="#contact" onClick={() => setSelectedArticle(null)} className="text-blue-600 dark:text-cyan-400 hover:underline font-bold">
                    Demander une consultation gratuite &rarr;
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Blog;
