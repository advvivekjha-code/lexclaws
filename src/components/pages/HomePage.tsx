import React, { useEffect, useState } from 'react';
import Hero from '../Hero';
import ProblemsSection from '../ProblemsSection';
import HowItWorks from '../HowItWorks';
import ServicesOverview from '../ServicesOverview';
import FaqContact from '../FaqContact';
import { PROBLEMS } from '../../problems';

export default function HomePage() {
  const [activeProblem, setActiveProblem] = useState(PROBLEMS[0].id);
  const [sheet, setSheet] = useState<string | null>(null);

  // The sheet adds a history entry, so the phone's back button closes it
  // instead of leaving the site.
  useEffect(() => {
    const handlePop = () => setSheet(null);
    window.addEventListener('popstate', handlePop);
    return () => window.removeEventListener('popstate', handlePop);
  }, []);

  const openSheet = (id: string) => {
    window.history.pushState({ sheet: true }, '');
    setSheet(id);
  };

  const closeSheet = () => {
    setSheet(null);
    if (window.history.state?.sheet) window.history.back();
  };

  const chooseProblem = (id: string) => {
    setActiveProblem(id);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById('problems')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <>
      <Hero onChooseProblem={chooseProblem} />
      <ProblemsSection
        active={activeProblem}
        onSelect={setActiveProblem}
        sheet={sheet}
        onOpenSheet={openSheet}
        onCloseSheet={closeSheet}
      />
      <HowItWorks />
      <ServicesOverview />
      <FaqContact />
    </>
  );
}
