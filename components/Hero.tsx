import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, CheckCircle2, ChevronRight, HelpCircle, Activity, LayoutGrid, Calendar, Layers } from 'lucide-react';
import { COMPANY_INFO } from '../constants';

const AnimatedCounter: React.FC<{ target: number; duration?: number; suffix?: string }> = ({ target, duration = 1.5, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = target;
    const totalMiliseconds = duration * 1000;
    const stepTime = Math.max(Math.floor(totalMiliseconds / end), 15);
    
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= end) {
        clearInterval(timer);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, target, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
};

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Background Dot Pattern */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.05]"
        style={{ backgroundImage: 'radial-gradient(circle, #2563eb 1.5px, transparent 1.5px)', backgroundSize: '24px 24px' }}
      />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Tagline Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-blue-500/10 dark:bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider mb-6"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-500"></span>
              </span>
              Transformation Digitale Guinée
            </motion.div>

            {/* Main Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-6xl font-extrabold text-slate-900 dark:text-white leading-[1.1] mb-6 tracking-tight font-display"
            >
              Digitalisez votre entreprise avec des solutions <span className="text-gradient">sur mesure.</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-slate-600 dark:text-slate-350 leading-relaxed mb-8 max-w-xl"
            >
              Nous concevons des sites web, des applications mobiles et des logiciels de gestion qui simplifient les opérations quotidiennes des entreprises et améliorent leur performance.
            </motion.p>

            {/* Badges Grid */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="grid grid-cols-2 gap-3 mb-8 w-full max-w-md"
            >
              {[
                "Solution sur mesure",
                "Développement moderne",
                "Maintenance assurée",
                "Support technique réactif"
              ].map((badge, idx) => (
                <div key={idx} className="flex items-center gap-2 text-slate-700 dark:text-slate-300 text-xs font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  {badge}
                </div>
              ))}
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-4 w-full sm:w-auto mb-12"
            >
              <a
                href="#contact"
                className="flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl font-bold text-sm tracking-wider uppercase transition-all duration-300 shadow-lg shadow-blue-500/20 active:scale-95 w-full sm:w-auto"
              >
                Demander un devis
              </a>
              <a
                href="#solutions"
                className="flex items-center justify-center gap-2 px-6 py-3.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-xl font-bold text-sm tracking-wider uppercase border border-slate-200 dark:border-slate-800 transition-all duration-300 active:scale-95 w-full sm:w-auto"
              >
                Découvrir nos solutions
              </a>
            </motion.div>

            {/* Statistics */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="grid grid-cols-4 gap-6 border-t border-slate-200/60 dark:border-slate-800/60 pt-8 w-full"
            >
              {[
                { target: 98, suffix: "%", label: "Satisfaction" },
                { target: 150, suffix: "+", label: "Processus Auto" },
                { target: 2, suffix: "x", label: "Productivité" },
                { target: 24, suffix: "/7", label: "Support" }
              ].map((stat, idx) => (
                <div key={idx} className="flex flex-col">
                  <span className="text-2xl sm:text-3xl font-extrabold text-blue-600 dark:text-cyan-400">
                    {stat.target === 24 ? (
                      <span>24/7</span>
                    ) : (
                      <AnimatedCounter target={stat.target} suffix={stat.suffix} />
                    )}
                  </span>
                  <span className="text-[10px] sm:text-xs text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider mt-1">
                    {stat.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Premium SVG Mockup Dashboard */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            
            {/* Background Light Orbs */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-full blur-[80px] opacity-20 pointer-events-none" />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative w-full max-w-[480px] pointer-events-none select-none"
            >
              <svg 
                viewBox="0 0 500 420" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg" 
                className="w-full h-auto drop-shadow-2xl filter"
              >
                {/* 1. LAPTOP SCREEN BACKGROUND FRAME */}
                <rect x="20" y="20" width="460" height="300" rx="16" className="fill-slate-100 dark:fill-slate-900 stroke-slate-200 dark:stroke-slate-800" strokeWidth="2" />
                <rect x="25" y="25" width="450" height="290" rx="12" className="fill-white dark:fill-slate-950" />
                
                {/* Laptop Header Bar */}
                <rect x="25" y="25" width="450" height="30" rx="0" className="fill-slate-50 dark:fill-slate-900 border-b border-slate-200 dark:border-slate-800" />
                <circle cx="45" cy="40" r="4" fill="#FF5F56" />
                <circle cx="57" cy="40" r="4" fill="#FFBD2E" />
                <circle cx="69" cy="40" r="4" fill="#27C93F" />
                
                <rect x="180" y="32" width="140" height="16" rx="8" className="fill-slate-200/50 dark:fill-slate-800/50" />
                <circle cx="450" cy="40" r="6" className="fill-slate-200 dark:fill-slate-800" />
                
                {/* Laptop Content Area: Dashboard */}
                {/* Sidebar */}
                <rect x="25" y="55" width="80" height="260" rx="0" className="fill-slate-50/50 dark:fill-slate-900/30" />
                <rect x="35" y="70" width="60" height="12" rx="4" className="fill-blue-500/20" />
                <rect x="35" y="95" width="60" height="8" rx="4" className="fill-slate-200 dark:fill-slate-800" />
                <rect x="35" y="115" width="60" height="8" rx="4" className="fill-slate-200 dark:fill-slate-800" />
                <rect x="35" y="135" width="60" height="8" rx="4" className="fill-slate-200 dark:fill-slate-800" />
                <rect x="35" y="155" width="60" height="8" rx="4" className="fill-slate-200 dark:fill-slate-800" />
                
                {/* Dashboard Main Cards */}
                <rect x="120" y="70" width="105" height="50" rx="10" className="fill-white dark:fill-slate-900 stroke-slate-100 dark:stroke-slate-800" strokeWidth="1.5" />
                <rect x="132" y="82" width="40" height="6" rx="3" className="fill-slate-450 dark:fill-slate-400" />
                <rect x="132" y="94" width="70" height="14" rx="4" className="fill-blue-600/10 dark:fill-blue-400/10" />
                
                <rect x="235" y="70" width="105" height="50" rx="10" className="fill-white dark:fill-slate-900 stroke-slate-100 dark:stroke-slate-800" strokeWidth="1.5" />
                <rect x="247" y="82" width="40" height="6" rx="3" className="fill-slate-450 dark:fill-slate-400" />
                <rect x="247" y="94" width="60" height="14" rx="4" className="fill-emerald-500/10 dark:fill-emerald-400/10" />

                <rect x="350" y="70" width="110" height="50" rx="10" className="fill-white dark:fill-slate-900 stroke-slate-100 dark:stroke-slate-800" strokeWidth="1.5" />
                <rect x="362" y="82" width="40" height="6" rx="3" className="fill-slate-450 dark:fill-slate-400" />
                <rect x="362" y="94" width="80" height="14" rx="4" className="fill-cyan-500/10 dark:fill-cyan-400/10" />

                {/* Dashboard Line Chart Card */}
                <rect x="120" y="132" width="340" height="168" rx="12" className="fill-white dark:fill-slate-900 stroke-slate-100 dark:stroke-slate-800" strokeWidth="1.5" />
                <rect x="135" y="148" width="100" height="8" rx="4" className="fill-slate-200 dark:fill-slate-800" />
                <rect x="135" y="162" width="60" height="12" rx="4" className="fill-blue-500/10" />

                {/* Grid Lines inside Chart */}
                <line x1="135" y1="210" x2="440" y2="210" className="stroke-slate-100 dark:stroke-slate-800/50" strokeWidth="1" />
                <line x1="135" y1="240" x2="440" y2="240" className="stroke-slate-100 dark:stroke-slate-800/50" strokeWidth="1" />
                <line x1="135" y1="270" x2="440" y2="270" className="stroke-slate-100 dark:stroke-slate-800/50" strokeWidth="1" />

                {/* Chart Path Line */}
                <path d="M 135 255 Q 180 230 220 190 T 300 235 T 380 170 T 440 185" fill="none" stroke="url(#paint0_linear_hero)" strokeWidth="3.5" strokeLinecap="round" />
                
                {/* Laptop Stand Base */}
                <path d="M120 310 L380 310 L400 325 L100 325 Z" className="fill-slate-350 dark:fill-slate-800" />
                <rect x="180" y="325" width="140" height="4" rx="2" className="fill-slate-400 dark:fill-slate-700" />
                
                {/* 2. OVERLAPPING FLOATING MOBILE APP */}
                <g filter="url(#filter_mobile_shadow)">
                  <rect x="330" y="160" width="130" height="230" rx="20" className="fill-slate-100 dark:fill-slate-900 stroke-slate-250 dark:stroke-slate-850" strokeWidth="3" />
                  <rect x="334" y="164" width="122" height="222" rx="17" className="fill-white dark:fill-slate-950" />
                  
                  {/* Mobile Screen Details */}
                  <rect x="375" y="170" width="40" height="8" rx="4" className="fill-slate-200 dark:fill-slate-800" />
                  
                  {/* Circle Chart */}
                  <circle cx="395" cy="225" r="30" className="stroke-slate-100 dark:stroke-slate-800" strokeWidth="6" fill="none" />
                  <circle cx="395" cy="225" r="30" className="stroke-blue-600 dark:stroke-cyan-400" strokeWidth="6" strokeDasharray="188" strokeDashoffset="50" strokeLinecap="round" fill="none" />
                  <circle cx="395" cy="225" r="12" className="fill-slate-50 dark:fill-slate-900" />
                  
                  {/* Mobile List Items */}
                  <rect x="345" y="280" width="100" height="24" rx="6" className="fill-slate-50 dark:fill-slate-900 stroke-slate-100 dark:stroke-slate-800" strokeWidth="1" />
                  <circle cx="357" cy="292" r="5" className="fill-emerald-500" />
                  <rect x="370" y="288" width="50" height="8" rx="2" className="fill-slate-200 dark:fill-slate-800" />

                  <rect x="345" y="310" width="100" height="24" rx="6" className="fill-slate-50 dark:fill-slate-900 stroke-slate-100 dark:stroke-slate-800" strokeWidth="1" />
                  <circle cx="357" cy="322" r="5" className="fill-blue-500" />
                  <rect x="370" y="318" width="60" height="8" rx="2" className="fill-slate-200 dark:fill-slate-800" />

                  <rect x="345" y="340" width="100" height="24" rx="6" className="fill-slate-50 dark:fill-slate-900 stroke-slate-100 dark:stroke-slate-800" strokeWidth="1" />
                  <circle cx="357" cy="352" r="5" className="fill-amber-500" />
                  <rect x="370" y="348" width="45" height="8" rx="2" className="fill-slate-200 dark:fill-slate-800" />
                </g>

                {/* 3. FLOATING COMPONENT CARDS */}
                <g filter="url(#filter_card_shadow)" className="animate-bounce" style={{ animationDuration: '6s' }}>
                  <rect x="40" y="160" width="150" height="54" rx="12" className="fill-white/90 dark:fill-slate-900/90 stroke-slate-100 dark:stroke-slate-800/80" strokeWidth="1" />
                  <circle cx="62" cy="187" r="12" className="fill-emerald-500/10" />
                  <path d="M57 187 L60 190 L67 183" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  <rect x="84" y="177" width="86" height="8" rx="4" className="fill-slate-700 dark:fill-slate-200" />
                  <rect x="84" y="190" width="50" height="6" rx="3" className="fill-emerald-500 dark:fill-emerald-400" />
                </g>

                <g filter="url(#filter_card_shadow2)" className="animate-bounce" style={{ animationDuration: '8s', animationDelay: '1s' }}>
                  <rect x="30" y="240" width="160" height="60" rx="12" className="fill-white/95 dark:fill-slate-900/95 stroke-slate-100 dark:stroke-slate-800/80" strokeWidth="1" />
                  <circle cx="55" cy="270" r="15" className="fill-blue-500/10" />
                  <path d="M51 270 Q55 264 59 270" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" />
                  <rect x="80" y="260" width="90" height="8" rx="4" className="fill-slate-700 dark:fill-slate-200" />
                  <rect x="80" y="272" width="70" height="6" rx="3" className="fill-blue-500 dark:fill-blue-400" />
                </g>

                {/* Definitions */}
                <defs>
                  <linearGradient id="paint0_linear_hero" x1="135" y1="200" x2="440" y2="200" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#2563eb" />
                    <stop offset="0.5" stopColor="#4f46e5" />
                    <stop offset="1" stopColor="#06b6d4" />
                  </linearGradient>
                  
                  <filter id="filter_mobile_shadow" x="315" y="148" width="160" height="260" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                    <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#090D1A" floodOpacity="0.12" />
                  </filter>
                  
                  <filter id="filter_card_shadow" x="25" y="150" width="180" height="84" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                    <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#090D1A" floodOpacity="0.08" />
                  </filter>

                  <filter id="filter_card_shadow2" x="15" y="230" width="190" height="90" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                    <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#090D1A" floodOpacity="0.08" />
                  </filter>
                </defs>
              </svg>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
