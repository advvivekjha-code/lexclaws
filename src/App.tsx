import React, { lazy, Suspense, useState, useEffect } from 'react';
import { MotionConfig } from 'motion/react';
import { useSeo } from './hooks/useSeo';
import Header from './components/Header';
import Footer from './components/Footer';
import FloatingAssistant from './components/FloatingAssistant';

// Landing Page Section Blocks
import Hero from './components/Hero';
import About from './components/About';
import ServicesSection from './components/ServicesSection';
import PracticeAreasSection from './components/PracticeAreasSection';
import WhyChooseUs from './components/WhyChooseUs';
import ClientsSection from './components/ClientsSection';
import Testimonials from './components/Testimonials';
import ContactSection from './components/ContactSection';

// Standalone Page Components, loaded only when visited
const AboutPage = lazy(() => import('./components/pages/AboutPage'));
const ContactPage = lazy(() => import('./components/pages/ContactPage'));
const ServicesShowcasePage = lazy(() => import('./components/pages/ServicesShowcasePage'));
const ServiceDetailPage = lazy(() => import('./components/pages/ServiceDetailPage'));
const BlogIndexPage = lazy(() => import('./components/pages/BlogIndexPage'));
const BlogDetailPage = lazy(() => import('./components/pages/BlogDetailPage'));
const PolicyPages = lazy(() => import('./components/pages/PolicyPages'));
const IPC1860Page = lazy(() => import('./components/pages/IPC1860Page'));

const PAGE_SEO: Record<string, { title: string; description: string }> = {
  '#/': { title: 'Lex Claws | All in one legal solution', description: 'Legal help from Lex Claws, Delhi: litigation, trademark, company registration, GST, tax and cyber matters.' },
  '#/about': { title: 'About Us | Lex Claws', description: 'Meet the Lex Claws team and learn about our mission and vision.' },
  '#/services': { title: 'Legal Services | Lex Claws', description: 'Trademark, copyright, patent, company registration, GST, tax and other legal services from Lex Claws.' },
  '#/contact': { title: 'Contact Us | Lex Claws', description: 'Call, WhatsApp or email Lex Claws, near Tis Hazari Courts, Delhi.' },
  '#/privacy': { title: 'Privacy Policy | Lex Claws', description: 'How Lex Claws collects, uses and protects your data.' },
  '#/terms': { title: 'Terms of Service | Lex Claws', description: 'Terms for using the Lex Claws website.' },
  '#/refund': { title: 'Cancellation & Refund Policy | Lex Claws', description: 'Cancellation and refund terms for Lex Claws services.' },
  '#/bareacts/ipc1860': { title: 'Indian Penal Code, 1860 | Lex Claws', description: 'Key sections of the Indian Penal Code, 1860, with punishment and bail information.' },
};

// Service and article pages set their own title from their content.
function PageSeo({ title, description }: { title: string; description: string }) {
  useSeo({ title, description });
  return null;
}

function NotFound() {
  return (
    <div className="pt-36 pb-24 min-h-screen flex flex-col items-center justify-center text-center px-4">
      <PageSeo title="Page Not Found | Lex Claws" description="This page does not exist." />
      <h1 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900">Page Not Found</h1>
      <p className="text-sm text-slate-500 mt-2 mb-6">This page does not exist or has moved.</p>
      <a href="#/" className="bg-slate-900 hover:bg-[#826639] text-white text-xs font-bold uppercase tracking-wider py-3 px-5 rounded-lg transition-colors">
        Return to Home
      </a>
    </div>
  );
}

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

    return <NotFound />;
  };

  const seo = PAGE_SEO[currentHash];

  return (
    <MotionConfig reducedMotion="user">
    <div className="bg-[#FCFAF6] text-slate-800 min-h-screen relative font-sans antialiased overflow-x-hidden selection:bg-[#b5945b]/10 selection:text-[#826639]">
      
      {/* Primary Sticky Route-aware Header */}
      <Header />

      {/* Conditionally Rendered Content Block */}
      <main className="relative min-h-[60vh]">
        {seo && <PageSeo {...seo} />}
        <Suspense fallback={<div className="min-h-screen" aria-busy="true" />}>
          {renderContent()}
        </Suspense>
      </main>

      {/* Footer Block */}
      <Footer />

      {/* Sticky Dual Floating Actions Panel (WhatsApp + Phone AI Bot Assistant) */}
      <FloatingAssistant />

    </div>
    </MotionConfig>
  );
}
