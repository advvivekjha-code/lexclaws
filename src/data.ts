import { LegalService, PracticeArea, Testimonial, BlogPost, FAQItem } from './types';

export const BRAND_INFO = {
  name: 'Lex Claws',
  tagline: 'All in one legal solution',
  mission: 'To bridge the gap between people and the legal system by providing clear, accessible, and trustworthy legal solutions.',
  vision: 'To build a future where legal support is accessible, affordable, and understandable for everyone — regardless of their background or location.',
  phone: '+91 70656 67880',
  phoneRaw: '917065667880',
  email: 'contact.lexclaws@gmail.com',
  location: 'Tis Hazari Courts, Delhi, 110054, India',
  hours: 'Monday-Friday: 9AM - 7PM',
  whatsapp: 'https://wa.me/917065667880?text=Hello%20Lex%20Claws%2C%20I%20would%20like%20to%20get%20a%20legal%20consultation.',
  founded: 2022,
};

// Rich structure for our 11 services matching MD details
export interface RichService extends LegalService {
  badge: string;
  tagline: string;
  sections: {
    type: 'text' | 'list' | 'table' | 'steps';
    title: string;
    content?: string | string[];
    tableData?: {
      headers: string[];
      rows: string[][];
    };
  }[];
}

export const SERVICES_DATA: RichService[] = [
  {
    id: 'trademark',
    title: 'Trademark Registration',
    description: 'A trademark is a unique symbol, logo, word, phrase, or combination that identifies and distinguishes your goods or services from those of others in the marketplace. It grants the owner legal protection and exclusive rights to use the mark, helping to safeguard brand identity and prevent unauthorized use.',
    detailedPoints: [
      'Legal protection from infringement',
      'Exclusive rights to use the mark',
      'Builds brand identity and goodwill',
      'Asset for licensing/franchising',
      'Right to sue for infringement (Section 29)'
    ],
    icon: 'Award',
    category: 'cyber-ip',
    badge: 'Trademark',
    tagline: 'Protect your brand name and logo.',
    sections: [
      {
        type: 'text',
        title: 'What is a Trademark?',
        content: 'A trademark is a unique symbol, logo, word, phrase, or combination that identifies and distinguishes your goods or services from those of others in the marketplace. It grants the owner legal protection and exclusive rights to use the mark, helping to safeguard brand identity and prevent unauthorized use.'
      },
      {
        type: 'list',
        title: 'Why Register a Trademark?',
        content: [
          'Legal protection from infringement',
          'Exclusive rights to use the mark',
          'Builds brand identity and goodwill',
          'Asset for licensing/franchising',
          'Helps in legal remedies in case of misuse'
        ]
      },
      {
        type: 'list',
        title: 'Who Can Apply?',
        content: [
          'Individual',
          'Startup / Small business',
          'Partnership Firm',
          'LLP / Company',
          'Trust / Society'
        ]
      },
      {
        type: 'table',
        title: 'Types of Trademarks You Can Register',
        tableData: {
          headers: ['Type', 'Example'],
          rows: [
            ['Word Mark', 'TATA, AMUL, PEPSI'],
            ['Logo & Device Mark', 'Apple logo, Nike swoosh'],
            ['Slogan / Tagline', 'Just Do It™, Taste the Thunder™'],
            ['Sound Mark', 'ICICI jingle, Nokia tune'],
            ['Color Combination', 'Cadbury Purple'],
            ['Shape Mark', 'Coca-Cola bottle'],
            ['Collective / Certification Mark', 'ISI, AGMARK']
          ]
        }
      },
      {
        type: 'steps',
        title: 'Trademark Registration Process in India',
        content: [
          '1. Trademark Search (Optional but Recommended) — Search on the IP India Trademark Public Search to ensure the mark is unique.',
          '2. Filing the Trademark Application — File Form TM-A with the Trade Marks Registry. The online fee per class is ₹4,500 (individual, startup or small enterprise) or ₹9,000 (others).',
          '3. Allotment of Application Number — Instantly generated upon filing; can be tracked via IP India portal.',
          '4. Vienna Codification — Applicable to logo/device marks. Categorizes marks based on international classification.',
          '5. Examination Report — Issued by Trademark Examiner. May raise objections under Section 9 or 11.'
        ]
      },
      {
        type: 'table',
        title: 'Trademark Objections',
        tableData: {
          headers: ['Section', 'Meaning'],
          rows: [
            ['Section 9(1)(a)', 'Lack of distinctiveness'],
            ['Section 9(1)(b)', 'Descriptive or common terms'],
            ['Section 11', 'Similar/Identical to existing trademark'],
            ['Section 18(1)', 'Incorrect applicant details, classification']
          ]
        }
      },
      {
        type: 'text',
        title: 'Reply to Examination Report & Hearing',
        content: 'Reply to Examination Report must be filed within 1 month, containing legal grounds, proof of usage, and supporting documents. If objection is not resolved, a hearing is conducted by a Trademark Officer (in person or via video conferencing).'
      },
      {
        type: 'list',
        title: 'Publication & Opposition Process',
        content: [
          'Publication in Trademark Journal — If accepted, the mark is advertised in the Trademark Journal for 4 months to allow opposition by third parties.',
          'Opposition by Third Parties — Can be filed within 4 months of journal publication on grounds of similarity, likelihood to deceive, or bad faith. Process: Notice of Opposition → Counterstatement → Evidence → Hearing → Decision.'
        ]
      },
      {
        type: 'text',
        title: 'Registration, Certificate & Renewal',
        content: 'If no opposition is filed or decided in favor of the applicant, the trademark is registered and a certificate is issued. Valid for 10 years, renewable indefinitely. Can be renewed 6 months before expiry using Form TM-R (fee of ₹9,000 online per class).'
      },
      {
        type: 'list',
        title: 'Important Documents Required',
        content: [
          'For Individuals / Startups: Identity proof, Address proof, Logo (if any), Signed Form TM-48',
          'For Companies / LLPs: Incorporation Certificate, PAN Card, Logo (if any), Authorization letter, Form TM-48'
        ]
      },
      {
        type: 'table',
        title: 'Timeline for Complete Registration',
        tableData: {
          headers: ['Step', 'Time Taken'],
          rows: [
            ['Filing to Examination', 'Often 1–6 months'],
            ['Reply to Objection', '1 month'],
            ['Hearing', '2–6 months'],
            ['Journal Publication', '4 months'],
            ['Final Registration', '6–12 months']
          ]
        }
      },
      {
        type: 'list',
        title: 'Tips to Avoid Trademark Issues & FAQs',
        content: [
          'Always perform a thorough trademark search and avoid generic/descriptive names.',
          'Select the correct class based on NICE Classification.',
          'Can I use ™ before registration? — Yes. It shows you claim the mark; it does not mean the mark is registered.',
          'When can I use ®? — Only after registration is granted.',
          'Is trademark valid outside India? — No, requires separate filing or Madrid Protocol application.',
          'What happens if opposed? — Defend it through the opposition process.'
        ]
      }
    ]
  },
  {
    id: 'copyright',
    title: 'Copyright',
    description: 'Copyright is a legal right granted to the creator of original works (literary, artistic, musical, dramatic, cinematographic, software, etc.) to control the use of their creations. It protects original expression and not ideas, procedures, methods, or concepts.',
    detailedPoints: [
      'Legal evidence of creative ownership',
      'Enforcement & protection against piracy',
      'Basis for royalty or licensing agreements',
      'Useful for international protection'
    ],
    icon: 'FileCode',
    category: 'cyber-ip',
    badge: 'Copyright',
    tagline: 'Protect your writing, music, art, film or software.',
    sections: [
      {
        type: 'text',
        title: 'What is Copyright?',
        content: 'Copyright is a legal right granted to the creator of original works (literary, artistic, musical, dramatic, cinematographic, software, etc.) to control the use of their creations. It protects original expression and not ideas, procedures, methods, or concepts.'
      },
      {
        type: 'list',
        title: 'Works Protected Under Copyright',
        content: [
          'Literary works (books, articles, software/code)',
          'Musical works (composition, lyrics)',
          'Dramatic works (scripts, plays)',
          'Artistic works (paintings, drawings, photos, designs)',
          'Cinematograph films (movies, videos)',
          'Sound recordings (audio files, music)',
          'Computer software and databases'
        ]
      },
      {
        type: 'list',
        title: 'Why Register a Copyright?',
        content: [
          'Legal evidence of ownership',
          'Helps in enforcement & protection',
          'Basis for royalty or licensing',
          'Crucial for legal disputes or infringement',
          'Useful for international protection (via Berne Convention)'
        ]
      },
      {
        type: 'list',
        title: 'Who Can Apply for Copyright Registration?',
        content: [
          'Author or creator of the work',
          'Owner or assignee of the copyright',
          'Legal heir or representative'
        ]
      },
      {
        type: 'steps',
        title: 'Copyright Registration Process in India',
        content: [
          '1. Create Your Work — Keep original drafts and proof of creation.',
          '2. Prepare Documents — Form XIV, Statement of Particulars, 2 Copies of Work, NOC, Power of Attorney, Software source & object code.',
          '3. File the Application — File online; receive Diary Number & wait 30 days.',
          '4. Handle Objections — Respond if public or examiner raises objections.',
          '5. Examination — Reviewed by Copyright Examiner.',
          '6. Registration & Certificate — Official certificate issued on approval.'
        ]
      },
      {
        type: 'table',
        title: 'Government Fees (per work)',
        tableData: {
          headers: ['Work Type', 'Fee'],
          rows: [
            ['Literary, dramatic, musical or artistic work (including software)', '₹500'],
            ['Cinematographic films', '₹5,000'],
            ['Sound recordings', '₹2,000'],
            ['Literary or artistic work used on goods or services', '₹2,000']
          ]
        }
      },
      {
        type: 'text',
        title: 'Time Required & Validity Duration',
        content: 'Registration takes a minimum of 2–3 months (6–12 months if objections are raised). Duration: Lifetime of the creator + 60 years for literary, musical, and artistic works; 60 years from publication for cinematographic films and sound recordings.'
      },
      {
        type: 'list',
        title: 'Important Notes & Tips',
        content: [
          'Copyright does not protect names, titles or slogans; use a trademark for these. A logo can have both copyright and trademark protection.',
          'Registration is optional but recommended as legal evidence.',
          'International protection via Berne Convention.',
          'Tips: Retain proof of creation, check for plagiarism before applying, and register each version if significantly updated.'
        ]
      },
      {
        type: 'list',
        title: 'Legal Remedies for Infringement',
        content: [
          'Send cease & desist notice',
          'File civil suit (damages, injunction)',
          'File criminal complaint'
        ]
      }
    ]
  },
  {
    id: 'patent',
    title: 'Patent',
    description: 'A Patent is a statutory right granted by the Government of India to the inventor/applicant for an invention that is new, inventive, and industrially applicable. It allows the inventor to exclude others from using, making, selling, or importing the invention for 20 years from the filing date.',
    detailedPoints: [
      'Exclusive monopoly rights for 20 years',
      'Enables licensing and royalty income',
      'Boosts startup valuation and investor trust',
      'Legal enforcement against infringement'
    ],
    icon: 'Cpu',
    category: 'cyber-ip',
    badge: 'Patent',
    tagline: 'Protect a new invention for up to 20 years.',
    sections: [
      {
        type: 'text',
        title: 'What is a Patent?',
        content: 'A Patent is a statutory right granted by the Government of India to the inventor/applicant for an invention that is new, inventive, and industrially applicable. It allows the inventor to exclude others from using, making, selling, or importing the invention for 20 years from the filing date.'
      },
      {
        type: 'list',
        title: 'Who Can Apply?',
        content: [
          'Individual inventors',
          'Startups / Small entities',
          'Companies / Institutions',
          'Legal heirs or representatives of deceased inventors',
          'Assignees (employers/organizations)'
        ]
      },
      {
        type: 'table',
        title: 'Conditions for Patentability',
        tableData: {
          headers: ['Requirement', 'Description'],
          rows: [
            ['Novelty', 'Not disclosed in prior art globally'],
            ['Inventive Step', 'Not obvious to a skilled person'],
            ['Industrial Use', 'Capable of being made/used in industry'],
            ['Patentable Subject', 'Should not fall under Section 3 or 4 of the Act']
          ]
        }
      },
      {
        type: 'table',
        title: 'Non-Patentable Inventions (Section 3 & 4 Highlights)',
        tableData: {
          headers: ['Clause', 'Non-Patentable Subject'],
          rows: [
            ['Section 3(a)', 'Frivolous or contrary to public order'],
            ['Section 3(c)', 'Discoveries of scientific principles'],
            ['Section 3(d)', 'New use/form of known substance without enhancement'],
            ['Section 3(i)', 'Methods of treatment (humans/animals)'],
            ['Section 3(k)', 'Algorithms & computer programs per se'],
            ['Section 3(p)', 'Traditional knowledge'],
            ['Section 4', 'Atomic energy-related inventions']
          ]
        }
      },
      {
        type: 'table',
        title: 'Types of Patent Applications',
        tableData: {
          headers: ['Type', 'Use Case'],
          rows: [
            ['Provisional', 'Early-stage filing to secure priority date'],
            ['Complete', 'Final specification (must follow provisional within 12 months)'],
            ['Ordinary', 'Filed directly in India without claiming priority'],
            ['PCT National Phase', 'Entry in India via international PCT route'],
            ['Divisional', 'If original application has more than one invention'],
            ['Patent of Addition', 'For modifications/improvements to an existing patent']
          ]
        }
      },
      {
        type: 'list',
        title: 'Documents Required',
        content: [
          'Form 1 – Patent application',
          'Form 2 – Provisional/Complete specification',
          'Form 3 – Statement of foreign filings',
          'Form 5 – Declaration of Inventorship',
          'Form 9 – Early Publication request (optional)',
          'Form 18/18A – Request for Examination / Expedited',
          'Form 26 – Power of Attorney (if via agent)',
          'Drawings/Diagrams, Priority documents, and Fee Receipt'
        ]
      },
      {
        type: 'steps',
        title: 'Step-by-Step Patent Registration Process',
        content: [
          '1. Patent Search — Conduct a novelty check (IP India, WIPO, Google Patents).',
          '2. Draft Specification — Draft provisional or complete with claims, abstract, and diagrams.',
          '3. File Application — File online via ipindia.gov.in or physically.',
          '4. Publication — Automatically after 18 months or early via Form 9.',
          '5. Request for Examination — File Form 18 within 31 months of the priority or filing date, whichever is earlier (48 months for applications filed before 15 March 2024). Use Form 18A for expedited examination.',
          '6. Examination by Controller — Examiner issues First Examination Report (FER).',
          '7. Reply to FER — Respond within 6 months (extendable by 3 months).',
          '8. Hearing (if required) — Attend hearing and make representations.',
          '9. Grant of Patent — Certificate issued and published in Journal.',
          '10. Post-Grant Compliance — Annual renewal from 3rd year, file Form 27 once every three financial years.'
        ]
      },
      {
        type: 'table',
        title: 'Opposition & Timelines',
        tableData: {
          headers: ['Stage / Type', 'Timeframe / Detail'],
          rows: [
            ['Pre-grant Opposition', 'After publication, before grant (by any third party)'],
            ['Post-grant Opposition', 'Within 12 months after grant (by any interested party)'],
            ['Publication', '18 months from filing'],
            ['RFE Deadline (Form 18)', 'Within 31 months (48 months if filed before 15 March 2024)'],
            ['FER Response', '6 months (extendable by 3)']
          ]
        }
      },
      {
        type: 'table',
        title: 'Patent Fees (online filing)',
        tableData: {
          headers: ['Entity Type', 'Filing Fee', 'Examination Fee', 'Renewal Fee (Annual)'],
          rows: [
            ['Individual, startup, small entity or educational institution', '₹1,600', '₹4,000', '₹800–₹8,000'],
            ['All others', '₹8,000', '₹20,000', '₹4,000–₹40,000']
          ]
        }
      },
      {
        type: 'list',
        title: 'International Filing Options & Common Mistakes',
        content: [
          'PCT (Patent Cooperation Treaty) — Centralized filing; gives 30–31 months to enter countries.',
          'Paris Convention — File in member countries within 12 months of Indian application.',
          'Mistakes to Avoid: Missing Form 18 deadline, vague specification, failing to file Form 27, not responding to FER on time, over-disclosing before filing.'
        ]
      }
    ]
  },
  {
    id: 'secretarial-services',
    title: 'Secretarial Services',
    description: 'Secretarial services refer to professional support services provided to companies for handling legal, statutory, and regulatory compliances — especially under the Companies Act, 2013.',
    detailedPoints: [
      'Company Incorporation & Setup',
      'Board & General Meeting Services',
      'ROC Compliance Services',
      'Corporate Restructuring & LLP'
    ],
    icon: 'FileText',
    category: 'corporate',
    badge: 'Secretarial',
    tagline: 'ROC filings, board records and yearly company compliance.',
    sections: [
      {
        type: 'text',
        title: 'What Are Secretarial Services?',
        content: 'Secretarial services refer to professional support services provided to companies for handling legal, statutory, and regulatory compliances — especially under the Companies Act, 2013. These are often delivered by Company Secretaries (CS) or secretarial firms.'
      },
      {
        type: 'table',
        title: 'Scope of Secretarial Services',
        tableData: {
          headers: ['Area', 'Services Included'],
          rows: [
            ['Company Law Compliance', 'ROC filings, AGM/EGM, Board meetings, minutes'],
            ['Regulatory Approvals', 'Name approval, change of registered office, director changes'],
            ['Statutory Registers', 'Maintenance of registers like Register of Members, Directors'],
            ['Annual Filings', 'AOC-4, MGT-7, MGT-8, and other mandatory forms'],
            ['Event-Based Filings', 'Allotment, transfer, buyback of shares, etc.'],
            ['Corporate Governance', 'Ensuring legal & ethical business practices'],
            ['Advisory Services', 'Guidance on Companies Act, FEMA, SEBI, and LLP laws'],
            ['XBRL Filings', 'Filing financial statements in XBRL format'],
            ['Due Diligence Reports', 'Secretarial due diligence and audit'],
            ['Compliance Calendar', 'Providing timely updates/reminders on due dates']
          ]
        }
      },
      {
        type: 'list',
        title: 'Major Secretarial Services Provided',
        content: [
          '1. Company Incorporation & Setup (Drafting MOA/AOA, SPICe+ form, DSC/DIN, PAN/TAN/GST/PF/ESI).',
          '2. Board & General Meeting Services (Drafting notices, agendas, minutes, complying with SS-1 & SS-2).',
          '3. ROC Compliance Services (MGT-7, AOC-4, DIR-3 KYC, MGT-14).',
          '4. Corporate Restructuring (Merger, share transfer, private placement, rights/bonus issue).',
          '5. LLP Secretarial Services (LLP formation, LLP Agreement changes, Form 11 & Form 8).',
          '6. SEBI & Listing Compliances (LODR compliance, quarterly reports).',
          '7. Other Support Services (RBI/FEMA compliance, MSME registration, labour law filings).'
        ]
      },
      {
        type: 'table',
        title: 'Annual Compliance Calendar (Pvt Ltd Company)',
        tableData: {
          headers: ['Due Date', 'Compliance', 'Form'],
          rows: [
            ['Within 180 days of incorporation', 'Commencement of business', 'INC-20A'],
            ['30 April', 'MSME return for October to March', 'MSME-1'],
            ['30 June, once every three years', 'KYC of directors', 'DIR-3 KYC'],
            ['Within 30 days of the AGM', 'Financial statements', 'AOC-4'],
            ['Within 60 days of the AGM', 'Annual return', 'MGT-7 / MGT-7A'],
            ['31 October', 'MSME return for April to September', 'MSME-1']
          ]
        }
      },
      {
        type: 'list',
        title: 'Required Documents & Who Needs CS Services',
        content: [
          'Documents Required: COI, PAN of Company, MOA & AOA, Board Resolutions, Shareholder/Director details, DSC of Directors, Bank statements.',
          'Who Needs Services: Private & Public Limited Companies, Section 8 Companies, LLPs, Startups, NGOs.'
        ]
      }
    ]
  },
  {
    id: 'direct-taxes',
    title: 'Direct Tax Services',
    description: 'Direct taxes are paid directly to the government by individuals, firms, or organizations on whom it is imposed. We handle Income Tax, Corporate Tax, Capital Gains Tax, TDS compliance, and audits.',
    detailedPoints: [
      'Income Tax Return (ITR) Filing',
      'Tax Audit Services & TDS Compliance',
      'Tax Planning & Advisory',
      'Representation before Authorities'
    ],
    icon: 'Coins',
    category: 'corporate',
    badge: 'Direct Tax',
    tagline: 'Income tax returns, TDS and replies to tax notices.',
    sections: [
      {
        type: 'text',
        title: 'What are Direct Taxes?',
        content: 'Direct taxes are those that are directly paid to the government by individuals, firms, or organizations on whom it is imposed. It cannot be shifted to others. The most common types are Income Tax, Corporate Tax, and Capital Gains Tax. The Income-tax Act, 2025 replaced the 1961 Act from 1 April 2026. Section and form numbers on this page are from the 1961 Act, which still applies to earlier years.'
      },
      {
        type: 'list',
        title: 'Types of Direct Taxes in India',
        content: [
          '1. Income Tax — Paid by individuals, HUFs, AOPs, BOIs, etc. based on annual income slabs.',
          '2. Corporate Tax — Paid by companies on net profit (the rate depends on the type of company and the regime it chooses).',
          '3. Minimum Alternate Tax (MAT) — A minimum tax on book profit for certain companies.',
          '4. Capital Gains Tax — On profits from sale of land, shares, gold, etc. (Short & Long-term).',
          '5. Securities Transaction Tax (STT) — Tax on trading in registered securities.'
        ]
      },
      {
        type: 'table',
        title: 'Scope of Direct Tax Services',
        tableData: {
          headers: ['Service', 'Description'],
          rows: [
            ['PAN & TAN Registration', 'Required for filing tax returns and TDS compliances'],
            ['Income Tax Return (ITR) Filing', 'Filing of ITRs for individuals, firms, LLPs, companies'],
            ['Tax Audit Services', 'For businesses with turnover above prescribed limits (under Sec 44AB)'],
            ['Advance & Self-Assessment Tax', 'Calculation and payment support'],
            ['TDS Compliance', 'TDS deduction, return filing (Form 24Q, 26Q), issuance of Form 16/16A'],
            ['Tax Planning & Advisory', 'Legal ways to minimize tax burden and optimize tax efficiency'],
            ['Representation Services', 'Before Income Tax Authorities for scrutiny, reassessment, appeal'],
            ['Handling Notices', 'Responding to 143(1), 142(1), 148 notices, etc.'],
            ['Form 15CA/CB Filing', 'For remittances outside India'],
            ['Capital Gains & Rectification', 'Calculation of assets profits, filing rectification u/s 154']
          ]
        }
      },
      {
        type: 'table',
        title: 'Important Forms & Due Dates',
        tableData: {
          headers: ['Compliance / Form', 'Due Date / Purpose'],
          rows: [
            ['ITR-1 and ITR-2 (salary, no business income)', '31 July'],
            ['ITR-3 and ITR-4 (business, no audit)', '31 August'],
            ['ITR (audit cases)', '31 October'],
            ['TDS Payment', '7th of next month (30 April for March)'],
            ['TDS Return Filing', 'Quarterly (31st July, 31st Oct, 31st Jan, 31st May)'],
            ['Advance Tax Installments', '15th June, 15th Sept, 15th Dec, 15th March'],
            ['Form 16 / 16A', 'TDS certificates from employers/deductors'],
            ['Form 3CD', 'Tax audit report']
          ]
        }
      },
      {
        type: 'table',
        title: 'Penalties for Non-Compliance',
        tableData: {
          headers: ['Default', 'Penalty / Interest'],
          rows: [
            ['Late ITR Filing', '₹1,000 to ₹5,000 under Section 234F'],
            ['TDS Non-filing', '₹200 per day under Section 234E'],
            ['Underreporting of Income', '50%-200% of tax due'],
            ['Non-payment of Advance Tax', 'Interest under Sections 234B and 234C']
          ]
        }
      }
    ]
  },
  {
    id: 'gst',
    title: 'Indirect Tax Services / GST',
    description: 'Goods and Services Tax (GST) is a comprehensive indirect tax levied on the supply of goods and services in India. We handle registration, monthly/annual return filings, and dispute resolutions.',
    detailedPoints: [
      'Fast GST registration and GSTIN setup',
      'Monthly GSTR-1 and GSTR-3B filings',
      'Input Tax Credit (ITC) optimization',
      'Handling of GST notices and cancellations'
    ],
    icon: 'FileCheck',
    category: 'corporate',
    badge: 'GST',
    tagline: 'GST registration, returns and replies to notices.',
    sections: [
      {
        type: 'text',
        title: 'What is GST Registration?',
        content: 'Goods and Services Tax (GST) is a comprehensive indirect tax levied on the supply of goods and services in India. GST Registration is mandatory for certain businesses and optional (voluntary) for others to avail input tax benefits.'
      },
      {
        type: 'table',
        title: 'Who Needs GST Registration?',
        tableData: {
          headers: ['Criteria', 'Threshold Limit'],
          rows: [
            ['Turnover for Goods (Normal States)', 'Above ₹40 Lakhs'],
            ['Turnover for Services', 'Above ₹20 Lakhs'],
            ['Special category states', 'Lower limits, from ₹10 Lakhs; varies by state'],
            ['Interstate supply', 'Goods: mandatory in most cases. Services: usual turnover limit applies'],
            ['E-commerce Sellers (Amazon, Flipkart)', 'Usually mandatory; some small sellers are exempt'],
            ['Casual / Non-resident taxable persons', 'Mandatory'],
            ['Input Service Distributor (ISD)', 'Mandatory'],
            ['Reverse Charge Mechanism (RCM)', 'Mandatory']
          ]
        }
      },
      {
        type: 'list',
        title: 'Required Documents for GST',
        content: [
          'Proprietorship: PAN Card, Aadhaar Card, Photo, Address proof of business (Electricity bill/Rent agreement), Bank details (Cancelled cheque/Passbook).',
          'Partnership/LLP: PAN of Partnership/LLP, Deed/Agreement, PAN & Aadhaar of Partners, Business Address proof, Bank details.',
          'Pvt Ltd Company: PAN of Company, COI, MOA & AOA, PAN & Aadhaar of Directors, Board Resolution, Address proof, Bank details.'
        ]
      },
      {
        type: 'steps',
        title: 'Step-by-Step GST Registration Process',
        content: [
          '1. Visit GST Portal (www.gst.gov.in) and click on “New Registration”.',
          '2. Fill Part A: Legal Name (as per PAN), PAN, Email, and Mobile (for OTP).',
          '3. Receive TRN (Temporary Reference Number) and open Part B.',
          '4. Fill Part B: Business details, Promoter details, Place of business, upload documents.',
          '5. Verification via DSC/EVC and generate 15-digit ARN.',
          '6. Scrutiny takes 3–7 working days, followed by GSTIN issuance.'
        ]
      },
      {
        type: 'table',
        title: 'GST Return Filing Forms',
        tableData: {
          headers: ['Form', 'Purpose', 'Frequency'],
          rows: [
            ['GSTR-1', 'Outward Supplies', 'Monthly or quarterly'],
            ['GSTR-3B', 'Summary Return', 'Monthly or quarterly'],
            ['GSTR-4', 'For Composition Dealers', 'Annually'],
            ['GSTR-9', 'Annual Return', 'Annually'],
            ['GSTR-9C', 'Reconciliation Statement', 'Annually (turnover > ₹5 Cr)']
          ]
        }
      },
      {
        type: 'table',
        title: 'Penalties & Benefits of GST',
        tableData: {
          headers: ['Offense / Benefit', 'Statutory Penalty / Value'],
          rows: [
            ['Not registering under GST (if liable)', '₹10,000 or 100% of tax due (whichever is higher)'],
            ['Late registration', 'Interest @ 18% p.a. on tax payable'],
            ['Wrong declaration', 'Up to ₹25,000 fine'],
            ['Key Benefits', 'Legal status as supplier, pass ITC, register on e-commerce, expand PAN India']
          ]
        }
      }
    ]
  },
  {
    id: 'bookkeeping',
    title: 'Bookkeeping',
    description: 'Bookkeeping is the systematic recording, organizing, and tracking of a business’s financial transactions on a daily basis. It’s the foundation of accounting and financial reporting.',
    detailedPoints: [
      'Recording sales & purchase invoices',
      'Daily receipts & payments ledger entry',
      'Bank and credit card reconciliations',
      'Payroll and year-end financials'
    ],
    icon: 'BookOpen',
    category: 'corporate',
    badge: 'Bookkeeping',
    tagline: 'Day-to-day books of account for your business.',
    sections: [
      {
        type: 'text',
        title: 'What is Bookkeeping?',
        content: 'Bookkeeping is the systematic recording, organizing, and tracking of a business’s financial transactions on a daily basis. It’s the foundation of accounting and financial reporting.'
      },
      {
        type: 'list',
        title: 'Types of Bookkeeping Systems',
        content: [
          'Single-Entry Bookkeeping — One-sided entry (like a personal checkbook). Suitable for small businesses.',
          'Double-Entry Bookkeeping — Every transaction affects two accounts (debit & credit). Standard system for commercial entities.'
        ]
      },
      {
        type: 'list',
        title: 'Key Components & Common Tasks',
        content: [
          'Components: Chart of Accounts (COA), Journals (date-wise entry), Ledgers (categorized summary), Trial Balance, and Financial Statements (P&L, Balance Sheet, Cash Flow).',
          'Tasks: Recording invoices, managing receipts/payments, bank reconciliation, payroll processing, tax computation, and generating reports.'
        ]
      },
      {
        type: 'table',
        title: 'Manual vs. Online Bookkeeping',
        tableData: {
          headers: ['Manual Bookkeeping', 'Online Bookkeeping'],
          rows: [
            ['Paper records', 'Cloud-based software (Tally, Zoho Books, QuickBooks, Busy, Xero)'],
            ['Time-consuming', 'Real-time updates & automated entries'],
            ['Prone to errors', 'Automated calculations'],
            ['No backup', 'Auto-backup & secure data']
          ]
        }
      },
      {
        type: 'list',
        title: 'Benefits and Tax Importance',
        content: [
          'Better financial control, easier tax filing, simplified audits, decision-making, and bank loan documentation.',
          'Crucial for GST, TDS, Income Tax compliance, and ROC filings.'
        ]
      }
    ]
  },
  {
    id: 'registration',
    title: 'Registration Services',
    description: 'Comprehensive business registration services, licensing, certifications, and compliance of statutory labour laws.',
    detailedPoints: [
      'PF & ESI Registration & Returns',
      'Shop & Establishment Registration',
      'Udyam (MSME) registration',
      'Import Export Code (IEC) & FSSAI licenses'
    ],
    icon: 'FileCheck',
    category: 'corporate',
    badge: 'Registrations',
    tagline: 'Business registrations and the filings that follow.',
    sections: [
      {
        type: 'list',
        title: 'Other Registration Services Offered',
        content: [
          'Provident Fund (PF) & Employee State Insurance (ESI) Registration — Complete registration, return filing, representation before the Labour Commissioner, PF withdrawals, and compliance of Bonus, Gratuity, and labour laws.',
          'Shop & Establishment Registration — New applications, renewals, or filing of changes in Address/Name.',
          'Udyam (MSME) Registration — Fast government registration to secure credit benefits.',
          'Import Export Code (IEC) — Secured from DGFT for import-export business.',
          'Start-up Registration — Formulating Startup India profiles for tax benefits.',
          'FSSAI Registration/License — Standard food license, renewals, or modifications.',
          'ISO & NSIC Registration — Secure international standards and government tender privileges.',
          'Digital Signature Certificate (DSC) — Issuance of high-security Class-3 keys.'
        ]
      }
    ]
  },
  {
    id: 'traffic-challan',
    title: 'Traffic Challan',
    description: 'A Traffic Challan is a legal notice issued by the traffic police for violating traffic rules under the Motor Vehicles Act, 1988. We help contest wrongfully issued challans, manage court summons, and handle RTO blacklistings.',
    detailedPoints: [
      'Evaluation of wrong physical/e-challans',
      'Representation in court for traffic summons',
      'Help with contesting penalties',
      'Liaison for vehicle blacklists & impounds'
    ],
    icon: 'Car',
    category: 'litigation',
    badge: 'Challan',
    tagline: 'Help with e-challans and traffic court summons.',
    sections: [
      {
        type: 'text',
        title: 'What is a Traffic Challan?',
        content: 'A Traffic Challan is a legal notice issued by the traffic police for violating traffic rules under the Motor Vehicles Act, 1988. It can be a physical Paper Challan or an automated camera-generated E-Challan (using CCTV, speed cameras, ANPR, etc.).'
      },
      {
        type: 'table',
        title: 'Common Traffic Fines (your state may set different amounts)',
        tableData: {
          headers: ['Violation', 'Fine Amount'],
          rows: [
            ['Driving without a license', '₹5,000'],
            ['Drunk driving', '₹10,000 + Jail up to 6 months'],
            ['Overspeeding', '₹1,000–₹2,000 (LMV), ₹2,000–₹4,000 (HMV)'],
            ['Red light jumping', '₹1,000–₹5,000'],
            ['Not wearing helmet/seatbelt', '₹1,000'],
            ['Using phone while driving', '₹1,000–₹5,000'],
            ['Driving without insurance', '₹2,000'],
            ['Dangerous driving', '₹1,000–₹5,000; up to ₹10,000 if repeated'],
            ['Overloading goods', '₹20,000 + ₹2,000 per extra tonne'],
            ['Extra passengers', '₹200 per extra passenger'],
            ['Not giving way to emergency vehicles', '₹10,000']
          ]
        }
      },
      {
        type: 'list',
        title: 'Legal Consequences & Timelines',
        content: [
          'For challans issued from late January 2026, you have 45 days to pay or contest. If you do nothing, the challan is treated as accepted.',
          'If left unpaid, it results in: Court summons, License suspension, Vehicle impounding, Higher penalties or jail, or Blacklisting of the vehicle on the RTO network.'
        ]
      },
      {
        type: 'steps',
        title: 'How to Check, Pay, and Contest E-Challans',
        content: [
          '1. Check & Pay Online — Search on Parivahan Portal (echallan.parivahan.gov.in) using vehicle/challan number. Pay via UPI, Net Banking, or mobile apps (Paytm, GPay).',
          '2. Contest a Wrong Challan — Collect proof (CCTV footage, GPS data, etc.), file a dispute on the traffic website, or approach the Traffic Court with evidence.'
        ]
      }
    ]
  }
];

