import React from 'react';
import { Globe, Zap, Smartphone, BookOpen, Clock, Store } from 'lucide-react';
import { Project, Service } from './types';

export const PERSONAL_INFO = {
  name: "Mamoudou Sadjo Diallo",
  title: "developpeur freelance",
  education: "Diplômé en Génie Logiciel (UNC)",
  experience: "1 an d'expérience — Analyste Programmeur chez Digital Business Africa",
  whatsapp: "https://wa.me/224629141222",
  phone: "+224 629 14 12 22",
  email: "sadjo.dev@gmail.com",
  address: "Cosa, Conakry (Guinée)",
  mapLink: "https://www.google.com/maps/place/9°36'08.9\"N+13°36'47.7\"W"
};

export const SERVICES: Service[] = [
  {
    title: "Sites & Vitrines sur Internet",
    benefit: "Soyez visible là où vos clients vous cherchent",
    description: "La plupart des Guinéens font leurs recherches sur internet. Je crée des sites simples et rapides pour qu'on vous trouve facilement.",
    icon: <Globe className="w-8 h-8 text-blue-600" />,
    features: [
      "Site moderne et facile à lire",
      "Lien direct vers votre WhatsApp",
      "Localisation Google Maps pour vous trouver"
    ]
  },
  {
    title: "Gestion de Boutique & Stock",
    benefit: "Finis les oublis et les erreurs de calcul",
    description: "Remplacez vos cahiers par une application simple pour noter vos ventes, suivre vos stocks et voir vos bénéfices en un clic.",
    icon: <Store className="w-8 h-8 text-emerald-600" />,
    features: [
      "Suivi des ventes chaque jour",
      "Alertes quand un produit finit",
      "Calcul automatique des profits"
    ]
  },
  {
    title: "Accompagnement Step-by-Step",
    benefit: "Le numérique sans se casser la tête",
    description: "Je ne vous donne pas juste un outil, je vous montre comment l'utiliser pour faire grandir votre business à votre rythme.",
    icon: <Zap className="w-8 h-8 text-amber-500" />,
    features: [
      "Explication en français simple (pas de jargon)",
      "Formation pour vos employés",
      "Support rapide sur WhatsApp"
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    title: "Hôtel & Résidence (Conakry)",
    category: "Réservation En Ligne",
    problem: "Les réservations se faisaient uniquement par appel, c'était lent et il y avait souvent des erreurs.",
    solution: "Un site simple où les gens voient les chambres et réservent directement.",
    result: "Moins d'appels inutiles et +35% de réservations directes sans erreur.",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Boutique de Détail (Stock)",
    category: "Gestion de Caisse",
    problem: "Tout était noté sur un cahier. Difficile de savoir ce qui restait en stock ou l'argent perdu.",
    solution: "Une application sur tablette pour biper les produits et sortir les factures.",
    result: "Plus besoin de compter manuellement, visibilité totale sur l'argent chaque soir.",
    image: "https://images.unsplash.com/photo-1507702553912-a15640e8e7c1?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "PME de Prestations de Services",
    category: "Visibilité Digitale",
    problem: "Beaucoup de gens cherchaient l'entreprise mais ne trouvaient rien sur internet.",
    solution: "Création d'une vitrine pro propre avec contact direct WhatsApp.",
    result: "Plusieurs nouveaux contrats signés grâce à des gens qui ont trouvé le site.",
    image: "https://images.unsplash.com/photo-1454165833767-027ffea9e77b?auto=format&fit=crop&q=80&w=800"
  }
];

export const EXPERTISE = [
  {
    icon: <BookOpen className="w-6 h-6 text-blue-600" />,
    title: "Savoir-faire local",
    description: "Formé en Guinée, je connais vos défis (connexion, courant, habitudes)."
  },
  {
    icon: <Clock className="w-6 h-6 text-blue-600" />,
    title: "Rapidité & Simplicité",
    description: "Je propose des outils que n'importe qui peut utiliser en 5 minutes."
  }
];

export const WHY_NOW = [
  {
    title: "Le cahier devient risqué",
    text: "Une erreur de caisse ou un cahier perdu, c'est de l'argent qui s'envole."
  },
  {
    title: "Vos clients sont en ligne",
    text: "S'ils ne vous trouvent pas sur internet, vos concurrents le seront à votre place.",
  },
  {
    title: "Gagnez du temps",
    text: "Arrêtez de passer des heures à faire vos calculs à la main chaque soir."
  }
];
