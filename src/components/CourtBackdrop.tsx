import React from 'react';

const COLUMNS = [150, 250, 350, 450, 550, 650];

// Drawn courthouse at dusk for the hero banner. Decorative only.
export default function CourtBackdrop({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 20 860 620" className={className}>
      <defs>
        <radialGradient id="court-glow" cx="50%" cy="62%" r="50%">
          <stop offset="0" stopColor="#d3bf97" stopOpacity=".32" />
          <stop offset=".5" stopColor="#b5945b" stopOpacity=".16" />
          <stop offset="1" stopColor="#b5945b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="court-stone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3b3f4b" />
          <stop offset="1" stopColor="#282c37" />
        </linearGradient>
        <linearGradient id="court-column" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#1e222c" />
          <stop offset=".45" stopColor="#737582" />
          <stop offset="1" stopColor="#1c2029" />
        </linearGradient>
        <linearGradient id="court-door" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c9a566" stopOpacity=".75" />
          <stop offset="1" stopColor="#f0d9a8" stopOpacity=".95" />
        </linearGradient>
      </defs>
      <rect width="860" height="640" fill="url(#court-glow)" />
      {/* Dome */}
      <path d="M430 40v36" stroke="#d3bf97" strokeWidth="3" />
      <circle cx="430" cy="38" r="5" fill="#d3bf97" />
      <path d="M312 176C312 108 366 74 430 74s118 34 118 102Z" fill="url(#court-stone)" />
      <path d="M352 176c4-56 34-90 78-102M508 176c-4-56-34-90-78-102M430 74v102" stroke="#d3bf97" strokeOpacity=".25" fill="none" />
      <rect x="298" y="176" width="264" height="26" fill="#2a2e39" />
      {/* Pediment and beam */}
      <path d="M96 286 430 196l334 90Z" fill="url(#court-stone)" stroke="#d3bf97" strokeOpacity=".45" strokeWidth="2" />
      <g stroke="#d3bf97" strokeWidth="3" strokeLinecap="round" fill="none">
        <path d="M430 222v48M400 232h60M416 272h28" />
        <path d="M390 254l10-22 10 22a10 7 0 0 1-20 0ZM450 254l10-22 10 22a10 7 0 0 1-20 0Z" strokeWidth="2" />
      </g>
      <rect x="96" y="286" width="668" height="30" fill="#353945" />
      <path d="M96 316h668" stroke="#d3bf97" strokeOpacity=".5" strokeWidth="2" />
      {/* Lit interior */}
      <rect x="120" y="316" width="620" height="224" fill="#0e1118" />
      <rect x="386" y="372" width="88" height="168" fill="url(#court-door)" />
      <path d="M430 372v168" stroke="#7a5f33" strokeWidth="2" />
      {[212, 312, 512, 612].map((x) => (
        <rect key={x} x={x} y="386" width="36" height="92" fill="#d3bf97" opacity=".42" />
      ))}
      {COLUMNS.map((x) => (
        <g key={x}>
          <rect x={x} y="332" width="40" height="196" fill="url(#court-column)" transform={`translate(10)`} />
          <rect x={x + 2} y="318" width="56" height="14" fill="#3c404c" />
          <rect x={x + 2} y="526" width="56" height="14" fill="#3c404c" />
        </g>
      ))}
      {/* Steps, with light falling from the door */}
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={96 - i * 24} y={540 + i * 20} width={668 + i * 48} height="20" fill={i % 2 ? '#1c2029' : '#252933'} />
      ))}
      <path d="M386 540h88l74 100H312Z" fill="#f0d9a8" opacity=".2" />
    </svg>
  );
}