export const PRACTICE_AREAS: PracticeArea[] = [
  { id: 'pa-1', name: 'Criminal Cases', description: 'Bails, FIR matters, trials, appeals, and white-collar defense.', iconName: 'Shield' },
  { id: 'pa-2', name: 'Civil Litigation', description: 'Property ownership disputes, recovery suits, injunctions, and civil appeals.', iconName: 'Activity' },
  { id: 'pa-3', name: 'Family Disputes', description: 'Divorces, maintenance files, mutual settlement resolutions, and domestic filings.', iconName: 'HeartHandshake' },
  { id: 'pa-4', name: 'Corporate Legal Support', description: 'Startups advisory, vendor agreements, compliance certifications, and company guidelines.', iconName: 'Building' },
  { id: 'pa-5', name: 'Intellectual Property', description: 'Trademarks, copyrights, trade secrets, show-cause replies, and copyright registry.', iconName: 'Sparkles' },
  { id: 'pa-6', name: 'Cyber Complaints', description: 'Advising on identity misuse, social abuse defenses, and financial network frauds.', iconName: 'Fingerprint' },
  { id: 'pa-7', name: 'Consumer Matters', description: 'Filing complaints in consumer forums, challenging poor service delivery, and securing refunds.', iconName: 'ShoppingBag' },
  { id: 'pa-8', name: 'Documentation Work', description: 'Statutes drafting, affidavits, sale deeds, lease registrations and legal opinion papers.', iconName: 'Scroll' },
  { id: 'pa-9', name: 'Arbitration & Settlement', description: 'Alternative dispute resolution outside litigation routes for corporate/private matters.', iconName: 'Scale' },
  { id: 'pa-10', name: 'Legal Notices', description: 'Drafting of formal legal warnings, demand notices, and responses to statutory warnings.', iconName: 'MailWarning' }
];

