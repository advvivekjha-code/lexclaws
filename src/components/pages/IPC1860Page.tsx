import PageHeader from '../PageHeader';
import React, { useState } from 'react';
import { Search, Scale, ShieldAlert, CheckCircle2, ChevronRight, HelpCircle, Phone, MessageCircle } from 'lucide-react';
import ContactPopups from '../ContactPopups';

interface IPCSection {
  section: string;
  bns: string;
  title: string;
  category: 'Body' | 'Property' | 'Matrimonial' | 'Trust' | 'General';
  description: string;
  bailable: 'Bailable' | 'Non-Bailable';
  cognizable: 'Cognizable' | 'Non-Cognizable';
  triableBy: string;
  punishment: string;
  strategy: string;
}

const IPC_DATABASE: IPCSection[] = [
  {
    section: 'Section 420',
    bns: '318(4)',
    title: 'Cheating & Dishonestly Inducing Delivery of Property',
    category: 'Property',
    description: 'Deceiving any person and dishonestly inducing them to deliver any property, or to make, alter or destroy any valuable security.',
    bailable: 'Non-Bailable',
    cognizable: 'Cognizable',
    triableBy: 'Magistrate of the First Class',
    punishment: 'Imprisonment of either description for a term which may extend to 7 years, and shall also be liable to fine.',
    strategy: 'For Section 420, establishing the absence of fraudulent intent at the inception of the contract/transaction is key. Submit complete ledger balance sheets and civil correspondence records to differentiate civil breach from criminal fraud.'
  },
  {
    section: 'Section 498A',
    bns: '85',
    title: 'Cruelty by Husband or Relatives of Husband',
    category: 'Matrimonial',
    description: 'Cruelty to a woman by her husband or his relatives: conduct likely to drive her to suicide or cause grave injury, or harassment to meet unlawful demands for property such as dowry.',
    bailable: 'Non-Bailable',
    cognizable: 'Cognizable',
    triableBy: 'Magistrate of the First Class',
    punishment: 'Imprisonment for a term which may extend to 3 years, and shall also be liable to fine.',
    strategy: 'Under 498A, consider anticipatory bail (Section 482 BNSS, earlier Section 438 CrPC) and present direct proof of separate residence (rent bills, water bills) or bank statements proving zero dowry transactions.'
  },
  {
    section: 'Section 302',
    bns: '103(1)',
    title: 'Punishment for Murder',
    category: 'Body',
    description: 'Committing culpable homicide amounting to murder with clear intent to cause death or bodily injury likely to cause death.',
    bailable: 'Non-Bailable',
    cognizable: 'Cognizable',
    triableBy: 'Court of Session',
    punishment: 'Death sentence, or Imprisonment for Life, and shall also be liable to fine.',
    strategy: 'Examine electronic call logs, towers, and biometric CCTV details to draft a robust plea of alibi. Scrutinize the chain of custody of recovery items and check for delay in filing the FIR.'
  },
  {
    section: 'Section 379',
    bns: '303(2)',
    title: 'Punishment for Theft',
    category: 'Property',
    description: 'Dishonestly taking any moveable property out of the possession of any person without that person\'s consent.',
    bailable: 'Non-Bailable',
    cognizable: 'Cognizable',
    triableBy: 'Any Magistrate',
    punishment: 'Imprisonment of either description for a term which may extend to 3 years, or with fine, or with both.',
    strategy: 'Disprove the "dishonest taking" element by proving prior consent, bonafide claim of right, or proving that the moveable property was not taken out of actual possession.'
  },
  {
    section: 'Section 406',
    bns: '316(2)',
    title: 'Punishment for Criminal Breach of Trust',
    category: 'Trust',
    description: 'Dishonestly misappropriating or converting to one\'s own use property entrusted, or violating any legal direction of trust.',
    bailable: 'Non-Bailable',
    cognizable: 'Cognizable',
    triableBy: 'Magistrate of the First Class',
    punishment: 'Imprisonment of either description for a term which may extend to 3 years, or with fine, or with both.',
    strategy: 'Prove that there was no "entrustment" or that property was destroyed due to force majeure/unforeseen commercial losses, not dishonest misappropriation.'
  },
  {
    section: 'Section 506',
    bns: '351(2) and 351(3)',
    title: 'Punishment for Criminal Intimidation',
    category: 'General',
    description: 'Threatening another with injury to their person, reputation, or property, with intent to cause alarm or force them to act against their will.',
    bailable: 'Bailable',
    cognizable: 'Non-Cognizable',
    triableBy: 'Any Magistrate',
    punishment: 'Imprisonment of either description for a term which may extend to 2 years, or with fine, or with both (may extend to 7 years if threat is to cause death).',
    strategy: 'Scrutinize audio recordings and text records. Prove that the words spoken were mere angry outbursts lacking actual, actionable intent to cause alarm.'
  }
];

