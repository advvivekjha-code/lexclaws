import React, { useState } from 'react';
import Hero from '../Hero';
import ProblemsSection from '../ProblemsSection';
import HowItWorks from '../HowItWorks';
import ServicesOverview from '../ServicesOverview';
import FaqContact from '../FaqContact';

export default function HomePage() {
  const [activeProblem, setActiveProblem] = useState<string | null>(null);

  const showProblem = (id: string) => {
    setActiveProblem(id);
    // Wait for the answer to open so the scroll lands in the right place.
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const wide = window.matchMedia('(min-width: 1024px)').matches;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      document.getElementById(wide ? 'problems' : `problem-${id}`)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    }));
  };

  return (
    <>
      <Hero onChooseProblem={showProblem} />
      <ProblemsSection active={activeProblem} onSelect={setActiveProblem} />
      <HowItWorks />
      <ServicesOverview />
      <FaqContact />
    </>
  );
}