export const WHY_CHOOSE_US_DATA = [
  {
    title: 'You will know where you stand',
    description: 'We tell you the strong points, the weak points and the risks, even when it is not what you hoped to hear.',
    icon: 'Eye'
  },
  {
    title: 'You will know the cost first',
    description: 'We tell you our fees and the likely court or government charges before any work begins.',
    icon: 'Wallet'
  },
  {
    title: 'Your matter stays private',
    description: 'What you tell us and the papers you share are kept confidential.',
    icon: 'Lock'
  },
  {
    title: 'You will not be left guessing',
    description: 'We tell you about dates, filings and what happens next.',
    icon: 'MessagesSquare'
  },
  {
    title: 'You will understand every step',
    description: 'No heavy legal words. We explain in simple Hindi or English until it is clear.',
    icon: 'UserCheck'
  },
  {
    title: 'You can reach us from anywhere',
    description: 'Meet us at Tis Hazari Courts, or talk by phone or video and share papers online.',
    icon: 'Video'
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 't-1',
    name: 'Sumit Pal',
    role: 'Startup Founder',
    content: 'Lexclaws helped us incorporate our startup quickly and efficiently. Highly recommended for secretarial and legal services.',
    rating: 5,
    date: 'April 2026'
  },
  {
    id: 't-2',
    name: 'Sumit Kumar',
    role: 'Owner of Universe Unveiled',
    content: 'Professional team with great expertise in GST and taxation matters. Smooth and timely filings.',
    rating: 5,
    date: 'March 2026'
  },
  {
    id: 't-3',
    name: 'Amit Kumar',
    role: 'Owner of Decorfy',
    content: 'Excellent service in company formation and ROC filings. Very responsive and reliable firm.',
    rating: 5,
    date: 'February 2026'
  },
  {
    id: 't-4',
    name: 'Himanshu Gupta',
    role: 'Owner of Khairiyat',
    content: 'Lexclaws handled our income tax appeals with precision. Very satisfied with their legal support.',
    rating: 5,
    date: 'May 2026'
  }
];

