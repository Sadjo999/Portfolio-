import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';
import { PERSONAL_INFO } from '../constants';

const Contact: React.FC = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const subject = `Nouveau message de ${formData.name}`;
        const body = `Nom: ${formData.name}%0D%0AEmail: ${formData.email}%0D%0AMessage: ${formData.message}`;
        window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <section id="contact" className="py-24 px-4 bg-slate-50 relative overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 left-0 w-1/3 h-1/3 bg-blue-100/50 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-1/3 h-1/3 bg-indigo-100/50 rounded-full blur-[100px] pointer-events-none" />

            <div className="max-w-6xl mx-auto relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-3">Contact</h2>
                    <h3 className="text-4xl md:text-5xl font-black text-slate-900 font-display">
                        Parlons de votre projet
                    </h3>
                </div>

                <div className="grid lg:grid-cols-2 gap-12 items-start">
                    {/* Contact Info Card */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-slate-900 rounded-[2.5rem] p-10 text-white shadow-2xl overflow-hidden relative"
                    >
                        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 rounded-full blur-[80px] pointer-events-none" />

                        <h4 className="text-2xl font-bold mb-8">Informations directes</h4>

                        <div className="space-y-8">
                            <a href={`mailto:${PERSONAL_INFO.email}`} className="flex items-start gap-4 group hover:bg-white/5 p-4 rounded-xl transition-colors">
                                <div className="w-12 h-12 bg-blue-600/20 rounded-full flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                    <Mail className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-slate-400 text-sm mb-1 uppercase tracking-wider font-bold">Email</p>
                                    <p className="text-lg font-medium break-all">{PERSONAL_INFO.email}</p>
                                </div>
                            </a>

                            <a href={`tel:${PERSONAL_INFO.phone}`} className="flex items-start gap-4 group hover:bg-white/5 p-4 rounded-xl transition-colors">
                                <div className="w-12 h-12 bg-emerald-500/10 rounded-full flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                                    <Phone className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-slate-400 text-sm mb-1 uppercase tracking-wider font-bold">Téléphone</p>
                                    <p className="text-lg font-medium">{PERSONAL_INFO.phone}</p>
                                </div>
                            </a>

                            <div className="flex items-start gap-4 p-4">
                                <div className="w-12 h-12 bg-indigo-500/10 rounded-full flex items-center justify-center text-indigo-400">
                                    <MapPin className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-slate-400 text-sm mb-1 uppercase tracking-wider font-bold">Localisation</p>
                                    <a href={PERSONAL_INFO.mapLink} target="_blank" rel="noopener noreferrer" className="text-lg font-medium hover:text-blue-400 transition-colors underline decoration-blue-500/30 underline-offset-4">
                                        {PERSONAL_INFO.address}
                                    </a>
                                    {/* <p className="text-sm text-slate-500 font-normal mt-1">Disponible pour missions internationales</p> */}
                                </div>
                            </div>
                        </div>

                        <div className="mt-12 pt-8 border-t border-white/10">
                            <p className="text-slate-400 text-sm mb-6">Réseaux Sociaux</p>
                            <div className="flex gap-4">
                                {/* Social placeholders */}
                                <span className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-blue-600 cursor-pointer transition-colors">in</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-white rounded-[2.5rem] p-10 shadow-xl border border-slate-100"
                    >
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label htmlFor="name" className="text-sm font-bold text-slate-700 ml-1">Votre Nom</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        required
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="w-full px-6 py-4 bg-slate-50 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all font-medium"
                                        placeholder="Paul Kourouma"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="email" className="text-sm font-bold text-slate-700 ml-1">Email</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        required
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full px-6 py-4 bg-slate-50 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all font-medium"
                                        placeholder="paul@exemple.com"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="message" className="text-sm font-bold text-slate-700 ml-1">Message</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    required
                                    rows={4}
                                    value={formData.message}
                                    onChange={handleChange}
                                    className="w-full px-6 py-4 bg-slate-50 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all font-medium resize-none"
                                    placeholder="Décrivez votre projet en quelques mots..."
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-blue-600 text-white font-bold text-lg py-5 rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20 active:scale-95 flex items-center justify-center gap-3"
                            >
                                Envoyer le message <Send className="w-5 h-5" />
                            </button>

                            <p className="text-center text-xs text-slate-400 mt-4">
                                Ce formulaire ouvrira votre client mail par défaut.
                            </p>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
