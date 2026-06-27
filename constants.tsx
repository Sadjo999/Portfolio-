import React from 'react';
import { Solution, Sector, Project, BlogArticle, FAQItem, PricingTier } from './types';

export const COMPANY_INFO = {
  name: "SADIMA Guinée",
  tagline: "Votre partenaire en transformation numérique",
  description: "Nous concevons des solutions informatiques sur mesure pour aider les entreprises, PME, ONG et institutions en Guinée à automatiser leurs processus, optimiser leurs opérations et accroître leur performance.",
  whatsapp: "https://wa.me/224629141222",
  phone: "+224 629 14 12 22",
  email: "contact@visiondigitale-gn.com",
  secondaryEmail: "sadjo.dev@gmail.com",
  address: "Cosa, Conakry (Guinée)",
  mapLink: "https://www.google.com/maps/place/9°36'08.9\"N+13°36'47.7\"W",
  foundingYear: 2025
};

export const SOLUTIONS: Solution[] = [
  {
    id: "gestion-commerciale",
    title: "Logiciel de Gestion Commerciale",
    description: "Pilotez l'ensemble de votre activité commerciale : devis, facturation, suivi des règlements et analyse des performances.",
    benefit: "Automatisez vos cycles de vente et éliminez les erreurs de calcul manuel.",
    iconName: "ShoppingBag",
    category: "gestion",
    features: [
      "Création de devis et factures professionnels en quelques clics",
      "Suivi en temps réel des règlements clients et relances",
      "Gestion des clients et historique complet des transactions",
      "Tableaux de bord d'analyse des ventes et des marges bénéficiaires"
    ],
    advantages: [
      "Gain de temps de 70% sur la facturation et l'administration",
      "Réduction drastique des impayés grâce aux alertes de relance",
      "Visualisation immédiate du chiffre d'affaires et de la rentabilité"
    ],
    faq: [
      {
        question: "Le logiciel fonctionne-t-il hors ligne ?",
        answer: "Oui, nous concevons des versions hybrides locales et cloud pour s'adapter aux contraintes de connexion internet."
      },
      {
        question: "Puis-je exporter mes données commerciales ?",
        answer: "Tout à fait. Toutes vos données (ventes, clients, rapports) sont exportables en formats PDF, Excel et CSV."
      }
    ]
  },
  {
    id: "gestion-hotel",
    title: "Logiciel de Gestion d'Hôtel",
    description: "Une solution complète pour gérer vos réservations, chambres, facturations clients et plannings d'entretien.",
    benefit: "Optimisez votre taux d'occupation et offrez une expérience fluide à vos clients.",
    iconName: "Hotel",
    category: "gestion",
    features: [
      "Planning interactif des chambres avec glisser-déposer",
      "Suivi des arrivées (Check-in) et départs (Check-out)",
      "Facturation automatisée et gestion des suppléments (restaurant, bar, etc.)",
      "Statistiques d'occupation mensuelle et prévisions"
    ],
    advantages: [
      "Élimination complète des risques de surréservation (double booking)",
      "Facturation centralisée pour toutes les dépenses d'un client",
      "Meilleure coordination des équipes de ménage et d'entretien"
    ],
    faq: [
      {
        question: "Le logiciel gère-t-il plusieurs tarifs par chambre ?",
        answer: "Oui, vous pouvez définir des tarifs par saison, par type de client (particuliers, corporate) ou par formule."
      }
    ]
  },
  {
    id: "gestion-scolaire",
    title: "Logiciel de Gestion Scolaire",
    description: "Simplifiez la gestion des inscriptions, des notes, de la scolarité et de la communication avec les parents.",
    benefit: "Rapprochez l'administration, les enseignants et les parents d'élèves.",
    iconName: "GraduationCap",
    category: "gestion",
    features: [
      "Portail d'inscriptions et dossiers complets des élèves",
      "Gestion des bulletins de notes, moyennes et cahier de texte",
      "Suivi des paiements de scolarité (mensualités, frais d'inscription)",
      "Espace parents pour le suivi des absences, notes et devoirs"
    ],
    advantages: [
      "Calcul des bulletins et classements automatisé sans erreur",
      "Suivi rigoureux des arriérés de paiement avec relance SMS automatique",
      "Amélioration significative de l'image de marque de l'établissement"
    ],
    faq: [
      {
        question: "Les parents peuvent-ils accéder depuis leur smartphone ?",
        answer: "Oui, l'espace parent est entièrement responsive et accessible depuis n'importe quel smartphone ou tablette."
      }
    ]
  },
  {
    id: "gestion-hospitaliere",
    title: "Logiciel de Gestion Hospitalière",
    description: "Numérisez le parcours patient, gérez les dossiers médicaux, les consultations et la facturation des soins.",
    benefit: "Améliorez la qualité de la prise en charge et le suivi médical.",
    iconName: "Activity",
    category: "gestion",
    features: [
      "Dossier Patient Unique (antécédents, constantes, ordonnances)",
      "Planification des rendez-vous et gestion des files d'attente",
      "Facturation des actes médicaux et gestion de la caisse centrale",
      "Module d'hospitalisation (lits, suivi infirmier, bons de sortie)"
    ],
    advantages: [
      "Accès instantané à l'historique médical du patient par les médecins",
      "Sécurisation des encaissements et suivi précis des actes de soins",
      "Réduction du temps d'attente aux guichets d'accueil"
    ],
    faq: [
      {
        question: "Les données de santé sont-elles sécurisées ?",
        answer: "Absolument. Nous mettons en œuvre des protocoles de chiffrement et des droits d'accès stricts pour garantir la confidentialité médicale."
      }
    ]
  },
  {
    id: "gestion-pharmacie",
    title: "Logiciel de Gestion de Pharmacie",
    description: "Maîtrisez vos approvisionnements, suivez les dates de péremption et encaissez rapidement vos ventes.",
    benefit: "Évitez les ruptures de stock et sécurisez la délivrance des médicaments.",
    iconName: "Pill",
    category: "gestion",
    features: [
      "Point de vente rapide avec lecteur de code-barres",
      "Alerte automatique sur les produits périmés ou proches de péremption",
      "Gestion des commandes fournisseurs et mise à jour automatique des prix",
      "Historique des ventes par vendeur et rapports de caisse quotidiens"
    ],
    advantages: [
      "Contrôle total sur la démarque et les pertes de médicaments",
      "Ventes rapides pour réduire les files d'attente des patients",
      "Achat intelligent basé sur l'analyse des ventes pour optimiser la trésorerie"
    ],
    faq: [
      {
        question: "Puis-je importer ma liste de médicaments existante ?",
        answer: "Oui, nous pouvons importer votre base de données depuis un fichier Excel pour démarrer en quelques heures."
      }
    ]
  },
  {
    id: "gestion-stocks",
    title: "Logiciel de Gestion des Stocks",
    description: "Suivez les entrées, les sorties et les transferts de marchandises entre plusieurs dépôts en temps réel.",
    benefit: "Éliminez les écarts d'inventaire et les vols de marchandises.",
    iconName: "Layers",
    category: "gestion",
    features: [
      "Suivi en temps réel des quantités disponibles dans chaque dépôt",
      "Historique complet des mouvements de stock (entrées, sorties, transferts)",
      "Alertes de stock minimum pour anticiper les réapprovisionnements",
      "Valorisation du stock (méthodes CUMP, FIFO, etc.)"
    ],
    advantages: [
      "Réduction des pertes financières dues aux ruptures ou aux surstocks",
      "Inventaires physiques simplifiés et rapides grâce aux scanners de codes-barres",
      "Transparence totale sur la manipulation du stock par vos collaborateurs"
    ],
    faq: [
      {
        question: "Peut-on gérer plusieurs entrepôts séparés ?",
        answer: "Oui, le système permet de suivre indépendamment les stocks de plusieurs sites physiques avec des droits d'accès différenciés."
      }
    ]
  },
  {
    id: "gestion-rh",
    title: "Gestion des Ressources Humaines",
    description: "Gérez les dossiers des collaborateurs, le suivi des présences, les congés et la préparation de la paie.",
    benefit: "Centralisez les données de vos équipes et simplifiez la gestion administrative.",
    iconName: "Users",
    category: "gestion",
    features: [
      "Fiches employés centralisées (contrats, documents, coordonnées)",
      "Gestion des demandes de congés et processus de validation en ligne",
      "Suivi des présences et pointage (intégration de badgeuses possible)",
      "Calcul des fiches de paie selon la réglementation du travail guinéenne"
    ],
    advantages: [
      "Réduction des erreurs sur le calcul des salaires et des heures supplémentaires",
      "Transparence dans la gestion des congés et des absences",
      "Archivage numérique sécurisé de tous les contrats et documents RH"
    ],
    faq: [
      {
        question: "Le logiciel applique-t-il les taxes guinéennes (RTS, etc.) ?",
        answer: "Oui, le module de paie est configuré selon le code du travail et la fiscalité en vigueur en République de Guinée."
      }
    ]
  },
  {
    id: "crm",
    title: "CRM (Gestion Relation Client)",
    description: "Centralisez le suivi de vos prospects, organisez vos relances commerciales et fidélisez vos clients.",
    benefit: "Ne perdez plus aucune opportunité d'affaires et augmentez vos ventes.",
    iconName: "Target",
    category: "gestion",
    features: [
      "Pipeline de vente visuel pour suivre l'avancement des négociations",
      "Historique de tous les échanges (appels, emails, réunions) par client",
      "Rappels automatiques de relance pour les commerciaux",
      "Segmentation des clients pour des campagnes marketing ciblées"
    ],
    advantages: [
      "Augmentation du taux de conversion des prospects en clients (+25% en moyenne)",
      "Suivi rigoureux de l'activité de votre force de vente",
      "Mémoire commerciale de l'entreprise conservée (historique client)"
    ],
    faq: [
      {
        question: "Peut-on lier le CRM à notre site web ?",
        answer: "Oui, nous pouvons intégrer vos formulaires web pour que les prospects atterrissent directement dans le CRM."
      }
    ]
  },
  {
    id: "facturation",
    title: "Facturation & Devis",
    description: "Émettez des factures conformes, suivez les paiements et relancez les retards de paiement.",
    benefit: "Une facturation propre, rapide et un suivi de trésorerie optimisé.",
    iconName: "FileText",
    category: "gestion",
    features: [
      "Édition de factures, acomptes, avoirs et devis professionnels",
      "Envoi direct par email ou WhatsApp au format PDF",
      "Calcul automatique de la TVA et des taxes locales",
      "Rapports de facturation par période et par client"
    ],
    advantages: [
      "Professionnalisme renforcé auprès de vos clients et partenaires",
      "Trésorerie mieux maîtrisée grâce au suivi des factures non payées",
      "Simplicité d'utilisation, ne requiert aucune compétence comptable avancée"
    ],
    faq: [
      {
        question: "Est-il possible de personnaliser le design des factures ?",
        answer: "Oui, nous intégrons votre logo, vos couleurs d'entreprise, vos conditions de vente et vos coordonnées bancaires."
      }
    ]
  },
  {
    id: "gestion-documentaire",
    title: "Gestion Documentaire (GED)",
    description: "Classez, sécurisez et partagez vos documents d'entreprise au format numérique.",
    benefit: "Retrouvez n'importe quel fichier en 3 secondes et éliminez les classeurs physiques.",
    iconName: "FolderOpen",
    category: "digitalisation",
    features: [
      "Stockage sécurisé et structuré de tous vos fichiers (factures, contrats, plans)",
      "Moteur de recherche rapide dans le contenu des documents",
      "Gestion des droits d'accès par utilisateur et par dossier",
      "Suivi des versions des documents pour éviter les doublons obsolètes"
    ],
    advantages: [
      "Zéro perte de documents importants (incendie, vol, humidité)",
      "Collaboration fluide entre collaborateurs avec partage sécurisé",
      "Réduction des coûts liés au papier et à l'archivage physique"
    ],
    faq: [
      {
        question: "Les documents sont-ils protégés en cas de panne de serveur ?",
        answer: "Oui, nous mettons en place des sauvegardes automatisées quotidiennes sur des serveurs distants sécurisés."
      }
    ]
  },
  {
    id: "gestion-commandes",
    title: "Gestion des Commandes & Livraisons",
    description: "Suivez le cycle complet de traitement des commandes, de la validation jusqu'à la livraison finale.",
    benefit: "Garantissez le respect des délais et améliorez la satisfaction client.",
    iconName: "ShoppingCart",
    category: "gestion",
    features: [
      "Enregistrement et suivi du statut des commandes (Reçue, En cours, Livrée)",
      "Planification des livraisons et assignation aux livreurs",
      "Signature électronique sur smartphone à la réception du colis",
      "Statistiques sur les délais de livraison et performances"
    ],
    advantages: [
      "Visibilité totale sur le flux logistique pour éviter les retards",
      "Preuve de livraison incontestable avec photo ou signature client",
      "Communication automatique au client sur l'état de sa commande"
    ],
    faq: [
      {
        question: "Les livreurs peuvent-ils utiliser l'application sur le terrain ?",
        answer: "Absolument. Nous concevons une application mobile légère et hors ligne pour permettre aux livreurs de valider les étapes en déplacement."
      }
    ]
  },
  {
    id: "portail-client",
    title: "Portail Client Sécurisé",
    description: "Offrez à vos clients un espace en ligne sécurisé pour consulter leurs factures, projets et échanger avec vous.",
    benefit: "Améliorez votre service client en le rendant autonome 24h/24.",
    iconName: "UserCheck",
    category: "web-mobile",
    features: [
      "Accès personnel sécurisé par mot de passe pour chaque client",
      "Téléchargement de devis, factures et contrats historiques",
      "Suivi de l'avancement des commandes ou des projets en temps réel",
      "Messagerie intégrée ou système de ticket de support"
    ],
    advantages: [
      "Moins d'appels entrants pour des demandes de documents récurrentes",
      "Fidélisation client renforcée par un service moderne et transparent",
      "Canal sécurisé pour échanger des fichiers confidentiels"
    ],
    faq: [
      {
        question: "Puis-je choisir quels documents mes clients voient ?",
        answer: "Oui, vous contrôlez de manière granulaire la visibilité de chaque fichier ou dossier à partir de votre interface administrative."
      }
    ]
  },
  {
    id: "reservation-ligne",
    title: "Système de Réservation en Ligne",
    description: "Permettez à vos clients de réserver vos services, rendez-vous ou équipements directement depuis votre site web.",
    benefit: "Acceptez des réservations 24h/24, 7j/7 sans aucun effort administratif.",
    iconName: "Calendar",
    category: "web-mobile",
    features: [
      "Calendrier de disponibilité mis à jour en temps réel",
      "Formulaire de réservation sur mesure selon vos prestations",
      "Notification automatique de confirmation par SMS et email",
      "Gestion des annulations et reports selon vos règles"
    ],
    advantages: [
      "Gain de temps commercial (plus besoin de caler les heures par téléphone)",
      "Réduction drastique des rendez-vous manqués (No-shows) grâce aux rappels SMS",
      "Prise de rendez-vous fluide au moment où le client est le plus engagé"
    ],
    faq: [
      {
        question: "Le calendrier peut-il se synchroniser avec Google Calendar ou Outlook ?",
        answer: "Oui, nous pouvons intégrer une synchronisation bidirectionnelle avec vos agendas existants."
      }
    ]
  },
  {
    id: "ecommerce",
    title: "Plateforme E-Commerce",
    description: "Lancez votre boutique en ligne moderne, présentez vos produits et recevez des commandes 24h/24.",
    benefit: "Élargissez votre marché au-delà de votre point de vente physique.",
    iconName: "Globe",
    category: "web-mobile",
    features: [
      "Catalogue produits dynamique avec gestion des catégories et variations (taille, couleur)",
      "Panier d'achat fluide et tunnel de commande optimisé pour mobile",
      "Intégration des moyens de paiement locaux (Orange Money, Mobile Money, Cartes)",
      "Panneau d'administration intuitif pour gérer les produits, commandes et clients"
    ],
    advantages: [
      "Ventes nationales et internationales 24h/24 sans coût de boutique physique",
      "Gestion centralisée des prix, des stocks web et physiques",
      "Base de données clients exploitable pour vos campagnes de fidélisation"
    ],
    faq: [
      {
        question: "Quels moyens de paiement guinéens sont pris en charge ?",
        answer: "Nous intégrons les solutions de paiement locales telles que Orange Money, MTN Mobile Money et les passerelles bancaires par carte de crédit."
      }
    ]
  },
  {
    id: "app-mobile",
    title: "Application Mobile Métier",
    description: "Développez une application Android & iOS sur mesure pour vos collaborateurs sur le terrain ou pour fidéliser vos clients.",
    benefit: "Connectez vos équipes et offrez une expérience utilisateur d'exception.",
    iconName: "Smartphone",
    category: "web-mobile",
    features: [
      "Développement natif ou cross-platform (Flutter/React Native) performant",
      "Mode déconnecté complet avec synchronisation automatique au réseau",
      "Notifications Push pour engager instantanément les utilisateurs",
      "Utilisation des fonctionnalités du téléphone (GPS, appareil photo pour scanner, etc.)"
    ],
    advantages: [
      "Productivité accrue des équipes terrain (chantiers, livraisons, audits)",
      "Présence permanente de votre marque sur l'écran d'accueil de vos clients",
      "Ergonomie parfaitement adaptée aux usages mobiles"
    ],
    faq: [
      {
        question: "Publiez-vous l'application sur Google Play et App Store ?",
        answer: "Oui, nous prenons en charge tout le processus technique de publication et de validation sur les stores d'applications."
      }
    ]
  },
  {
    id: "site-web",
    title: "Site Web Professionnel",
    description: "Conception de sites vitrines et corporate haut de gamme pour valoriser votre marque et attirer des prospects.",
    benefit: "Établissez une présence en ligne solide et rassurante pour vos partenaires.",
    iconName: "Laptop",
    category: "web-mobile",
    features: [
      "Design sur mesure et premium adapté à votre charte graphique",
      "Optimisation SEO complète pour apparaître en tête des résultats Google",
      "Vitesse de chargement ultra-rapide et responsive design parfait",
      "Formulaires de contact intelligents et intégration WhatsApp directe"
    ],
    advantages: [
      "Première impression professionnelle auprès de vos clients et investisseurs",
      "Source continue d'opportunités commerciales (leads)",
      "Contenu facilement modifiable de façon autonome via un espace d'administration"
    ],
    faq: [
      {
        question: "Le site sera-t-il trouvable sur Google ?",
        answer: "Oui, chaque site est conçu selon les meilleures pratiques SEO (structure, balises, vitesse) pour maximiser sa visibilité organique."
      }
    ]
  }
];

