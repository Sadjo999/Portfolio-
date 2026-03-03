
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TechStack from './components/TechStack';
import About from './components/About';
import ProblemSection from './components/ProblemSection';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import TestimonialsSection from './components/TestimonialsSection';
import CTA from './components/CTA';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollNav from './components/ScrollNav';

function App() {
  return (
    <div className="min-h-screen bg-slate-50 selection:bg-blue-100 selection:text-blue-700">
      <ScrollNav />
      <Navbar />
      <main>
        <section id="hero">
          <Hero />
        </section>
        <TechStack />
        <About />
        <ProblemSection />
        <Services />
        <Portfolio />
        <TestimonialsSection />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
