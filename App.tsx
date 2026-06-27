import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Eye, Briefcase, BookOpen } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProblemSection from './components/ProblemSection';
import SolutionsLibrary from './components/SolutionsLibrary';
import SectorsSection from './components/SectorsSection';
import WhatWeBuild from './components/WhatWeBuild';
import WhyUs from './components/WhyUs';
import Approach from './components/Approach';
import Blog from './components/Blog';
import FAQ from './components/FAQ';
import ProjectEstimator from './components/ProjectEstimator';
import Contact from './components/Contact';
import Footer from './components/Footer';

type TabId = 'solutions' | 'vision' | 'ressources';

const TABS = [
  { id: 'solutions', label: 'Solutions & Secteurs', icon: Sparkles },
  { id: 'vision', label: 'Notre Vision', icon: Eye },
  { id: 'ressources', label: 'Ressources & FAQ', icon: BookOpen }
] as const;

function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    // Default to dark mode as requested
    const saved = localStorage.getItem('theme');
    if (saved === 'dark' || saved === 'light') return saved;
    return 'dark';
  });

  const [activeTab, setActiveTab] = useState<TabId>('solutions');

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    (window as any).setActiveTab = (tab: TabId) => {
      setActiveTab(tab);
    };
    return () => {
      delete (window as any).setActiveTab;
    };
  }, []);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <div className="min-h-screen theme-bg selection:bg-blue-500/20 selection:text-blue-500 font-sans antialiased relative overflow-hidden">
      {/* Background glow effects for premium look */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-500/10 dark:bg-blue-600/5 blur-[120px] rounded-full pointer-events-none z-0" />
      <div className="absolute top-[60%] left-1/4 -translate-y-1/2 w-[350px] h-[350px] bg-cyan-500/5 dark:bg-cyan-500/3 blur-[100px] rounded-full pointer-events-none z-0" />
      
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar theme={theme} toggleTheme={toggleTheme} />
        
        <main className="flex-grow">
          <section id="accueil">
            <Hero />
          </section>
          
          {/* Segmented Tab Selector */}
          <div className="sticky top-[72px] z-30 w-full py-4 glass-nav border-y border-slate-200/50 dark:border-slate-800/40">
            <div className="max-w-7xl mx-auto px-6">
              <div className="flex items-center justify-center">
                <div className="flex p-1.5 bg-slate-100/80 dark:bg-slate-950/60 backdrop-blur-md rounded-2xl border border-slate-250/50 dark:border-slate-800/60 w-full md:w-auto overflow-x-auto scrollbar-none gap-1">
                  {TABS.map((tab) => {
                    const isActive = activeTab === tab.id;
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold text-xs uppercase tracking-wider whitespace-nowrap transition-all duration-300 relative ${
                          isActive
                            ? 'text-white'
                            : 'text-slate-600 dark:text-slate-450 hover:text-slate-900 dark:hover:text-white'
                        }`}
                      >
                        {isActive && (
                          <motion.div
                            layoutId="activeTabBackground"
                            className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-650 rounded-xl shadow-md shadow-blue-500/10"
                            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                          />
                        )}
                        <span className="relative z-10 flex items-center gap-2">
                          <Icon className="w-4 h-4" />
                          {tab.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Tab Contents */}
          <div className="relative">
            {/* Tab 1: Solutions & Secteurs */}
            <div className={activeTab === 'solutions' ? 'block' : 'hidden'}>
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={activeTab === 'solutions' ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4 }}
              >
                <section id="solutions" className="py-20 bg-slate-100/40 dark:bg-slate-900/10">
                  <SolutionsLibrary />
                </section>
                
                <section id="conception" className="py-20 bg-slate-100/40 dark:bg-slate-900/10">
                  <WhatWeBuild />
                </section>
                
                <section id="secteurs" className="py-20 border-y border-slate-200/50 dark:border-slate-800/40">
                  <SectorsSection />
                </section>
                
                <section id="estimation" className="py-20 bg-slate-50 dark:bg-slate-950/20 border-b border-slate-200/50 dark:border-slate-800/40">
                  <ProjectEstimator />
                </section>
              </motion.div>
            </div>

            {/* Tab 2: Notre Vision */}
            <div className={activeTab === 'vision' ? 'block' : 'hidden'}>
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={activeTab === 'vision' ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4 }}
              >
                <section id="problemes" className="py-20 border-b border-slate-200/50 dark:border-slate-800/40">
                  <ProblemSection />
                </section>
                
                <section id="pourquoi-nous" className="py-20 border-b border-slate-200/50 dark:border-slate-800/40">
                  <WhyUs />
                </section>
                
                <section id="approche" className="py-20 bg-slate-100/40 dark:bg-slate-900/10">
                  <Approach />
                </section>
              </motion.div>
            </div>



            {/* Tab 4: Ressources & FAQ */}
            <div className={activeTab === 'ressources' ? 'block' : 'hidden'}>
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={activeTab === 'ressources' ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4 }}
              >
                <section id="blog" className="py-20 bg-slate-100/40 dark:bg-slate-900/10">
                  <Blog />
                </section>
                
                <section id="faq" className="py-20 border-b border-slate-200/50 dark:border-slate-800/40">
                  <FAQ />
                </section>
              </motion.div>
            </div>
          </div>

          {/* Contact Section is always visible at the bottom */}
          <section id="contact" className="py-20 bg-slate-100/40 dark:bg-slate-900/10">
            <Contact />
          </section>
        </main>
        
        <Footer />
      </div>
    </div>
  );
}

export default App;