export const SECTORS: Sector[] = [
  { id: "hotels", name: "Hôtels", iconName: "Hotel", description: "Logiciel de réception, gestion des chambres, facturation de séjours et plateforme de réservation directe.", solutions: ["gestion-hotel", "reservation-ligne", "site-web"] },
  { id: "restaurants", name: "Restaurants", iconName: "Utensils", description: "Prise de commande sur tablette, gestion de la cuisine, suivi de caisse et gestion des stocks d'ingrédients.", solutions: ["gestion-commerciale", "gestion-stocks"] },
  { id: "ecoles", name: "Écoles", iconName: "GraduationCap", description: "Inscriptions, suivi de la scolarité, calcul automatique des moyennes, bulletins de notes et portail parents.", solutions: ["gestion-scolaire", "site-web"] },
  { id: "universites", name: "Universités", iconName: "BookOpen", description: "Gestion des facultés, inscriptions académiques, plannings des cours, suivi des examens et espaces étudiants.", solutions: ["gestion-scolaire", "portail-client", "site-web"] },
  { id: "cliniques", name: "Cliniques", iconName: "Activity", description: "Numérisation des dossiers médicaux, planification des rendez-vous, facturation des soins et gestion de la pharmacie interne.", solutions: ["gestion-hospitaliere", "gestion-pharmacie", "site-web"] },
  { id: "pharmacies", name: "Pharmacies", iconName: "Pill", description: "Vente rapide avec lecteur code-barres, alerte péremption, commande fournisseurs automatique et gestion de trésorerie.", solutions: ["gestion-pharmacie", "gestion-stocks"] },
  { id: "pme", name: "PME & Startups", iconName: "Briefcase", description: "Digitalisation globale : CRM commercial, devis et facturation, portail client et GED collaborative.", solutions: ["gestion-commerciale", "crm", "facturation", "gestion-documentaire"] },
  { id: "commerces", name: "Commerces", iconName: "Store", description: "Point de vente tactile, encaissement rapide, inventaire de stock en direct et rapports journaliers.", solutions: ["gestion-commerciale", "gestion-stocks", "facturation"] },
  { id: "supermarches", name: "Supermarchés", iconName: "ShoppingBag", description: "Système de caisse multi-postes, gestion de milliers de références, codes-barres et inventaires automatisés.", solutions: ["gestion-stocks", "gestion-commerciale", "gestion-commandes"] },
  { id: "ong", name: "ONG & Institutions", iconName: "Globe", description: "Gestion des projets, suivi budgétaire, portail collaboratif, gestion documentaire et sites vitrines de plaidoyer.", solutions: ["gestion-documentaire", "gestion-rh", "site-web"] },
  { id: "cabinets", name: "Cabinets d'Avocats / Conseils", iconName: "Scale", description: "Suivi des dossiers clients, gestion du temps passé, facturation d'honoraires et archivage sécurisé (GED).", solutions: ["gestion-documentaire", "facturation", "portail-client"] },
  { id: "transport", name: "Transport de Personnes", iconName: "Car", description: "Gestion des flottes de véhicules, planification des trajets et applications mobiles de réservation.", solutions: ["app-mobile", "reservation-ligne", "gestion-stocks"] },
  { id: "logistique", name: "Logistique & Livraison", iconName: "Truck", description: "Suivi des colis en direct, répartition automatique des courses aux livreurs et signature sur mobile.", solutions: ["gestion-commandes", "app-mobile", "gestion-stocks"] },
  { id: "industrie", name: "Industries & Manufactures", iconName: "Cpu", description: "Suivi de la chaîne de production, planification des matières premières, gestion des stocks et maintenance préventive.", solutions: ["gestion-stocks", "gestion-rh", "gestion-commandes"] }
];