export const BLOGS_DATA: BlogPost[] = [
  {
    id: 'account-freezing',
    title: '🔒 What Is Account Freezing in India?',
    excerpt: 'A frozen bank account means restricted access to your funds and transactions. Read this detailed guide on reasons and legal unfreezing routes.',
    category: 'Common Problems',
    date: 'Jan 30, 2026',
    readTime: '5 min read',
    content: `### What Is Account Freezing in India?

A **frozen bank account** means the bank or a government authority has **restricted access to your funds and transactions**. When an account is frozen, it means your bank puts restrictions on your account so that you **cannot freely use your money**. This is usually done to protect the banking system, comply with the law, or prevent misuse of funds.

*   ❌ You cannot withdraw cash
*   ❌ You cannot transfer money (UPI, NEFT, RTGS, IMPS)
*   ❌ Cheques and debit cards stop working
*   ✅ You *may sometimes still receive credits* (money coming in), but you cannot use the funds until the freeze is lifted.

---

### Common Reasons Why Bank Accounts Are Frozen in India

#### ⚖️ 1. Legal or Government Orders
Banks must freeze accounts when directed by:
*   Courts of competent jurisdiction
*   Income Tax Department
*   GST authorities
*   Police, Cyber Cell, or Enforcement agencies (e.g., ED)
This usually happens during active investigations, debt recovery proceedings, or formal attachment of property.

#### 🚨 2. Suspicious or Fraud-Related Transactions
If the bank notices:
*   Sudden high-value transactions inconsistent with your profile
*   Repeated unknown credits and subsequent rapid debits
*   Direct or indirect links to online fraud or cybercrime investigations (e.g., reports filed via national cybercrime helpline 1930)
The account may be frozen as a **precautionary safety step** even before a final verdict on guilt.

#### 🧾 3. KYC Not Completed or Outdated
Banks are legally mandated to keep customer records up-to-date. Your account may be frozen if:
*   PAN or Aadhaar is not linked
*   Address proof or identity proofs are outdated
*   KYC was never fully completed
This is one of the **most common and easiest** issues to resolve.

#### 💰 4. Loan Default or Bank Dues
If you have outstanding unpaid loans, credit card EMIs, or overdrafts **with the same bank**, the bank may execute their right to set-off and restrict your account until dues are cleared.

#### 💤 5. Long Period of Inactivity (Dormant Account)
If there is **no transaction for 2 years or more**, the bank may mark the account dormant and place a debit freeze to prevent fraudulent misuse.

---

### How to De-Freeze (Unfreeze) Your Bank Account in India

The exact process varies depending on *why* the account was frozen, but generally includes the following **main ways**:

#### 📞 1. Contact Your Bank Immediately
*   Visit your home branch immediately or contact customer care.
*   **Ask the bank: "Why is my account frozen?"** and ask for the freezing agency details (such as the Cyber Cell case/notice reference number).
*   Request a written, email, or SMS explanation with details.

#### 📄 2. Complete KYC or Resolve Compliance Issues
If the freeze is due to missing documents:
*   Submit the required documents (PAN, Aadhaar, address proof) to the branch.
*   Complete biometric or video KYC verification.
*   Once successfully verified, the bank typically lifts the debit freeze within 24-48 hours.

#### 💰 3. Clear Outstanding Debts or Dues
If the freeze is because of unpaid bank dues, simply clear the outstanding amount or negotiate a structured settlement with the bank.

#### ⚖️ 4. Legal or Police Freeze — Follow Legal Route
If the account is frozen due to a court case, tax attachment, or cybercrime investigation:
*   Contact the concerned investigating officer (IO) or department.
*   Submit written explanations, transactions logs, and supporting documents.
*   Obtain a formal **written order or No Objection Certificate (NOC)** for the removal of the freeze.
*   The bank will unfreeze *only* after receiving official clearance directly from the authorities or an order from the Court.
*   *Legal assistance is strongly advised in cybercrime and tax attachments.*

#### 👩‍⚖️ 5. Legal Remedies / Banking Ombudsman
If the bank delays or refuses to unfreeze your account without a valid, legally substantiated reason, you can file an official complaint with the **Banking Ombudsman** under the RBI Integrated Ombudsman Scheme, or approach the Consumer Court/High Court.

---

### Quick Summary of Practical Steps
1.  **Identify Reason**: Contact the bank to get the exact reason and authority details.
2.  **Submit KYC / Clear Dues**: If it is a minor compliance issue, furnish documents immediately.
3.  **Get NOC**: If it is a legal/police block, coordinate with authorities to submit proof and get a formal NOC.
4.  **Follow Up**: Keep written logs and applications of all interactions until access is restored.`
  },
  {
    id: 'wrongful-termination',
    title: 'Wrongful Termination in Indian Companies?',
    excerpt: 'Fired unfairly or without proper process? Learn your rights under the new labour codes and your state’s Shops and Establishments Act.',
    category: 'Employee',
    date: 'Jan 22, 2026',
    readTime: '4 min read',
    content: `### What Is Wrongful Termination?

**Wrongful termination** means **removing an employee from a job unfairly or illegally**. It happens when a company fires an employee **without following Indian labour laws, without following the job contract, or without giving a fair chance to the employee**.

In simple words, if a company ends your job **without a proper reason or proper process**, it constitutes wrongful termination.

---

### Common Situations Where Termination Is Wrongful

An employee's termination may be classified as wrongful in the following cases:

1.  **Fired Without Notice or Salary**: The company does not provide the contractually mandated **notice period** (usually 1 to 3 months) or **salary instead of notice** as mentioned in the appointment letter.
2.  **Fired Without Proper Reason**: Firing without any proof of misconduct, poor performance evaluations, or genuine business redundancies.
3.  **Breach of Job Contract**: Terminating the employee in direct violation of the appointment letter, company policies, or service conditions.
4.  **No Fair Enquiry for Misconduct**: Accusing the employee of fraud, theft, or misconduct but conducting no domestic enquiry, denying them a chance to present defenses.
5.  **Retaliatory Firing**: Firing because the employee complained about sexual harassment (PoSH), reported illegal activities (whistleblowing), took authorized maternity leave, or joined a registered trade union.
6.  **Discriminatory Termination**: Firing an employee based on gender, pregnancy, religion, caste, or disability.

---

### Laws That Protect Employees in India

Different laws protect employees depending on their job role:

#### 🔹 Industrial Relations Code, 2020
This Code replaced the Industrial Disputes Act, 1947 from 21 November 2025. Cases already filed under the old Act continue.

Applies mainly to **workers, factory laborers, clerical, and technical staff** (defined as "workers").
*   Termination is illegal if the employer fails to provide mandatory notice or retrenchment compensation.
*   Workers can seek **reinstatement with full back wages**, or significant compensation, before the Labour Court or Industrial Tribunal.

#### 🔹 Shops and Establishments Act (State-Specific)
Covers the majority of **private office employees, IT professionals, and retail workers**.
*   Rules differ by state. Many states require about one month of notice (or pay instead) and a reasonable cause for ending service.

#### 🔹 Maternity protection (Code on Social Security, 2020)
Filing a discharge notice or firing a female employee during her pregnancy or statutory maternity leave is **strictly illegal** and carries criminal penalties for employers.

#### 🔹 Indian Contract Act, 1872
If the employer breaks the agreed-upon job contract or terms, the employee can sue for damages, unpaid salary dues, and breach of agreement in Civil Courts.

---

### Legal Remedies: What Can an Employee Do?
*   **Send a Legal Notice**: Send a formal legal warning through an advocate demanding reinstatement, salary dues, or retrenchment compensation.
*   **Approach the Labour Commissioner**: Ask for conciliation under the Industrial Relations Code.
*   **Approach the Labour Court or Tribunal**: Seek relief like reinstatement, damages, or payout of outstanding dues.
*   **Approach Civil Courts**: For employees in managerial or supervisory roles (who are not "workers" under the Code), filing a civil suit for damages is the primary legal remedy.`
  },
  {
    id: 'divorce-filing',
    title: 'How to File Divorce in India',
    excerpt: 'A step-by-step look at Mutual Consent vs Contested Divorce under Indian family laws, timelines, and required documents.',
    category: 'Family Issues',
    date: 'Jan 06, 2026',
    readTime: '6 min read',
    content: `### How to File Divorce in India

Filing for divorce in India depends mainly on **how you want to divorce** (mutual consent or contested) and **under which law your marriage falls**. Here’s a clear, step-by-step explanation.

---

### 1. Identify the Applicable Marriage Law
Indian family law is heavily categorized by religion:
*   **Hindus, Sikhs, Jains, Buddhists**: Governed by the *Hindu Marriage Act, 1955*.
*   **Muslims**: Governed by *Muslim Personal Law / Dissolution of Muslim Marriages Act, 1939*.
*   **Christians**: Governed by the *Divorce Act, 1869*.
*   **Inter-Religion / Court Marriages**: Governed by the *Special Marriage Act, 1954*.

---

### 2. Types of Divorce in India

#### A. Mutual Consent Divorce (Fast & Collaborative)
*   **Requirements**: Both partners must live separately for at least 1 year, and establish mutual agreement on three elements: alimony/maintenance, child custody arrangements, and division of shared property.
*   **Timeline**: 6 months to 1 year. The mandatory 6-month cooling-off period can sometimes be waived by the court based on specific supreme court guidelines.

#### B. Contested Divorce (Adversarial)
Filed by one spouse when the other disagrees, based on statutory grounds:
*   **Cruelty**: Mental or physical harm.
*   **Adultery**: Partner having voluntary sexual intercourse outside marriage.
*   **Desertion**: Abandonment without reasonable cause for at least 2 consecutive years.
*   **Conversion**: Changing religion.
*   **Unsoundness of Mind**: Incurable mental illness.
*   **Domestic Violence** or criminal records.
*   **Timeline**: 2 to 5 years or more.

---

### 3. Step-by-Step Legal Process
1.  **Hire a Family Advocate**: Retain competent legal counsel to draft the petition.
2.  **File Petition in Family Court**: Submitted to the family court in the jurisdiction where marriage was solemnized or where the couple last lived together.
3.  **Court Summons / Notice**: Spouses receive official notices to appear.
4.  **Mediation / Counselling**: Court-mandated attempts to explore reconciliation.
5.  **Hearings & Recording Evidence**: If contested, trials involve examination of witnesses, records, and allegations.
6.  **Final Judgment & Decree**: Court grants the dissolution order.

---

### 4. Important Documents Required
*   Marriage Certificate or Wedding Invitation card.
*   Address proofs and identity proofs of both spouses.
*   Wedding photographs.
*   Evidence of separate living (such as lease agreements).
*   Income Tax Returns (ITR) or salary slips (crucial for alimony/maintenance calculations).
*   Proof supporting contested grounds (medical logs, FIRs, messages).

---

### 5. Essential Rights Protected during Divorce
*   **Maintenance / Alimony**: Section 24 (temporary support during trial) and Section 25 (permanent alimony) of HMA ensure the financially dependent spouse is supported.
*   **Child Custody**: Governed by the child’s best interests, establishing joint custody, sole custody, or visitation rights.
*   **Right to Residence**: Wives are legally entitled to reside in the matrimonial shared household during the pendency of proceedings.
*   **Stridhan Recovery**: Complete recovery of all wedding gifts, jewelry, and cash given to the wife at the time of marriage.`
  },
  {
    id: 'posh-workplace',
    title: 'Sexual Harassment of Women at Workplace in India (PoSH)',
    excerpt: 'Comprehensive compliance guidelines under the PoSH Act 2013 for employers, Internal Complaints Committees, and employee safety.',
    category: 'Women',
    date: 'Jul 18, 2025',
    readTime: '8 min read',
    content: `### Understanding the PoSH Act, 2013

In 2013, the Indian Government enacted the **Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013** (commonly known as the **PoSH Act**) to create safe, secure, and enabling workspaces for women.

---

### Is PoSH Applicable to Small & Medium Enterprises (SMEs)?

Absolutely. The PoSH Act is **mandatory for every workplace, establishment, firm, company, or NGO comprising 10 or more employees**, including both public and private sectors, schools, hospitals, and shops. It is relevant even if:
*   The office has zero female employees (stating readiness for compliance).
*   Employees work remotely, on contract, or as freelancers.

Non-compliance with the PoSH Act attracts **heavy penalties, including a fine of up to ₹50,000**, and habitual offenses can lead to **cancellation of business licenses** or incorporation charters.

---

### Key Responsibilities of an Employer under PoSH

Employers are legally bound to focus on both the *prevention* and *redressal* of sexual harassment at the workplace:

1.  **Formulate a Strict PoSH Policy**: Draft a comprehensive, easily understandable internal policy declaring zero tolerance for harassment.
2.  **Constitute an Internal Complaints Committee (ICC)**: Mandatory for offices with 10+ employees.
3.  **Display Penal Consequences**: Post clearly visible signs at prominent office locations stating details about PoSH offenses, penalties, and ICC contact names.
4.  **Conduct Awareness Workshops**: Periodically train employees on what constitutes harassment and the legal remedies available.
5.  **Support Legal Actions**: Assist the victim if she chooses to file a criminal complaint (FIR) under the Bharatiya Nyaya Sanhita (BNS) alongside internal proceedings.
6.  **Submit Annual Reports**: Ensure the ICC files annual summary statements outlining cases received, resolved, and awareness programs held to the District Officer.

---

### Structure of the Internal Complaints Committee (ICC)

The ICC is a 4-member internal tribunal holding office for a maximum of 3 years:
*   **Presiding Officer**: Must be a woman employed at a senior position within the organization.
*   **2 Internal Members**: Selected from among employees committed to the cause of women or possessing legal/social work experience.
*   **1 External Member**: Chosen from amongst NGOs, women's associations, or a lawyer specializing in PoSH laws to ensure unbiased evaluations.
*   *Note: At least half (50%) of the total members of the ICC must be women.*

---

### Why Should Employers Prioritize PoSH?
Creating a safe, secure, and professional workplace increases employee retention, improves productivity, and builds strong corporate repute, keeping the company completely safe from severe legal liabilities and statutory fines.`
  },
  {
    id: 'adoption-laws',
    title: 'Adoption Under Different Laws in India',
    excerpt: 'An overview of HAMA 1956, Guardians and Wards Act 1890, and CARA guidelines for domestic and inter-country adoptions.',
    category: 'Adoption',
    date: 'Jul 18, 2025',
    readTime: '6 min read',
    content: `### Legal Adoption in India

Adoption is a legal process of establishing a parent-child relationship between persons who are not related by birth. It allows parentless and orphan children to have a home, family, and legal name, while enabling childless couples to have a child of their own.

Adoption via legal course ensures irrevocable rights to both adoptive parents and the adopted child. In India, three main frameworks govern adoption:

---

### 1. The Hindu Adoptions and Maintenance Act, 1956 (HAMA)
HAMA governs adoptions among **Hindus, Buddhists, Jains, and Sikhs**. It changed years of restrictions by removing gender-based limitations.

#### 🔹 Who Can Adopt under HAMA?
*   **Any Hindu Male**: Must be an adult of sound mind. If married, he must obtain the written consent of his living wife (unless she has renounced the world, converted, or is declared of unsound mind by a court).
*   **Any Hindu Female**: Must be an adult of sound mind, and either unmarried, widowed, divorced, or having a husband who is legally incapacitated or has renounced the world.

#### 🔹 Who Can Be Adopted?
*   Must be a Hindu who has not been adopted before.
*   Must be unmarried and **below the age of 15 years** (unless community customs explicitly permit adopting married or older children).

---

### 2. The Guardians and Wards Act, 1890 (GWA)
Muslims, Christians, Parsis, and Jews do not have specific religious personal laws for adoption. They can seek guardianship under the **Guardians and Wards Act, 1890**. They can also adopt under the **Juvenile Justice Act, 2015** through CARA, which is open to people of any religion.
*   **Guardian-Ward Relationship**: GWA does *not* confer the status of a biological child or legal heir to the adopted child. It only establishes a legal "Guardian-Ward" relationship.
*   **Duration**: The guardianship status automatically expires when the child turns 21.
*   **Property Rights**: The ward does not have any automatic right of inheritance. Guardians can bequeath property to the ward only via a Will, which can be legally challenged by blood relatives.

---

### 3. CARA Guidelines & Inter-Country Adoptions
Adoptions by foreign nationals or Non-Resident Indians (NRIs) are regulated by the **Central Adoption Resource Authority (CARA)** under the Ministry of Women and Child Development.

#### 🔹 Key Steps for CARA Adoption:
1.  **Register Online**: Prospective adoptive parents register on the CARA portal.
2.  **Home Study Report**: Completed by certified agencies to verify the financial, social, and psychological fitness of parents.
3.  **Child Matching**: CARA refers child profiles based on parental preferences.
4.  **Adoption Order**: The District Magistrate passes the adoption order. Earlier this was done by a court.
5.  **Post-Adoption Follow-up**: Mandatory progress monitoring by authorities for 2 years after adoption.`
  },
  {
    id: 'adoption-hindus',
    title: 'Adoption Among Hindus',
    excerpt: 'Specific statutory rules, capacity declarations, age differences, and legal outcomes under the Hindu Adoptions Act 1956.',
    category: 'Adoption',
    date: 'Jul 18, 2025',
    readTime: '5 min read',
    content: `### Adoption among Hindus under HAMA, 1956

The **Hindu Adoptions and Maintenance Act, 1956 (HAMA)** completely codified and reformed the law of adoption for Hindus, Buddhists, Jains, and Sikhs. It came into force on **December 21, 1956**.

Prior to this Act, only male children could be adopted, and women were barred from adopting in their own capacity. HAMA removed these prejudices, allowing the adoption of both boys and girls.

---

### Statutory Conditions for a Valid HAMA Adoption

For an adoption to be legally valid under HAMA, the following conditions must be strictly satisfied:

#### 1. Capacity of the Adoptive Father (Male)
*   Must be of sound mind and not a minor.
*   If he has a living wife, he **must obtain her consent** (unless she has renounced the world, ceased to be a Hindu, or is declared of unsound mind by a court).

#### 2. Capacity of the Adoptive Mother (Female)
*   Must be of sound mind and not a minor.
*   Must be unmarried, widowed, divorced, or if married, her husband must be legally incapacitated (unsound mind, renounced the world, or ceased to be Hindu).
*   *Note: If a woman is married and her husband is healthy/Hindu, the right of adoption rests with the husband with her consent.*

#### 3. Age Difference Rules
*   If a **male adopts a female child**, the adoptive father must be **at least 21 years older** than the child.
*   If a **female adopts a male child**, the adoptive mother must be **at least 21 years older** than the child.

#### 4. Existing Children Restraints
*   If adopting a **son**, the parents must *not* have a living Hindu son, grandson, or great-grandson.
*   If adopting a **daughter**, the parents must *not* have a living Hindu daughter or granddaughter.

#### 5. Additional Rules
*   The same child cannot be adopted simultaneously by two or more parents.
*   The biological parents/guardian must voluntarily give the child, and the adoptive parents must accept the child, with an intent to transfer them from their family of birth.

---

### Legal Effect of a Valid Adoption
*   **Irrevocable Status**: A valid adoption cannot be cancelled, annulled, or returned by either the parents or the child.
*   **Full Legal Heirship**: The adopted child becomes a full legal child of the adoptive parents for all purposes with effect from the date of adoption, retaining equal inheritance rights as biological children.
*   **Property Retention**: Any property vested in the child prior to adoption continues to vest in them, along with associated biological maintenance obligations if any.`
  }
];

