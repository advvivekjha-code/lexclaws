import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import FloatingAssistant from './components/FloatingAssistant';

// Standalone Page Components
import AboutPage from './components/pages/AboutPage';
import ContactPage from './components/pages/ContactPage';
import ServicesShowcasePage from './components/pages/ServicesShowcasePage';
import ServiceDetailPage from './components/pages/ServiceDetailPage';
import BlogIndexPage from './components/pages/BlogIndexPage';
import BlogDetailPage from './components/pages/BlogDetailPage';
import PolicyPages from './components/pages/PolicyPages';
import IPC1860Page from './components/pages/IPC1860Page';

// Landing Page Section Blocks
import Hero from './components/Hero';
import About from './components/About';
import ServicesSection from './components/ServicesSection';
import PracticeAreasSection from './components/PracticeAreasSection';
import WhyChooseUs from './components/WhyChooseUs';
import ClientsSection from './components/ClientsSection';
import Testimonials from './components/Testimonials';
import ContactSection from './components/ContactSection';

export default function App() {
  const [currentHash, setCurrentHash] = useState(window.location.hash || '#/');

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentHash(window.location.hash || '#/');
      // Scroll smoothly to top on route change
      window.scrollTo({ top: 0, behavior: 'instant' as any });
    };

    window.addEventListener('hashchange', handleHashChange);
    // Execute immediately on load to sync initial hash
    handleHashChange();

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const renderContent = () => {
    // 1. Home / Landing Page
    if (currentHash === '#/' || currentHash === '') {
      return (
        <>
          <Hero />
          <About />
          <ServicesSection />
          <PracticeAreasSection />
          <WhyChooseUs />
          <ClientsSection />
          <Testimonials />
          <ContactSection />
        </>
      );
    }

    // 2. About Us Standalone Page
    if (currentHash === '#/about') {
      return <AboutPage />;
    }

    // 3. Services Showcase Catalogue
    if (currentHash === '#/services') {
      return <ServicesShowcasePage />;
    }

    // 4. Dynamic Single Service Detail Page (e.g. #/services/trademark)
    if (currentHash.startsWith('#/services/')) {
      return <ServiceDetailPage />;
    }

    // 5. Updates & Blog Post Index
    if (currentHash === '#/updates') {
      return <BlogIndexPage />;
    }

    // 6. Dynamic Blog Post Detail Reader (e.g. #/updates/account-freeze)
    if (currentHash.startsWith('#/updates/')) {
      return <BlogDetailPage />;
    }

    // 7. Contact Us Office Page
    if (currentHash === '#/contact') {
      return <ContactPage />;
    }

    // 8. Policy & Terms pages
    if (currentHash === '#/privacy' || currentHash === '#/terms' || currentHash === '#/refund') {
      return <PolicyPages />;
    }

    // 9. Interactive Bare Acts: Indian Penal Code 1860
    if (currentHash === '#/bareacts/ipc1860') {
      return <IPC1860Page />;
    }

    // Default Fallback to Landing Page
    return (
      <>
        <Hero />
        <About />
        <ServicesSection />
        <PracticeAreasSection />
        <WhyChooseUs />
        <ClientsSection />
        <Testimonials />
        <ContactSection />
      </>
    );
  };

  return (
    <div className="bg-[#FCFAF6] text-slate-800 min-h-screen relative font-sans antialiased overflow-x-hidden selection:bg-[#b5945b]/10 selection:text-[#826639]">
      
      {/* Primary Sticky Route-aware Header */}
      <Header />

      {/* Conditionally Rendered Content Block */}
      <main className="relative min-h-[60vh]">
        {renderContent()}
      </main>

      {/* Footer Block */}
      <Footer />

      {/* Sticky Dual Floating Actions Panel (WhatsApp + Phone AI Bot Assistant) */}
      <FloatingAssistant />

    </div>
  );
}