export const WHAT_WE_BUILD = [
  {
    title: "Sites Web Professionnels",
    description: "Création de sites modernes, rapides, sécurisés et optimisés pour développer votre présence en ligne et attirer de nouveaux prospects.",
    features: ["Design sur mesure et premium", "Optimisation SEO Google", "Intégration WhatsApp directe", "Vitesse de chargement ultra-rapide"],
    iconName: "Laptop"
  },
  {
    title: "Applications Mobiles",
    description: "Applications Android et iOS intuitives permettant d'améliorer l'expérience de vos clients et d'optimiser le travail de vos collaborateurs sur le terrain.",
    features: ["Compatibilité Android & iOS", "Mode de fonctionnement hors ligne", "Notifications push ciblées", "Accès matériel (GPS, Appareil photo)"],
    iconName: "Smartphone"
  },
  {
    title: "Logiciels de Gestion",
    description: "Développement de solutions applicatives adaptées aux besoins spécifiques de votre entreprise pour automatiser vos opérations quotidiennes.",
    features: ["Bases de données sécurisées", "Rapports d'activité automatiques", "Droits d'accès utilisateurs granulaires", "Export PDF & Excel en un clic"],
    iconName: "Cpu"
  },
  {
    title: "Digitalisation des PME",
    description: "Nous remplaçons vos processus manuels ou vos fichiers Excel complexes par des outils numériques simples, collaboratifs et performants.",
    features: ["Transition sans perte de données", "Formation complète des équipes", "Centralisation de l'information", "Support technique réactif"],
    iconName: "Zap"
  }
];

