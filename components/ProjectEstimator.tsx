import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ArrowRight, ArrowLeft, Briefcase, Globe, Smartphone, Calculator, Building, User, Phone, Mail, Sparkles, Send } from 'lucide-react';

// --- Options Definitions ---
const PROJECT_TYPES = [
  { id: 'web', label: 'Site Web', icon: Globe, baseMin: 3000000, baseMax: 5000000 },
  { id: 'mobile', label: 'Application Mobile', icon: Smartphone, baseMin: 8000000, baseMax: 15000000 },
  { id: 'software', label: 'Logiciel de Gestion', icon: Calculator, baseMin: 5000000, baseMax: 10000000 },
  { id: 'digital', label: 'Solution de Digitalisation', icon: Sparkles, baseMin: 4000000, baseMax: 8000000 },
  { id: 'unknown', label: 'Je ne suis pas encore sûr', icon: Briefcase, baseMin: 3000000, baseMax: 8000000 }
];

const SECTORS = [
  'Commerce', 'Hôtel', 'Restaurant', 'École', 'Clinique', 
  'Pharmacie', 'ONG', 'Entreprise de services', 'Industrie', 'Autre'
];

const FEATURES = [
  { id: 'auth', label: 'Authentification des utilisateurs', cost: 500000 },
  { id: 'dashboard', label: 'Tableau de bord', cost: 1000000 },
  { id: 'clients', label: 'Gestion des clients', cost: 800000 },
  { id: 'employees', label: 'Gestion des employés', cost: 800000 },
  { id: 'stock', label: 'Gestion des stocks', cost: 1500000 },
  { id: 'billing', label: 'Facturation', cost: 1000000 },
  { id: 'payment', label: 'Paiement Mobile Money', cost: 2000000 },
  { id: 'notifications', label: 'Notifications', cost: 500000 },
  { id: 'reports', label: 'Rapports & Statistiques', cost: 1000000 },
  { id: 'import', label: 'Import / Export Excel', cost: 500000 },
  { id: 'mobile_add', label: 'Application Mobile', cost: 5000000 },
  { id: 'admin', label: 'Espace Administrateur', cost: 1000000 },
  { id: 'other', label: 'Autre', cost: 0 }
];

const SIZES = [
  { id: 'small', label: 'Petit projet', multiplier: 1, weeksMin: 2, weeksMax: 4 },
  { id: 'medium', label: 'Projet moyen', multiplier: 1.5, weeksMin: 5, weeksMax: 8 },
  { id: 'large', label: 'Projet important', multiplier: 2.5, weeksMin: 10, weeksMax: 16 },
  { id: 'unknown', label: 'Je ne sais pas', multiplier: 1.2, weeksMin: 4, weeksMax: 8 }
];

const TIMELINES = [
  { id: 'asap', label: 'Le plus rapidement possible', urgencyMultiplier: 1.3 },
  { id: '1-2', label: '1 à 2 mois', urgencyMultiplier: 1.1 },
  { id: '3-6', label: '3 à 6 mois', urgencyMultiplier: 1.0 },
  { id: '6+', label: 'Plus de 6 mois', urgencyMultiplier: 0.9 }
];

// --- Types ---
interface FormData {
  type: string;
  sector: string;
  features: string[];
  size: string;
  timeline: string;
  contact: {
    name: string;
    company: string;
    phone: string;
    email: string;
  };
}

