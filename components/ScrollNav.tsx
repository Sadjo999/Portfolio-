import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

const SECTIONS = [
    { id: 'hero', label: 'Accueil' },
    { id: 'expertise', label: 'Expertise' },
    { id: 'services', label: 'Services' },
    { id: 'projets', label: 'Résultats' },
    { id: 'pourquoi', label: 'Vision' },
    { id: 'contact', label: 'Contact' },
];

const ScrollNav: React.FC = () => {
    const [activeSection, setActiveSection] = useState('hero');
    const [scrollProgress, setScrollProgress] = useState(0);
    const [showBackToTop, setShowBackToTop] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
            const progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
            setScrollProgress(progress);
            setShowBackToTop(window.scrollY > 400);

            // Find active section
            let current = 'hero';
            for (const section of SECTIONS) {
                const el = document.getElementById(section.id);
                if (el) {
                    const rect = el.getBoundingClientRect();
                    if (rect.top <= 120) current = section.id;
                }
            }
            setActiveSection(current);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollTo = (id: string) => {
        if (id === 'hero') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
            const el = document.getElementById(id);
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <>
            {/* Progress Bar at Top */}
            <div className="fixed top-0 left-0 right-0 z-[100] h-0.5 bg-slate-100">
                <motion.div
                    className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-blue-600 origin-left"
                    style={{ scaleX: scrollProgress / 100 }}
                />
            </div>

            {/* Side dots navigation — desktop only */}
            <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 hidden xl:flex flex-col gap-3 items-center">
                {SECTIONS.map((section) => (
                    <button
                        key={section.id}
                        onClick={() => scrollTo(section.id)}
                        title={section.label}
                        className="group flex items-center gap-2 justify-end"
                    >
                        <span
                            className={`text-[10px] font-bold uppercase tracking-widest transition-all duration-300 opacity-0 group-hover:opacity-100 ${activeSection === section.id ? 'text-blue-600 opacity-100' : 'text-slate-400'
                                }`}
                        >
                            {section.label}
                        </span>
                        <span
                            className={`block rounded-full transition-all duration-300 ${activeSection === section.id
                                    ? 'w-3 h-3 bg-blue-600 shadow-md shadow-blue-400/50'
                                    : 'w-2 h-2 bg-slate-300 group-hover:bg-blue-400'
                                }`}
                        />
                    </button>
                ))}
            </div>

            {/* Back to top button */}
            <AnimatePresence>
                {showBackToTop && (
                    <motion.button
                        initial={{ opacity: 0, scale: 0.5, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.5, y: 20 }}
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                        className="fixed bottom-8 right-6 z-50 w-12 h-12 bg-slate-900 text-white rounded-2xl flex items-center justify-center shadow-xl shadow-slate-900/30 hover:bg-blue-600 transition-colors active:scale-95 group"
                        title="Retour en haut"
                    >
                        <ArrowUp className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform" />
                    </motion.button>
                )}
            </AnimatePresence>
        </>
    );
};

export default ScrollNav;
