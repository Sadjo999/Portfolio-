import React from 'react';

export interface Solution {
  id: string;
  title: string;
  description: string;
  benefit: string;
  iconName: string; // Dynamic icon rendering name from lucide-react
  features: string[];
  advantages: string[];
  faq: { question: string; answer: string }[];
  category: 'gestion' | 'web-mobile' | 'digitalisation';
}

export interface Sector {
  id: string;
  name: string;
  iconName: string;
  description: string;
  solutions: string[];
}

export interface Project {
  title: string;
  category: string;
  problem: string;
  solution: string;
  result: string;
  image: string;
  technologies: string[];
  resultsDetail: string[];
  isDemo: boolean;
}

export interface BlogArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface PricingTier {
  id: string;
  name: string;
  target: string;
  price: string;
  priceLabel: string;
  featuresFirstYear: string[];
  renewalPrice: string;
  featuresRenewal: string[];
  note: string;
  isPopular: boolean;
  ctaText: string;
}