const ProjectEstimator: React.FC = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    type: '',
    sector: '',
    features: [],
    size: '',
    timeline: '',
    contact: { name: '', company: '', phone: '', email: '' }
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<{ min: number, max: number, weeksMin: number, weeksMax: number, complexity: string } | null>(null);

  const totalSteps = 7; // Steps 1-6 are questions/form, Step 7 is result

  const handleNext = () => {
    if (step < totalSteps - 1) {
      setStep(prev => prev + 1);
    } else if (step === totalSteps - 1) {
      calculateEstimate();
    }
  };

  const handlePrev = () => {
    if (step > 1) setStep(prev => prev - 1);
  };

  const canProceed = () => {
    switch (step) {
      case 1: return formData.type !== '';
      case 2: return formData.sector !== '';
      case 3: return true; // Features are optional
      case 4: return formData.size !== '';
      case 5: return formData.timeline !== '';
      case 6: return formData.contact.name !== '' && formData.contact.email !== '';
      default: return true;
    }
  };

  const formatPrice = (price: number) => {
    return price.toLocaleString('fr-FR') + ' GNF';
  };

  const calculateEstimate = () => {
    setIsSubmitting(true);
    
    // Simulate network request for realism
    setTimeout(() => {
      let min = 0;
      let max = 0;
      let weeksMin = 2;
      let weeksMax = 4;

      // Base price from Type
      const typeOption = PROJECT_TYPES.find(t => t.id === formData.type) || PROJECT_TYPES[0];
      min += typeOption.baseMin;
      max += typeOption.baseMax;

      // Add Features cost
      const featuresCost = formData.features.reduce((acc, featId) => {
        const feat = FEATURES.find(f => f.id === featId);
        return acc + (feat ? feat.cost : 0);
      }, 0);
      min += featuresCost * 0.8; // bulk discount for min
      max += featuresCost * 1.2;

      // Apply Size Multiplier & Timeline
      const sizeOption = SIZES.find(s => s.id === formData.size) || SIZES[1];
      min = min * sizeOption.multiplier;
      max = max * sizeOption.multiplier;
      weeksMin = sizeOption.weeksMin;
      weeksMax = sizeOption.weeksMax;

      // Add feature impact on timeline
      const extraWeeks = Math.floor(formData.features.length / 3);
      weeksMin += extraWeeks;
      weeksMax += Math.floor(extraWeeks * 1.5);

      // Apply Urgency Multiplier
      const timelineOption = TIMELINES.find(t => t.id === formData.timeline) || TIMELINES[2];
      min = min * timelineOption.urgencyMultiplier;
      max = max * timelineOption.urgencyMultiplier;

      // Complexity
      let complexity = 'Faible';
      if (formData.features.length > 8 || formData.size === 'large') complexity = 'Élevé';
      else if (formData.features.length > 4 || formData.size === 'medium') complexity = 'Moyen';

      setResult({ min, max, weeksMin, weeksMax, complexity });
      setIsSubmitting(false);
      setStep(7);
    }, 1500);
  };

  const submitFinalQuote = () => {
    alert("Merci ! Votre demande a été enregistrée avec succès. Un conseiller va vous recontacter avec un devis détaillé.");
    // Reset or redirect
    setStep(1);
    setFormData({
      type: '', sector: '', features: [], size: '', timeline: '',
      contact: { name: '', company: '', phone: '', email: '' }
    });
  };

  const variants = {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 }
  };

  return (
    <div className="max-w-4xl mx-auto px-6">
      <div className="text-center mb-10">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600 dark:text-cyan-400">
          Estimateur de Projet
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-3 mb-4 font-display">
          Estimez votre projet en 1 minute
        </h2>
        <p className="text-slate-600 dark:text-slate-450 text-sm sm:text-base">
          Répondez à quelques questions pour obtenir une estimation gratuite et immédiate.
        </p>
      </div>

      <div className="glass-card border border-slate-200/50 dark:border-slate-800/50 rounded-3xl p-6 sm:p-10 relative overflow-hidden">
        {/* Progress Bar */}
        {step < 7 && (
          <div className="mb-8">
            <div className="flex justify-between text-xs font-bold text-slate-500 mb-2">
              <span>Étape {step} sur 6</span>
              <span>{Math.round((step / 6) * 100)}%</span>
            </div>
            <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-gradient-to-r from-blue-500 to-cyan-400"
                initial={{ width: `${((step - 1) / 6) * 100}%` }}
                animate={{ width: `${(step / 6) * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>
        )}

        <div className="min-h-[400px] flex flex-col">
          <AnimatePresence mode="wait">
            {/* --- STEP 1: TYPE --- */}
            {step === 1 && (
              <motion.div key="step1" variants={variants} initial="initial" animate="animate" exit="exit" className="flex-grow">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Quel type de projet souhaitez-vous réaliser ?</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {PROJECT_TYPES.map(type => {
                    const Icon = type.icon;
                    const isSelected = formData.type === type.id;
                    return (
                      <button
                        key={type.id}
                        onClick={() => setFormData(prev => ({ ...prev, type: type.id }))}
                        className={`flex items-center gap-4 p-4 rounded-2xl border text-left transition-all duration-200 ${
                          isSelected 
                            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 shadow-md shadow-blue-500/10' 
                            : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-white/50 dark:bg-slate-900/50'
                        }`}
                      >
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                          isSelected ? 'bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                        }`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className={`font-semibold ${isSelected ? 'text-blue-700 dark:text-blue-300' : 'text-slate-700 dark:text-slate-300'}`}>
                          {type.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* --- STEP 2: SECTOR --- */}
            {step === 2 && (
              <motion.div key="step2" variants={variants} initial="initial" animate="animate" exit="exit" className="flex-grow">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Dans quel secteur d'activité opérez-vous ?</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {SECTORS.map(sector => {
                    const isSelected = formData.sector === sector;
                    return (
                      <button
                        key={sector}
                        onClick={() => setFormData(prev => ({ ...prev, sector }))}
                        className={`py-3 px-4 rounded-xl border text-sm font-semibold transition-all duration-200 ${
                          isSelected 
                            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 shadow-sm' 
                            : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 text-slate-600 dark:text-slate-400 bg-white/50 dark:bg-slate-900/50'
                        }`}
                      >
                        {sector}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* --- STEP 3: FEATURES --- */}
            {step === 3 && (
              <motion.div key="step3" variants={variants} initial="initial" animate="animate" exit="exit" className="flex-grow">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Quelles fonctionnalités sont nécessaires ?</h3>
                <p className="text-xs text-slate-500 mb-6">Sélectionnez toutes les options qui s'appliquent.</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {FEATURES.map(feat => {
                    const isSelected = formData.features.includes(feat.id);
                    return (
                      <button
                        key={feat.id}
                        onClick={() => {
                          setFormData(prev => {
                            const features = isSelected 
                              ? prev.features.filter(f => f !== feat.id)
                              : [...prev.features, feat.id];
                            return { ...prev, features };
                          });
                        }}
                        className={`flex items-center gap-3 p-3 rounded-xl border text-left transition-all duration-200 ${
                          isSelected 
                            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                            : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-white/50 dark:bg-slate-900/50'
                        }`}
                      >
                        <div className={`w-5 h-5 rounded flex items-center justify-center shrink-0 border ${
                          isSelected ? 'bg-blue-500 border-blue-500 text-white' : 'border-slate-300 dark:border-slate-600'
                        }`}>
                          {isSelected && <Check className="w-3.5 h-3.5" />}
                        </div>
                        <span className={`text-sm font-semibold ${isSelected ? 'text-blue-700 dark:text-blue-300' : 'text-slate-600 dark:text-slate-400'}`}>
                          {feat.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* --- STEP 4: SIZE --- */}
            {step === 4 && (
              <motion.div key="step4" variants={variants} initial="initial" animate="animate" exit="exit" className="flex-grow">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Comment évaluez-vous la taille de votre projet ?</h3>
                <div className="space-y-3">
                  {SIZES.map(size => {
                    const isSelected = formData.size === size.id;
                    return (
                      <button
                        key={size.id}
                        onClick={() => setFormData(prev => ({ ...prev, size: size.id }))}
                        className={`w-full flex items-center justify-between p-4 rounded-xl border text-left transition-all duration-200 ${
                          isSelected 
                            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 shadow-sm' 
                            : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-white/50 dark:bg-slate-900/50'
                        }`}
                      >
                        <span className={`font-semibold ${isSelected ? 'text-blue-700 dark:text-blue-300' : 'text-slate-700 dark:text-slate-300'}`}>
                          {size.label}
                        </span>
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                          isSelected ? 'border-blue-500' : 'border-slate-300 dark:border-slate-600'
                        }`}>
                          {isSelected && <div className="w-2.5 h-2.5 bg-blue-500 rounded-full" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* --- STEP 5: TIMELINE --- */}
            {step === 5 && (
              <motion.div key="step5" variants={variants} initial="initial" animate="animate" exit="exit" className="flex-grow">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Quel est votre délai de livraison souhaité ?</h3>
                <div className="space-y-3">
                  {TIMELINES.map(time => {
                    const isSelected = formData.timeline === time.id;
                    return (
                      <button
                        key={time.id}
                        onClick={() => setFormData(prev => ({ ...prev, timeline: time.id }))}
                        className={`w-full flex items-center justify-between p-4 rounded-xl border text-left transition-all duration-200 ${
                          isSelected 
                            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 shadow-sm' 
                            : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-white/50 dark:bg-slate-900/50'
                        }`}
                      >
                        <span className={`font-semibold ${isSelected ? 'text-blue-700 dark:text-blue-300' : 'text-slate-700 dark:text-slate-300'}`}>
                          {time.label}
                        </span>
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                          isSelected ? 'border-blue-500' : 'border-slate-300 dark:border-slate-600'
                        }`}>
                          {isSelected && <div className="w-2.5 h-2.5 bg-blue-500 rounded-full" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* --- STEP 6: CONTACT --- */}
            {step === 6 && (
              <motion.div key="step6" variants={variants} initial="initial" animate="animate" exit="exit" className="flex-grow">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Où devons-nous envoyer l'estimation ?</h3>
                <p className="text-xs text-slate-500 mb-6">Vos informations restent strictement confidentielles.</p>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5 uppercase">Nom complet *</label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input 
                          type="text" 
                          value={formData.contact.name}
                          onChange={e => setFormData(p => ({ ...p, contact: { ...p.contact, name: e.target.value } }))}
                          className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:text-white"
                          placeholder="Jean Dupont"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5 uppercase">Entreprise</label>
                      <div className="relative">
                        <Building className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input 
                          type="text" 
                          value={formData.contact.company}
                          onChange={e => setFormData(p => ({ ...p, contact: { ...p.contact, company: e.target.value } }))}
                          className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:text-white"
                          placeholder="Nom de l'entreprise"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5 uppercase">Téléphone</label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input 
                          type="tel" 
                          value={formData.contact.phone}
                          onChange={e => setFormData(p => ({ ...p, contact: { ...p.contact, phone: e.target.value } }))}
                          className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:text-white"
                          placeholder="+224 6XX XX XX XX"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5 uppercase">Email *</label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input 
                          type="email" 
                          value={formData.contact.email}
                          onChange={e => setFormData(p => ({ ...p, contact: { ...p.contact, email: e.target.value } }))}
                          className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:text-white"
                          placeholder="jean@exemple.com"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* --- STEP 7: RESULT --- */}
            {step === 7 && result && (
              <motion.div key="step7" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex-grow flex flex-col items-center justify-center py-4">
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg shadow-emerald-500/30">
                  <Check className="w-8 h-8 font-bold" />
                </div>
                <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-2 text-center font-display">
                  Estimation calculée avec succès !
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 text-center max-w-md mb-8">
                  Merci {formData.contact.name}. Voici une première estimation indicative pour votre projet.
                </p>

                <div className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 mb-6">
                  <div className="space-y-6">
                    <div>
                      <span className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Budget Estimatif</span>
                      <span className="block text-2xl sm:text-3xl font-black text-blue-600 dark:text-cyan-400">
                        Entre {formatPrice(result.min)} et {formatPrice(result.max)}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 pt-6 border-t border-slate-200 dark:border-slate-800">
                      <div>
                        <span className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Délai Estimatif</span>
                        <span className="block text-lg font-bold text-slate-900 dark:text-white">
                          {result.weeksMin} à {result.weeksMax} semaines
                        </span>
                      </div>
                      <div>
                        <span className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Complexité</span>
                        <span className="block text-lg font-bold text-slate-900 dark:text-white">
                          {result.complexity}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-900/30 p-4 rounded-xl text-center mb-8">
                  <p className="text-xs text-amber-800 dark:text-amber-300 font-medium">
                    ⚠️ Cette estimation est donnée à titre purement indicatif. Un devis détaillé et définitif sera établi après une analyse approfondie de votre cahier des charges.
                  </p>
                </div>

                <button
                  onClick={submitFinalQuote}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl font-bold text-sm uppercase tracking-wider shadow-lg shadow-blue-500/20 active:scale-95 transition-all"
                >
                  <Send className="w-4 h-4" />
                  Recevoir mon devis personnalisé
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer Navigation Buttons */}
        {step < 7 && (
          <div className="mt-8 pt-6 border-t border-slate-200/50 dark:border-slate-800/50 flex items-center justify-between">
            <button
              onClick={handlePrev}
              disabled={step === 1 || isSubmitting}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-colors ${
                step === 1 || isSubmitting
                  ? 'opacity-0 pointer-events-none'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
              Retour
            </button>
            
            <button
              onClick={handleNext}
              disabled={!canProceed() || isSubmitting}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-sm transition-all duration-300 ${
                !canProceed()
                  ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-600 cursor-not-allowed'
                  : 'bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-500/20 active:scale-95'
              }`}
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Calcul en cours...
                </>
              ) : step === 6 ? (
                <>
                  Obtenir mon estimation
                  <Sparkles className="w-4 h-4" />
                </>
              ) : (
                <>
                  Continuer
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectEstimator;