export const COMPARISON = {
  without: [
    "Utilisation intensive du papier et risques de perte",
    "Fichiers Excel multiples et erreurs de saisie fréquentes",
    "Perte de temps dans le calcul manuel des bilans et factures",
    "Suivi client flou et opportunités de vente oubliées",
    "Informations dispersées et manque de visibilité globale en direct"
  ],
  with: [
    "Processus 100% numérisés et sauvegardes automatiques",
    "Base de données centralisée avec calculs automatiques",
    "Génération immédiate des rapports d'activité et factures",
    "CRM de suivi rigoureux avec rappels automatiques",
    "Tableaux de bord en temps réel accessibles de partout"
  ]
};

export const APPROACH_STEPS = [
  { phase: "01", title: "Analyse des besoins", desc: "Nous étudions en profondeur vos processus métiers actuels et identifions vos blocages quotidiens." },
  { phase: "02", title: "Étude et cadrage", desc: "Rédaction d'un cahier des charges clair définissant la portée exacte du projet, le budget et le calendrier." },
  { phase: "03", title: "Conception UX/UI", desc: "Création des maquettes visuelles de vos interfaces pour valider l'ergonomie avant d'écrire la moindre ligne de code." },
  { phase: "04", title: "Développement moderne", desc: "Codage de votre solution sur mesure avec les technologies les plus robustes, rapides et sécurisées." },
  { phase: "05", title: "Tests et validation", desc: "Phase rigoureuse de contrôle qualité pour s'assurer du fonctionnement sans faille sur tous les appareils." },
  { phase: "06", title: "Déploiement et mise en service", desc: "Mise en ligne de votre plateforme sur des serveurs sécurisés et transfert des données existantes." },
  { phase: "07", title: "Formation des équipes", desc: "Sessions pratiques de formation pour que vos collaborateurs prennent en main l'outil en 5 minutes." },
  { phase: "08", title: "Maintenance & Support", desc: "Suivi technique continu, sauvegardes de sécurité et assistance rapide en cas de besoin." },
  { phase: "09", title: "Accompagnement évolutif", desc: "Mise à jour régulière de vos outils au fur et à mesure que votre entreprise grandit et se développe." }
];

