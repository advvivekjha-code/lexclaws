import React from 'react';
import PageHeader from '../PageHeader';
import ServicesSection from '../ServicesSection';

export default function ServicesShowcasePage() {
  return (
    <div className="bg-[#FCFAF6] min-h-screen">
      <PageHeader
        label="What we do"
        title="Our services"
        intro="See the process, documents, government fees and usual timelines for each service."
      />
      <ServicesSection showAllByDefault={true} />
    </div>
  );
}