export default function IPC1860Page() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | string>('all');
  const [activeSection, setActiveSection] = useState<IPCSection | null>(IPC_DATABASE[0]);
  const [popupState, setPopupState] = useState<{ isOpen: boolean; type: 'call' | 'whatsapp' | null; contextName: string }>({
    isOpen: false,
    type: null,
    contextName: ''
  });

  const categories = ['all', 'Body', 'Property', 'Matrimonial', 'Trust', 'General'];

  const filteredDatabase = IPC_DATABASE.filter(item => {
    const matchesSearch = item.section.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.bns.includes(searchTerm) ||
                          item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const openPopup = (type: 'call' | 'whatsapp', sectionTitle: string) => {
    setPopupState({
      isOpen: true,
      type,
      contextName: `IPC Lookup: ${sectionTitle}`
    });
  };

  return (
    <div className="bg-[#FCFAF6] min-h-screen">
      <PageHeader
        label="Law library"
        title="IPC to BNS guide"
        intro="Common IPC sections with their new Bharatiya Nyaya Sanhita (BNS) numbers, punishment and bail position."
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-16 space-y-12 animate-fade-in">
        

        <p role="note" className="bg-amber-50 border border-amber-200 text-amber-900 text-sm rounded-2xl px-5 py-4">
          <strong>Please note:</strong> the Bharatiya Nyaya Sanhita, 2023 replaced the IPC from 1 July 2024. The IPC sections below apply to offences committed before that date.
        </p>

        {/* Search & Filter Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center bg-white border border-slate-150 p-4 rounded-3xl shadow-sm">
          <div className="md:col-span-4 relative">
            <Search className="w-4.5 h-4.5 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              aria-label="Search IPC sections"
              placeholder="Search section (e.g. 420, Cheating)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full text-sm pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-[#826639] rounded-xl outline-none"
            />
          </div>

          <div className="md:col-span-8 flex max-w-full overflow-x-auto [scrollbar-width:none] md:flex-wrap [&>button]:shrink-0 gap-1.5 md:justify-end">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`cursor-pointer px-3.5 py-1.5 rounded-full text-xs font-medium transition-all border ${
                  selectedCategory === cat
                    ? 'bg-slate-900 border-slate-900 text-white shadow-sm'
                    : 'bg-slate-50 border-slate-150 text-slate-650 hover:border-[#b5945b]'
                }`}
              >
                {cat === 'all' ? 'All sections' : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Workspace Split Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Sections List */}
          <div className="lg:col-span-5 bg-white border border-slate-150 rounded-3xl p-5 shadow-sm space-y-3.5 max-h-[580px] overflow-y-auto">
            <span className="text-xs font-bold text-slate-500 px-1">
              {filteredDatabase.length} {filteredDatabase.length === 1 ? 'section' : 'sections'} found
            </span>

            {filteredDatabase.length === 0 ? (
              <p className="text-xs text-slate-450 italic p-4 text-center">No matching sections found.</p>
            ) : (
              <div className="space-y-2">
                {filteredDatabase.map(item => (
                  <button
                    key={item.section}
                    onClick={() => setActiveSection(item)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between group cursor-pointer ${
                      activeSection?.section === item.section
                        ? 'bg-[#FAF8F5] border-[#b5945b] shadow-sm'
                        : 'bg-white border-slate-150 hover:border-slate-300'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-[#826639] bg-[#FAF8F5] border border-[#b5945b]/20 px-2 py-0.5 rounded">
                          {item.section}
                        </span>
                        
                        <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
                          item.bailable === 'Bailable' ? 'bg-emerald-50 text-emerald-650 border border-emerald-200' : 'bg-red-50 text-red-650 border border-red-200'
                        }`}>
                          {item.bailable}
                        </span>
                      </div>
                      <h4 className="font-serif font-bold text-sm text-slate-900 group-hover:text-[#826639] transition-colors leading-tight">
                        {item.title}
                      </h4>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-300 group-hover:translate-x-1 transition-transform" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Detailed Card Focus */}
          <div className="lg:col-span-7">
            {activeSection ? (
              <div className="bg-white border border-slate-150 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm animate-scale-in">
                
                {/* Header row */}
                <div className="flex gap-4 items-start border-b border-slate-100 pb-5">
                  <div className="w-11 h-11 rounded-xl bg-[#F5F1E6] flex items-center justify-center shrink-0 text-[#826639]">
                    <Scale className="w-5.5 h-5.5" />
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-xs text-[#826639] font-bold block ">
                      Now BNS Section {activeSection.bns}
                    </span>
                    <h3 className="font-serif font-bold text-xl sm:text-2xl text-slate-900">
                      {activeSection.section}: {activeSection.title}
                    </h3>
                  </div>
                </div>

                {/* Status Badges Row */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="bg-slate-50 border border-slate-150 p-2.5 rounded-xl text-center space-y-0.5">
                    <span className="text-xs text-slate-500 font-bold block">Bail</span>
                    <span className={`text-xs font-bold ${
                      activeSection.bailable === 'Bailable' ? 'text-emerald-600' : 'text-red-500'
                    }`}>{activeSection.bailable}</span>
                  </div>

                  <div className="bg-slate-50 border border-slate-150 p-2.5 rounded-xl text-center space-y-0.5">
                    <span className="text-xs text-slate-500 font-bold block">Police power</span>
                    <span className="text-xs font-bold text-slate-700">{activeSection.cognizable}</span>
                  </div>

                  <div className="bg-slate-50 border border-slate-150 p-2.5 rounded-xl col-span-2 text-center space-y-0.5">
                    <span className="text-xs text-slate-500 font-bold block">Tried by</span>
                    <span className="text-xs font-sans font-bold text-slate-800 line-clamp-1">{activeSection.triableBy}</span>
                  </div>
                </div>

                {/* Statutory Definition */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-slate-500 ">What it means</h4>
                  <p className="text-sm text-slate-650 leading-relaxed sm:leading-relaxed font-serif italic font-normal tracking-wide">
                    "{activeSection.description}"
                  </p>
                </div>

                {/* Sentence / Punishment */}
                <div className="space-y-2 bg-[#FAF8F5]/80 p-4.5 rounded-2xl border border-[#b5945b]/10">
                  <h4 className="text-xs font-bold text-[#826639] flex items-center gap-1.5">
                    <ShieldAlert className="w-3.5 h-3.5 text-[#826639]" />
                    Punishment under the IPC
                  </h4>
                  <p className="text-sm text-slate-700 font-sans leading-relaxed sm:leading-relaxed tracking-wide">
                    {activeSection.punishment}
                  </p>
                </div>

                {/* Defense / Complaint Strategy */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-slate-500 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    Points an advocate looks at
                  </h4>
                  <p className="text-sm text-slate-650 font-sans leading-relaxed sm:leading-relaxed font-normal tracking-wide">
                    {activeSection.strategy}
                  </p>
                </div>

                {/* Quick actions row */}
                <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4">
                  <span className="text-[11px] font-sans text-slate-500 flex items-center gap-1.5">
                    <HelpCircle className="w-4 h-4 text-[#826639]" />
                    Questions about a case? Speak to an advocate.
                  </span>

                  <div className="flex gap-2 w-full sm:w-auto">
                    <button
                      onClick={() => openPopup('call', activeSection.section)}
                      className="cursor-pointer border border-slate-200 hover:border-slate-350 bg-white hover:bg-slate-50 rounded-xl py-2 px-3 text-[11px] font-bold text-slate-700 flex items-center justify-center gap-1.5 w-full sm:w-auto"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#826639]" />
                      <span>Call Advocate</span>
                    </button>
                    
                    <button
                      onClick={() => openPopup('whatsapp', activeSection.section)}
                      className="cursor-pointer bg-[#2F6B55] hover:bg-[#265745] text-white rounded-xl py-2 px-3 text-[11px] font-bold flex items-center justify-center gap-1.5 w-full sm:w-auto shadow-sm"
                    >
                      <MessageCircle className="w-3.5 h-3.5 " />
                      <span>WhatsApp Brief</span>
                    </button>
                  </div>
                </div>

              </div>
            ) : (
              <div className="bg-white border border-slate-150 rounded-3xl p-10 text-center shadow-sm">
                <Scale className="w-12 h-12 text-[#826639] mx-auto opacity-30 mb-3 animate-spin" />
                <p className="text-sm text-slate-500 font-sans">Choose a section from the list to see its details.</p>
              </div>
            )}
          </div>
        </div>

      </div>

      {/* Render Dynamic Contact Popups */}
      <ContactPopups
        isOpen={popupState.isOpen}
        type={popupState.type}
        contextName={popupState.contextName}
        onClose={() => setPopupState({ isOpen: false, type: null, contextName: '' })}
      />
    </div>
  );
}
