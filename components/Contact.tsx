import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MessageSquare, Send, CheckCircle, ChevronRight } from 'lucide-react';
import { COMPANY_INFO, SECTORS } from '../constants';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    sector: '',
    description: '',
    budget: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const budgets = [
    { value: 'pme-small', label: "Moins de 10 000 000 GNF" },
    { value: 'pme-medium', label: "10 000 000 - 30 000 000 GNF" },
    { value: 'pme-large', label: "30 000 000 - 80 000 000 GNF" },
    { value: 'enterprise', label: "Plus de 80 000 000 GNF" }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API Submission
    setIsSubmitted(true);
    
    // In a real environment, we'd send this to an API. As a fallback, we construct a mailto
    const subject = `Demande de Devis - ${formData.company} (${formData.name})`;
    const body = `Nom: ${formData.name}%0D%0AEntreprise: ${formData.company}%0D%0ATéléphone: ${formData.phone}%0D%0AEmail: ${formData.email}%0D%0ASecteur d'activité: ${formData.sector}%0D%0ABudget estimé: ${formData.budget}%0D%0ADescription du Projet:%0D%0A${formData.description}`;
    
    console.log("Form submitted successfully:", formData);
    // Open email client after 1.5 seconds delay so the user sees the success state first
    setTimeout(() => {
      window.location.href = `mailto:${COMPANY_INFO.email}?subject=${subject}&body=${body}`;
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-6">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600 dark:text-cyan-400">
          Obtenir une étude de cadrage
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white mt-3 mb-6 tracking-tight font-display">
          Concevons votre solution
        </h2>
        <p className="text-slate-600 dark:text-slate-450 text-base sm:text-lg">
          Prêt à digitaliser vos processus ? Remplissez le formulaire ci-dessous. Notre équipe technique analysera vos besoins et vous recontactera sous 24 heures.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-12 items-stretch max-w-6xl mx-auto">
        
        {/* Left Column: Direct info & Custom Localized SVG Map */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 sm:p-10 bg-slate-900 dark:bg-slate-900/60 border border-slate-800 text-white rounded-3xl relative overflow-hidden flex flex-col justify-between h-full"
          >
            {/* Ambient Background Glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-[80px] pointer-events-none" />

            <div className="relative z-10 text-left">
              <h3 className="text-xl sm:text-2xl font-extrabold mb-8 tracking-tight font-display">
                Informations directes
              </h3>

              <div className="space-y-6">
                {/* Email link */}
                <a 
                  href={`mailto:${COMPANY_INFO.email}`} 
                  className="flex items-start gap-4 group hover:bg-white/5 p-3 rounded-2xl transition-colors duration-250"
                >
                  <div className="w-11 h-11 bg-blue-600/20 rounded-xl flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-200 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Email Commercial</span>
                    <span className="text-sm font-semibold break-all">{COMPANY_INFO.email}</span>
                  </div>
                </a>

                {/* WhatsApp Link */}
                <a 
                  href={COMPANY_INFO.whatsapp} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-start gap-4 group hover:bg-white/5 p-3 rounded-2xl transition-colors duration-250"
                >
                  <div className="w-11 h-11 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white transition-colors duration-200 shrink-0">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">WhatsApp Direct</span>
                    <span className="text-sm font-semibold">{COMPANY_INFO.phone}</span>
                  </div>
                </a>

                {/* Call Link */}
                <a 
                  href={`tel:${COMPANY_INFO.phone}`} 
                  className="flex items-start gap-4 group hover:bg-white/5 p-3 rounded-2xl transition-colors duration-250"
                >
                  <div className="w-11 h-11 bg-cyan-500/10 rounded-xl flex items-center justify-center text-cyan-400 group-hover:bg-cyan-500 group-hover:text-white transition-colors duration-200 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Service Téléphonique</span>
                    <span className="text-sm font-semibold">{COMPANY_INFO.phone}</span>
                  </div>
                </a>
              </div>
            </div>

            {/* Custom Conakry Pulsing Location Map */}
            <div className="relative z-10 mt-10 p-4 border border-slate-800 bg-slate-950/80 rounded-2xl text-left overflow-hidden">
              <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider block mb-3">Notre Siège Social à Conakry</span>
              
              <div className="flex gap-4 items-center">
                {/* SVG Mock Map with locator */}
                <svg viewBox="0 0 100 60" className="w-24 h-16 rounded bg-slate-900 border border-slate-800 shrink-0">
                  <path d="M 0 30 Q 30 10 50 30 T 100 30" fill="none" className="stroke-slate-800" strokeWidth="2" />
                  <path d="M 30 0 Q 50 30 30 60" fill="none" className="stroke-slate-800" strokeWidth="2" />
                  <circle cx="50" cy="30" r="10" className="fill-blue-500/15" />
                  <circle cx="50" cy="30" r="6" className="fill-blue-500/30" />
                  <circle cx="50" cy="30" r="2.5" className="fill-blue-500 animate-pulse" />
                </svg>

                <div>
                  <a 
                    href={COMPANY_INFO.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-blue-400 hover:text-cyan-300 hover:underline flex items-center gap-1"
                  >
                    {COMPANY_INFO.address}
                    <ChevronRight className="w-3.5 h-3.5" />
                  </a>
                  <p className="text-[10px] text-slate-500 leading-tight mt-1">Cosa, Autoroute le Prince, Conakry, Guinée.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Premium Quote Form */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 sm:p-10 glass-card border border-slate-200/50 dark:border-slate-800/40 relative flex flex-col justify-center h-full"
          >
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form 
                  key="contact-form"
                  onSubmit={handleSubmit} 
                  className="space-y-6 text-left"
                >
                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Name */}
                    <div className="space-y-1.5">
                      <label htmlFor="name" className="text-xs font-bold text-slate-700 dark:text-slate-350 ml-1">
                        Votre Nom
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-xl outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20 text-sm font-semibold transition-all duration-200 text-slate-900 dark:text-white"
                        placeholder="Ex: Paul Lamah"
                      />
                    </div>

                    {/* Company */}
                    <div className="space-y-1.5">
                      <label htmlFor="company" className="text-xs font-bold text-slate-700 dark:text-slate-350 ml-1">
                        Nom de l'Entreprise
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        required
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-xl outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20 text-sm font-semibold transition-all duration-200 text-slate-900 dark:text-white"
                        placeholder="Ex: Kourouma & Frères"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Phone */}
                    <div className="space-y-1.5">
                      <label htmlFor="phone" className="text-xs font-bold text-slate-700 dark:text-slate-350 ml-1">
                        Téléphone
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-xl outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20 text-sm font-semibold transition-all duration-200 text-slate-900 dark:text-white"
                        placeholder="Ex: +224 620 00 00 00"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <label htmlFor="email" className="text-xs font-bold text-slate-700 dark:text-slate-350 ml-1">
                        Adresse Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-xl outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20 text-sm font-semibold transition-all duration-200 text-slate-900 dark:text-white"
                        placeholder="Ex: contact@entreprise.com"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Sector Dropdown */}
                    <div className="space-y-1.5">
                      <label htmlFor="project-sector" className="text-xs font-bold text-slate-700 dark:text-slate-350 ml-1">
                        Secteur d'Activité
                      </label>
                      <select
                        id="project-sector"
                        name="sector"
                        required
                        value={formData.sector}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-xl outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20 text-sm font-semibold transition-all duration-200 text-slate-900 dark:text-white"
                      >
                        <option value="">Sélectionner votre secteur</option>
                        {SECTORS.map((sec) => (
                          <option key={sec.id} value={sec.name}>
                            {sec.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Budget Dropdown */}
                    <div className="space-y-1.5">
                      <label htmlFor="budget" className="text-xs font-bold text-slate-700 dark:text-slate-350 ml-1">
                        Budget Estimé
                      </label>
                      <select
                        id="budget"
                        name="budget"
                        required
                        value={formData.budget}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-xl outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20 text-sm font-semibold transition-all duration-200 text-slate-900 dark:text-white"
                      >
                        <option value="">Sélectionner une fourchette</option>
                        {budgets.map((b) => (
                          <option key={b.value} value={b.label}>
                            {b.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="space-y-1.5">
                    <label htmlFor="project-description" className="text-xs font-bold text-slate-700 dark:text-slate-350 ml-1">
                      Description du Projet
                    </label>
                    <textarea
                      id="project-description"
                      name="description"
                      required
                      rows={4}
                      value={formData.description}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-xl outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20 text-sm font-semibold transition-all duration-200 text-slate-900 dark:text-white resize-none"
                      placeholder="Décrivez brièvement les objectifs de digitalisation et les fonctionnalités attendues de votre outil..."
                    />
                  </div>

                  {/* Submit CTA */}
                  <button
                    type="submit"
                    className="w-full py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-lg shadow-blue-500/20 active:scale-95 flex items-center justify-center gap-2"
                  >
                    Recevoir un devis gratuit
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success-screen"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center py-12 px-6"
                >
                  <div className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center text-emerald-500 mb-6 border border-emerald-500/20">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  
                  <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-3 font-display">
                    Demande Reçue avec Succès !
                  </h3>
                  
                  <p className="text-sm text-slate-550 dark:text-slate-400 max-w-md leading-relaxed mb-6">
                    Merci <strong className="text-slate-800 dark:text-white">{formData.name}</strong> d'avoir fait appel à SADIMA. Notre bureau technique analyse votre demande pour la structure <strong className="text-slate-800 dark:text-white">{formData.company}</strong>.
                  </p>

                  <div className="bg-slate-50 dark:bg-slate-950/40 border border-slate-100 dark:border-slate-850 p-4 rounded-xl text-xs text-slate-500 max-w-sm mb-6 leading-relaxed">
                    Un email de confirmation va s'ouvrir. Vous pouvez également nous envoyer vos documents techniques ou nous joindre directement par WhatsApp au <strong>{COMPANY_INFO.phone}</strong>.
                  </div>

                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-xl font-bold text-xs uppercase tracking-wider transition-colors duration-250"
                  >
                    Modifier la demande
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

      </div>
    </div>
  );
};

export default Contact;