export const FAQS_DATA: FAQItem[] = [
  {
    id: 'faq-result',
    question: 'Can you promise that I will win?',
    answer: 'No, and please be careful of anyone who does. The result depends on the facts, the evidence and the court. What we can promise is honest advice, proper preparation and clear updates.'
  },
  {
    id: 'faq-fees',
    question: 'How much will it cost?',
    answer: 'It depends on the matter and how much work it needs. We tell you our fees and the likely court or government charges before any work begins, so you can decide without pressure.'
  },
  {
    id: 'faq-1',
    question: 'How do I book a consultation?',
    answer: 'Call or WhatsApp us, or fill in the contact form. Tell us your problem in a few lines and we will arrange a time to talk by phone, by video or at our office.'
  },
  {
    id: 'faq-2',
    question: 'My cheque bounced. How much time do I have?',
    answer: 'Send a written demand notice within 30 days of getting the return memo from your bank. The person then has 15 days from receiving it to pay. If they do not, a complaint under Section 138 of the Negotiable Instruments Act can be filed within one month after that.'
  },
  {
    id: 'faq-3',
    question: 'Will my information stay private?',
    answer: 'Yes. Advocates have a duty to keep client communications confidential, and the Bharatiya Sakshya Adhiniyam, 2023 protects them. Never share passwords, PINs or OTPs with anyone, including us.'
  },
  {
    id: 'faq-4',
    question: 'I lost money in an online fraud. What should I do first?',
    answer: 'Call the national cybercrime helpline 1930 right away, tell your bank, and file a report on cybercrime.gov.in. Save screenshots, transaction IDs and phone numbers. After that, an advocate can help you follow up.'
  }
];

