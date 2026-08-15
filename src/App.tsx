import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductsSection } from './components/ProductsSection';
import { ProcessSection } from './components/ProcessSection';
import { AboutSection } from './components/AboutSection';
import { LeadershipSection } from './components/LeadershipSection';
import { GallerySection } from './components/GallerySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { MobileActionBar } from './components/MobileActionBar';

export const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col font-sans">
      {/* Sticky Navigation */}
      <Navbar />

      {/* Main Single Page Content */}
      <main className="flex-grow">
        {/* Hero & Capability Strip */}
        <Hero />

        {/* Products / What We Make */}
        <ProductsSection />

        {/* Process / How We Work */}
        <ProcessSection />

        {/* About Harpreet & Sons */}
        <AboutSection />

        {/* Manufacturing Leadership & Quality (Davinder Singh) */}
        <LeadershipSection />

        {/* Gallery / Our Work & Lightbox */}
        <GallerySection />

        {/* Contact / Quick Quote Request */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Fixed Mobile Action Bar */}
      <MobileActionBar />
    </div>
  );
};

export default App;