export const PROJECTS: Project[] = [
  {
    title: "Plateforme de Gestion Hôtelière",
    category: "Logiciel de Gestion & Réservation",
    problem: "Les établissements hôteliers gèrent souvent leurs réservations sur des registres en papier et des fiches Excel éparses, provoquant des erreurs de surréservation et une perte de temps conséquente.",
    solution: "Nous concevons des systèmes complets PMS (Property Management System) comprenant un calendrier interactif d'occupation, la facturation automatique et un portail de réservation en ligne intégré.",
    result: "Une gestion centralisée, la disparition des erreurs de réservation, et un gain de temps considérable pour la réception.",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800",
    technologies: ["React", "Node.js", "PostgreSQL", "Tailwind CSS"],
    resultsDetail: [
      "Zéro erreur de double-booking avec la synchronisation",
      "Encaissement automatisé sécurisé avec factures PDF",
      "Tableau de bord de gestion accessible sur smartphone"
    ],
    isDemo: true
  },
  {
    title: "Solution de Gestion Commerciale & Stocks",
    category: "Application de Vente & Inventaire",
    problem: "Les commerces rencontrent fréquemment des écarts de stock, des difficultés pour suivre les comptes clients à crédit, et perdent du temps dans les calculs manuels de caisse.",
    solution: "Mise en place d'un logiciel de gestion commerciale sur tablette ou PC, avec lecteur de code-barres, alertes de stock critique et suivi automatisé de la balance des clients.",
    result: "Calcul de caisse instantané, réduction drastique des écarts d'inventaire et suivi automatisé des créances.",
    image: "https://images.unsplash.com/photo-1507702553912-a15640e8e7c1?auto=format&fit=crop&q=80&w=800",
    technologies: ["React", "Vite", "SQLite (Local First)", "Tailwind CSS"],
    resultsDetail: [
      "Inventaire réalisé de façon numérique et rapide",
      "Suivi rigoureux des clients avec historique de paiement",
      "Fonctionnement hors ligne lors des coupures internet"
    ],
    isDemo: true
  },
  {
    title: "Système de Gestion Hospitalière",
    category: "Logiciel Médical & Dossier Patient",
    problem: "L'attente des patients est souvent longue pour retrouver les fiches papier. La facturation des actes manque de transparence et le suivi des prescriptions est complexe.",
    solution: "Développement d'un logiciel de Dossier Patient Unique, d'un module d'accueil/file d'attente et d'un guichet de facturation unifié avec rapports financiers journaliers.",
    result: "Temps d'attente considérablement réduit, traçabilité médicale parfaite et meilleure maîtrise des recettes.",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800",
    technologies: ["React", "TypeScript", "Python (Django)", "PostgreSQL"],
    resultsDetail: [
      "Accès aux antécédents médicaux en quelques clics",
      "Élimination des ordonnances manuscrites illisibles",
      "Sécurisation totale des encaissements"
    ],
    isDemo: true
  }
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: "pourquoi-digitaliser-pme",
    title: "Pourquoi et comment digitaliser votre PME en Guinée en 2026 ?",
    excerpt: "Découvrez comment le numérique peut propulser la croissance de votre entreprise locale, même face aux défis de connexion et d'infrastructure.",
    content: "La transformation digitale n'est plus réservée aux multinationales. En Guinée, de nombreuses PME franchissent le pas pour simplifier leurs opérations au quotidien. Remplacer les fiches papier par des outils digitaux permet d'éviter les erreurs, de gagner du temps commercial et d'offrir un meilleur service. L'implémentation doit se faire étape par étape : d'abord la facturation, puis la gestion des stocks, et enfin la relation client, tout en formant les collaborateurs sur le terrain.",
    date: "15 Juin 2026",
    readTime: "5 min de lecture",
    category: "Transformation Digitale",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "remplacer-excel-par-logiciel",
    title: "Pourquoi remplacer vos fichiers Excel par un logiciel sur mesure ?",
    excerpt: "Excel est formidable, mais il a ses limites. Découvrez pourquoi un outil dédié garantit la sécurité et l'exactitude de vos calculs financiers.",
    content: "Beaucoup d'entreprises commencent par Excel pour gérer leurs stocks ou leurs ventes. Cependant, avec la croissance de l'activité, les fichiers deviennent lents, complexes, propices aux erreurs humaines et difficiles à partager en temps réel. Un logiciel sur mesure offre une base de données unique, des droits d'accès sécurisés pour chaque collaborateur, des calculs automatisés infaillibles et des rapports visuels immédiats, sans risque d'effacer une cellule importante par mégarde.",
    date: "02 Juin 2026",
    readTime: "4 min de lecture",
    category: "Solutions Logiciels",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "choisir-logiciel-entreprise",
    title: "Comment choisir le logiciel adapté à votre activité professionnelle ?",
    excerpt: "Entre logiciels prêts à l'emploi et solutions sur mesure, voici le guide pour faire le bon investissement technologique.",
    content: "Choisir un logiciel est une décision stratégique. Un outil trop complexe ne sera pas utilisé par vos équipes, tandis qu'un outil générique risque de ne pas couvrir vos particularités métiers. Nous vous conseillons de lister vos besoins critiques, d'évaluer la facilité de prise en main, d'opter pour des solutions fonctionnant hors ligne (hybrides) et de privilégier un prestataire capable d'assurer la formation et la maintenance locale en Guinée.",
    date: "20 Mai 2026",
    readTime: "6 min de lecture",
    category: "Conseils Tech",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"
  }
];