// Complete privacy policies
export const PRIVACY_POLICY = `## Privacy Policy

**Effective Date: July 18, 2026**

Lex Claws ("we," "us," or "our") operates the Lex Claws legal portal. This page informs you of our policies regarding the collection, use, and disclosure of personal data when you use our Service and the choices you have associated with that data.

### 1. Information Collection and Use
We collect several different types of information for various purposes to provide and improve our Service to you.

#### Types of Data Collected:
*   **Personal Data**: While using our Service or submitting our Enquiry Forms, we may ask you to provide us with certain personally identifiable information that can be used to contact or identify you ("Personal Data"). Personally identifiable information may include, but is not limited to:
    *   Email address
    *   First name and last name
    *   Phone number
    *   Address, State, Province, ZIP/Postal code, City
    *   Legal case details and documentation briefs
*   **Usage Data**: We may also collect information on how the Service is accessed and used.

### 2. Use of Data
Lex Claws uses the collected data for various purposes:
*   To provide and maintain our Service
*   To notify you about changes to our Service
*   To allow you to participate in interactive features of our Service when you choose to do so
*   To provide customer support and legal intake reviews
*   To gather analysis or valuable information so that we can improve our Service
*   To monitor the usage of our Service
*   To detect, prevent and address technical or compliance issues
*   To contact you with newsletters, marketing or promotional materials and other information that may be of interest to you.

### 3. Disclosure of Data
We protect your case details and legal data with absolute professional confidentiality. We do not sell or lease your personal information. We may disclose your Personal Data only in the good faith belief that such action is necessary to:
*   To comply with a legal obligation or court order
*   To protect and defend the rights or property of Lex Claws
*   To prevent or investigate possible wrongdoing in connection with the Service
*   To protect the personal safety of users of the Service or the public
*   To protect against legal liability

### 4. Security of Data
The security of your data is important to us, but remember that no method of transmission over the Internet, or method of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your Personal Data, we cannot guarantee its absolute security. Under lawyer-client privilege, your files are stored in access-controlled databases.`;

