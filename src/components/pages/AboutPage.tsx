import PageHeader from '../PageHeader';
import React from 'react';
import { ShieldCheck } from 'lucide-react';
import Reveal from '../Reveal';
import SectionHeading from '../SectionHeading';
import vivekJhaPhoto from '../../assets/team/vivek-jha.jpg';
import parvatiJhaPhoto from '../../assets/team/parvati-jha.jpg';
import priyaRanjanRoyPhoto from '../../assets/team/priya-ranjan-roy.jpg';
import chandanDemoPortrait from '../../assets/team/chandan-chaudhary-demo.svg';

// Without an image, the person's initials are shown.
const team: { name: string; role: string; bio: string; image?: string }[] = [
  {
    name: 'Vivek Jha',
    role: 'Founder',
    image: vivekJhaPhoto,
    bio: 'Advocate. Works on corporate litigation and cyber law matters.'
  },
  {
    name: 'Parvati Jha',
    role: 'Co-Founder',
    image: parvatiJhaPhoto,
    bio: 'Works on family matters, mediation and constitutional rights.'
  },
  {
    name: 'Priya Ranjan Roy',
    role: 'Co-Founder',
    image: priyaRanjanRoyPhoto,
    bio: 'Works on direct and indirect tax and commercial disputes.'
  },
  {
    name: 'Chandan Kr. Chaudhary',
    role: 'Executive Director',
    // Demo illustration: replace with his real photo.
    image: chandanDemoPortrait,
    bio: 'Manages compliance calendars, legal affairs and day-to-day operations.'
  }
];

export default function AboutPage() {
  return (
    <div className="bg-[#FCFAF6] min-h-screen">
      <PageHeader
        label="Who we are"
        title="About Lex Claws"
        intro="Advocates and consultants in Delhi who explain the law in simple words."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-20 md:space-y-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <Reveal className="space-y-5 text-base text-slate-600 leading-relaxed">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
              Legal help that is easy to follow
            </h2>
            <p>
              A notice, an FIR or a tax demand is stressful, and the language makes it worse. We read your papers, tell you what they mean, and set out the options you have.
            </p>
            <p>
              We work with individuals, families, startups and established businesses on civil, criminal, family, property, trademark, tax and company matters.
            </p>
            <p className="flex items-start gap-3 text-slate-700">
              <ShieldCheck aria-hidden="true" className="w-5 h-5 mt-1 shrink-0 text-[#826639]" />
              We keep your consultation, papers and messages confidential.
            </p>
          </Reveal>

          <Reveal>
            <div className="relative aspect-video w-full rounded-2xl overflow-hidden shadow-xl bg-slate-950">
              <iframe
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube.com/embed/PjoWWAl6uYQ"
                title="How to apply for trademark registration, by Lex Claws"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
            <p className="mt-3 text-sm text-slate-500">Watch: how to apply for trademark registration</p>
          </Reveal>
        </div>

        <Reveal className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 border-y border-[#b5945b]/25 py-12">
          <div>
            <h2 className="font-serif font-bold text-2xl text-slate-900">Our mission</h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              To bridge the gap between people and the legal system by providing clear, accessible, and trustworthy legal solutions.
            </p>
          </div>
          <div>
            <h2 className="font-serif font-bold text-2xl text-slate-900">Our vision</h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              A future where legal support is accessible, affordable and understandable for everyone, whatever their background or location.
            </p>
          </div>
        </Reveal>

        <div>
          <SectionHeading label="Our team" title="The people behind Lex Claws" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {team.map((person, i) => (
              <Reveal key={person.name} delay={i * 0.08} className="h-full">
                <div className="h-full bg-white border border-slate-200 rounded-2xl overflow-hidden flex sm:block">
                  <div className="w-28 shrink-0 sm:w-full sm:aspect-square bg-[#F5F1E6] overflow-hidden">
                    {person.image ? (
                      <img src={person.image} alt={person.name} loading="lazy" className="w-full h-full object-cover object-top" />
                    ) : (
                      <div aria-hidden="true" className="w-full h-full flex items-center justify-center font-serif font-bold text-3xl text-[#826639]">
                        {person.name.split(' ').map((part) => part[0]).filter((_, n, all) => n === 0 || n === all.length - 1).join('')}
                      </div>
                    )}
                  </div>
                  <div className="p-4 sm:p-5">
                    <h3 className="font-serif font-bold text-lg text-slate-900 leading-tight">{person.name}</h3>
                    <p className="mt-1 text-sm font-medium text-[#826639]">{person.role}</p>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">{person.bio}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
