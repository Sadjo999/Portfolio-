import React from 'react';
import { motion } from 'framer-motion';
import { 
  FileSpreadsheet, 
  Users2, 
  Boxes, 
  Receipt, 
  Clock, 
  Shuffle, 
  EyeOff,
  FileMinus,
  ArrowRight
} from 'lucide-react';

interface ProblemCard {
  title: string;
  description: string;
  icon: React.ReactNode;
  colorClass: string;
}

const ProblemSection: React.FC = () => {
  const problems: ProblemCard[] = [
    {
      title: "Gestion sur papier",
      description: "Des registres encombrants, difficiles à chercher, sujets aux pertes, vols ou dégradations accidentelles.",
      icon: <FileMinus className="w-6 h-6" />,
      colorClass: "from-red-500/10 to-orange-500/10 text-red-500 dark:text-red-400 border-red-500/20"
    },
    {
      title: "Fichiers Excel multiples",
      description: "Des versions contradictoires de fichiers envoyés par email, générant des erreurs de saisie et des formules brisées.",
      icon: <FileSpreadsheet className="w-6 h-6" />,
      colorClass: "from-green-500/10 to-emerald-500/10 text-green-600 dark:text-green-400 border-green-500/20"
    },
    {
      title: "Suivi client compliqué",
      description: "Des opportunités commerciales oubliées, aucun historique d'échange centralisé et une perte de réactivité.",
      icon: <Users2 className="w-6 h-6" />,
      colorClass: "from-blue-500/10 to-indigo-500/10 text-blue-500 dark:text-blue-400 border-blue-500/20"
    },
    {
      title: "Gestion des stocks difficile",
      description: "Des écarts inexpliqués lors des inventaires, des ruptures de stock inattendues ou des invendus coûteux.",
      icon: <Boxes className="w-6 h-6" />,
      colorClass: "from-purple-500/10 to-pink-500/10 text-purple-500 dark:text-purple-400 border-purple-500/20"
    },
    {
      title: "Facturation manuelle",
      description: "Du temps précieux perdu à calculer, rédiger et envoyer des factures PDF ou papier de manière artisanale.",
      icon: <Receipt className="w-6 h-6" />,
      colorClass: "from-amber-500/10 to-yellow-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20"
    },
    {
      title: "Perte de temps massive",
      description: "Plusieurs heures perdues chaque soir à faire des bilans d'activité manuels au lieu de se concentrer sur la croissance.",
      icon: <Clock className="w-6 h-6" />,
      colorClass: "from-cyan-500/10 to-blue-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20"
    },
    {
      title: "Informations dispersées",
      description: "Des données réparties dans différents carnets, ordinateurs et messageries, rendant la collaboration impossible.",
      icon: <Shuffle className="w-6 h-6" />,
      colorClass: "from-rose-500/10 to-red-500/10 text-rose-500 dark:text-rose-400 border-rose-500/20"
    },
    {
      title: "Manque de visibilité",
      description: "L'impossibilité pour le dirigeant de connaître sa marge exacte, son chiffre d'affaires du jour ou son stock disponible en temps réel.",
      icon: <EyeOff className="w-6 h-6" />,
      colorClass: "from-slate-500/10 to-slate-700/10 text-slate-600 dark:text-slate-300 border-slate-500/20"
    }
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 relative">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600 dark:text-cyan-400">
            Défis Organisationnels
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white mt-3 mb-6 tracking-tight font-display">
            Votre entreprise rencontre-t-elle ces difficultés ?
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            Les méthodes artisanales limitent la croissance de votre structure. Identifier ces freins est le premier pas vers une digitalisation réussie.
          </p>
        </motion.div>
      </div>

      {/* Grid of Problems */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {problems.map((prob, idx) => (
          <motion.div
            key={idx}
            variants={cardVariants}
            className="group flex flex-col p-6 glass-card border border-slate-200/50 dark:border-slate-800/40 relative overflow-hidden"
          >
            {/* Top icon with subtle gradient color bg */}
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center border bg-gradient-to-br ${prob.colorClass} mb-5 group-hover:scale-110 transition-transform duration-300`}>
              {prob.icon}
            </div>
            
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 tracking-tight group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors duration-200">
              {prob.title}
            </h3>
            
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed flex-grow">
              {prob.description}
            </p>
          </motion.div>
        ))}
      </motion.div>

      {/* Transition Banner */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mt-16 p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-xl shadow-blue-500/10 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_120%,rgba(6,182,212,0.15),transparent)] pointer-events-none" />
        <div className="text-left max-w-2xl relative z-10">
          <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-3">
            Ne laissez plus ces contraintes ralentir votre réussite.
          </h3>
          <p className="text-blue-100 text-sm sm:text-base leading-relaxed">
            Nous transformons ces contraintes en solutions numériques simples, performantes et parfaitement adaptées à votre activité commerciale ou institutionnelle.
          </p>
        </div>
        
        <a
          href="#solutions"
          className="flex items-center gap-2 px-6 py-3.5 bg-white text-blue-600 hover:bg-slate-50 rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-md active:scale-95 whitespace-nowrap relative z-10 shrink-0"
        >
          Découvrir nos solutions
          <ArrowRight className="w-4 h-4" />
        </a>
      </motion.div>
    </div>
  );
};

export default ProblemSection;