export const TERMS_OF_SERVICE = `## Terms of Service

**Last Updated: July 18, 2026**

Please read these Terms of Service ("Terms", "Terms of Service") carefully before using the Lex Claws website.

### 1. Conditions of Use
By accessing or using this website, you certify that you have read and reviewed this Agreement and that you agree to comply with its terms. If you do not want to be bound by the terms of this Agreement, you are advised to leave the website accordingly. Lex Claws only grants use and access of this website, its products, and its services to those who have accepted its terms.

### 2. No Lawyer-Client Relationship
The materials on this website are for informational purposes only and do not constitute legal advice. Accessing this website or submitting an enquiry through our forms does not create a lawyer-client relationship between you and Lex Claws. A formal lawyer-client relationship is established only after a written engagement agreement is signed by both parties.

### 3. User Accounts & Forms
As a user of this website, you may be asked to register with us or submit personal legal intakes. You are responsible for ensuring the accuracy of this information. Submitting fraudulent details or misleading documentation is strictly prohibited.

### 4. Intellectual Property
All content on this website (text, graphics, logos, images, code, bare acts summaries) is the property of Lex Claws and is protected by copyright laws. You may not reproduce, redistribute, or reuse our materials without our explicit written permission.

### 5. Limitation of Liability
Lex Claws is not liable for any damages that may occur to you as a result of your misuse of our website or reliance on its informational materials. We do not guarantee the outcome of any legal matter, and case results listed on our portal do not guarantee similar outcomes for other clients.`;

