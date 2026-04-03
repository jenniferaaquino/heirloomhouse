import React from 'react';
import Header from './Header';
import Hero from './Hero';
import BrandStrip from './BrandStrip';
import Process from './Process';
import FrameCatalog from './FrameCatalog';
import Configurator from './Configurator';
import Gallery from './Gallery';
import Workflow from './Workflow';
import Pricing from './Pricing';
import Footer from './Footer';

const AppLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#FAF9F6] font-sans text-[#2C3E50]" style={{ fontFamily: 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial' }}>
      <style>{`
        .font-serif { font-family: 'Cormorant Garamond', 'EB Garamond', Georgia, 'Times New Roman', serif; font-weight: 500; }
      `}</style>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&display=swap" rel="stylesheet" />

      <Header />
      <main>
        <Hero />
        <BrandStrip />
        <Process />
        <FrameCatalog />
        <Configurator />
        <Gallery />
        <Workflow />
        <Pricing />
      </main>
      <Footer />
    </div>
  );
};

export default AppLayout;
