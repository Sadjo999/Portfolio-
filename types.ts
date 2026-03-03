// Fix: Import React to provide the React namespace for type definitions
import React from 'react';

export interface Project {
  title: string;
  category: string;
  problem: string;
  solution: string;
  result: string;
  image: string;
}

export interface Service {
  title: string;
  benefit: string;
  icon: React.ReactNode;
  description: string;
  features: string[];
}