export const REFUND_POLICY = `## Cancellation & Refund Policy

**Last Updated: July 18, 2026**

At Lex Claws, we strive to deliver professional, accurate, and timely legal and regulatory compliance services.

### 1. Consultation Bookings
*   **Cancellations**: You can cancel your virtual consultation booking up to 24 hours before the scheduled slot for a full refund.
*   **Rescheduling**: Rescheduling is permitted up to 4 hours before your consultation slot without any additional charges.
*   **No-Shows**: If you fail to attend your scheduled consultation without prior notice, the consultation fee is non-refundable.

### 2. Professional Services (Filing, Registrations, Drafting)
*   **Filing Fees**: All government fees, stamp duties, and direct filing expenses paid to government portals (IP India, MCA, GST, Income Tax) are strictly non-refundable once paid.
*   **Service Fees**: Once our legal draft, research, or application filing process has initiated, our service fees are non-refundable. If you choose to withdraw your application before filing, we may issue a partial refund of our service fees on a pro-rata basis after deducting expenses incurred for draft preparations.
*   **Rejections**: Government rejections of trademarks, patents, copyrights, or company names are outside our control, and refunds will not be issued on these grounds. However, we offer support in drafting replies to objections as part of our package terms.

### 3. How to Request a Refund
To request a refund, please email us at **contact.lexclaws@gmail.com** with your booking reference, payment invoice, and reason for requesting a refund. Approved refunds will be processed within 5-7 working days to your original payment method.`;