export const GENERAL_FAQS: FAQItem[] = [
  {
    question: "Combien coûte le développement d'un logiciel ou site web sur mesure ?",
    answer: "Chaque projet est unique et le prix dépend de la complexité de vos processus. Nous proposons toujours une étude préliminaire gratuite suivie d'un devis détaillé et transparent, adapté à la taille de votre structure (PME, Institution, Grand groupe)."
  },
  {
    question: "Quels sont les délais moyens de réalisation d'un projet ?",
    answer: "Un site internet professionnel prend généralement de 2 à 4 semaines. Pour un logiciel de gestion sur mesure ou une application métier, les délais varient de 1 à 3 mois selon les fonctionnalités requises. Nous établissons un calendrier précis dès le départ."
  },
  {
    question: "Assurez-vous le support et la maintenance après la livraison ?",
    answer: "Oui, la maintenance est au cœur de notre accompagnement. Nous proposons des contrats de support technique réactifs sur WhatsApp ou par téléphone, incluant des sauvegardes de sécurité régulières et l'assistance utilisateur."
  },
  {
    question: "Vos solutions fonctionnent-elles sans connexion internet permanente ?",
    answer: "Tout à fait. Conscients des réalités locales en Guinée, nous développons des architectures applicatives 'offline-first' ou hybrides. Le logiciel fonctionne localement dans votre établissement et se synchronise automatiquement dès que le réseau est disponible."
  },
  {
    question: "Vos outils sont-ils faciles à utiliser pour des novices en informatique ?",
    answer: "C'est notre priorité absolue. Nous concevons des interfaces extrêmement simples et épurées. De plus, nous formons personnellement vos équipes à la livraison et restons disponibles pour toute question afin de garantir une adoption réussie."
  }
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "vitrine",
    name: "Pack Site Vitrine",
    target: "Pour PME, écoles, cabinets et associations",
    price: "1 500 000 - 3 000 000 GNF",
    priceLabel: "Première année",
    featuresFirstYear: [
      "Conception UI/UX moderne",
      "Développement du site vitrine",
      "Mise en ligne et configuration serveur",
      "Nom de domaine (1 an)",
      "Hébergement professionnel sécurisé",
      "Certificat SSL (HTTPS)",
      "1 adresse email professionnelle",
      "Sauvegardes automatiques",
      "Support technique standard"
    ],
    renewalPrice: "500 000 GNF/an",
    featuresRenewal: [
      "Hébergement du site",
      "Renouvellement du nom de domaine",
      "Maintenance technique (sécurité, mises à jour)",
      "Sauvegardes automatiques",
      "Maintien de l'email professionnel"
    ],
    note: "Les modifications de contenu, design ou structure ne sont pas incluses et sont facturées séparément sur devis.",
    isPopular: false,
    ctaText: "Demander un devis"
  },
  {
    id: "webapp",
    name: "Pack Application Web",
    target: "Pour startups, plateformes digitales et projets SaaS",
    price: "3 000 000 - 7 000 000 GNF",
    priceLabel: "Première année",
    featuresFirstYear: [
      "Analyse du besoin & architecture technique",
      "Développement frontend (React / Next.js)",
      "Développement backend (API, logique métier)",
      "Base de données (Supabase ou équivalent)",
      "Authentification et sécurité",
      "Déploiement sur infrastructure professionnelle",
      "Nom de domaine (1 an)",
      "Hébergement applicatif",
      "Sauvegardes automatiques",
      "Email(s) professionnel(s)",
      "Monitoring de base",
      "Support technique"
    ],
    renewalPrice: "900 000 GNF/an",
    featuresRenewal: [
      "Hébergement de l'application",
      "Infrastructure serveur",
      "Sauvegardes automatiques",
      "Maintenance technique",
      "Support standard"
    ],
    note: "Les évolutions fonctionnelles et nouvelles fonctionnalités font l'objet d'un devis séparé.",
    isPopular: true,
    ctaText: "Demander un devis"
  },
  {
    id: "mobileapp",
    name: "Pack Application Mobile",
    target: "Pour projets e-commerce, livraison et digitalisation terrain",
    price: "4 500 000 - 10 000 000 GNF",
    priceLabel: "Première année",
    featuresFirstYear: [
      "Conception UI/UX sur-mesure (Figma)",
      "Développement de l'application (Flutter/React Native)",
      "Développement du backend API & Base de données",
      "Publication sur Google Play & App Store",
      "Hébergement de l'API / Base de données (1 an)",
      "Nom de domaine de l'API (1 an)",
      "Sauvegardes automatiques des données",
      "Support & correction de bugs"
    ],
    renewalPrice: "1 200 000 GNF/an",
    featuresRenewal: [
      "Hébergement de l'API et Base de données",
      "Maintien des comptes développeurs (Apple/Google)",
      "Maintenance technique (mises à jour OS mineures)",
      "Sauvegardes automatiques",
      "Support standard"
    ],
    note: "Les nouvelles pages, ajouts de fonctionnalités ou modifications majeures de design font l'objet d'un devis séparé.",
    isPopular: false,
    ctaText: "Demander un devis"
  }
];

