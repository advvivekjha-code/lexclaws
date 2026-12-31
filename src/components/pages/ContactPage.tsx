import React, { useState } from 'react';
import { Mail, Phone, Clock, MapPin, CheckCircle2, Send, Scale } from 'lucide-react';
import { BRAND_INFO, SERVICES_DATA } from '../../data';

// Google Apps Script web app that emails each enquiry to contact.lexclaws@gmail.com
const FORM_ENDPOINT = 'https://script.google.com/macros/s/AKfycbyl_0IRYOsBrYnFbFd8kQMrxKyCsWv8IksAjbh3CruKyzXDTAWPZ-WVDYxXKxlkxKlS/exec';

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendFailed, setSendFailed] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending || !formState.name.trim() || !formState.phone.trim()) return;
    setSending(true);
    setSendFailed(false);
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        body: new URLSearchParams({
          ...formState,
          service: formState.service || 'General consultation'
        })
      });
      const result = await response.json();
      if (!result.ok) throw new Error(result.error);
      setSubmitted(true);
    } catch (error) {
      console.error('Contact form could not be sent', error);
      setSendFailed(true);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="pt-36 pb-24 sm:pt-40 sm:pb-28 bg-[#FCFAF6] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs uppercase tracking-[0.25em] text-[#826639] font-sans font-semibold">
            Get In Touch
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl text-slate-900 font-bold tracking-tight">
            Contact Lex Claws
          </h1>
          <p className="text-sm text-slate-500 font-sans max-w-lg mx-auto font-light leading-relaxed">
            Reach out to our senior counsel offices or schedule a virtual advisory consult.
          </p>
          <div className="w-16 h-1 bg-[#b5945b] mx-auto rounded-full" />
        </div>

        {/* Contact Info and Form Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Coordinates */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-slate-150 rounded-3xl p-6 sm:p-7 space-y-6 shadow-sm">
              <h3 className="font-serif font-bold text-xl text-slate-900 pb-3 border-b border-slate-100">
                Our Office Details
              </h3>
              
              {/* Phone Coordinates */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#F5F1E6]/80 flex items-center justify-center shrink-0 text-[#826639]">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="space-y-0.5">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block font-bold">CALL TELEPHONE</span>
                  <a href={`tel:${BRAND_INFO.phone}`} className="font-serif text-lg text-[#826639] font-bold hover:underline">
                    {BRAND_INFO.phone}
                  </a>
                </div>
              </div>

              {/* Email Coordinates */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#F5F1E6]/80 flex items-center justify-center shrink-0 text-[#826639]">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="space-y-0.5">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block font-bold">EMAIL ADDRESS</span>
                  <a href={`mailto:${BRAND_INFO.email}`} className="text-sm font-semibold text-slate-800 hover:text-[#826639] transition-colors hover:underline block">
                    {BRAND_INFO.email}
                  </a>
                </div>
              </div>

              {/* Location Coordinates */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#F5F1E6]/80 flex items-center justify-center shrink-0 text-[#826639]">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="space-y-0.5">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block font-bold">PHYSICAL LOCATION</span>
                  <p className="text-sm text-slate-800 font-medium">
                    {BRAND_INFO.location}
                  </p>
                </div>
              </div>

              {/* Working Hours Coordinates */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#F5F1E6]/80 flex items-center justify-center shrink-0 text-[#826639]">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="space-y-0.5">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block font-bold">OPENING HOURS</span>
                  <p className="text-sm text-slate-850 font-medium">
                    {BRAND_INFO.hours}
                  </p>
                </div>
              </div>
            </div>

            {/* Note Panel */}
            <div className="bg-[#FAF8F5] border border-[#b5945b]/20 p-5 rounded-2xl">
              <p className="text-[11px] leading-relaxed text-slate-500 font-light font-sans">
                <strong>Administrative Notice:</strong> Case records and briefing submissions are directly protected under Indian Evidence Act non-disclosure standard conventions.
              </p>
            </div>
          </div>

          {/* Right Column: Intake Inquiry Form */}
          <div className="lg:col-span-8 bg-white border border-slate-150 rounded-3xl p-6 sm:p-8 md:p-9 shadow-sm">
            {submitted ? (
              <div className="text-center py-12 space-y-5 animate-scale-in">
                <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="font-serif font-bold text-2xl text-slate-900">Legal Intake Submitted Successfully</h3>
                <p className="text-sm text-slate-500 font-sans max-w-md mx-auto leading-relaxed">
                  Thank you, <strong>{formState.name}</strong>. Our legal dispatch coordinators have logged your brief for <strong>{formState.service || 'General Legal Consultation'}</strong>. We will review the credentials and call you back within 2 business hours.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setFormState({ name: '', email: '', phone: '', service: '', message: '' }); }}
                  className="cursor-pointer bg-slate-900 hover:bg-[#826639] text-white text-xs font-bold uppercase tracking-wider py-3.5 px-6 rounded-xl transition-all"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h3 className="font-serif font-bold text-xl sm:text-2xl text-slate-900">
                    Online Intake / Briefing Form
                  </h3>
                  <p className="text-xs text-slate-400 font-light mt-1 font-sans">
                    Fill out our statutory briefing template to speed up initial attorney vetting.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Name field */}
                  <div className="space-y-1.5">
                    <label htmlFor="name-input" className="text-xs font-mono font-bold tracking-wider text-slate-500 uppercase block">
                      Your Name *
                    </label>
                    <input
                      id="name-input"
                      type="text"
                      autoComplete="name"
                      name="name"
                      required
                      value={formState.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Sumit Pal"
                      className="w-full text-base sm:text-sm border border-slate-250/80 hover:border-[#b5945b] focus:border-[#826639] rounded-xl px-4 py-3 bg-slate-50/50 outline-none transition-colors"
                    />
                  </div>

                  {/* Phone field */}
                  <div className="space-y-1.5">
                    <label htmlFor="phone-input" className="text-xs font-mono font-bold tracking-wider text-slate-500 uppercase block">
                      Phone Number *
                    </label>
                    <input
                      id="phone-input"
                      type="tel"
                      autoComplete="tel"
                      pattern="[0-9+\s\-]{10,16}"
                      title="Enter a valid phone number, for example +91 98765 43210"
                      name="phone"
                      required
                      value={formState.phone}
                      onChange={handleInputChange}
                      placeholder="e.g. +91 70656 67880"
                      className="w-full text-base sm:text-sm border border-slate-250/80 hover:border-[#b5945b] focus:border-[#826639] rounded-xl px-4 py-3 bg-slate-50/50 outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Email field */}
                  <div className="space-y-1.5">
                    <label htmlFor="email-input" className="text-xs font-mono font-bold tracking-wider text-slate-500 uppercase block">
                      Your Email
                    </label>
                    <input
                      id="email-input"
                      type="email"
                      autoComplete="email"
                      name="email"
                      value={formState.email}
                      onChange={handleInputChange}
                      placeholder="e.g. user@example.com"
                      className="w-full text-base sm:text-sm border border-slate-250/80 hover:border-[#b5945b] focus:border-[#826639] rounded-xl px-4 py-3 bg-slate-50/50 outline-none transition-colors"
                    />
                  </div>

                  {/* Service Sector dropdown */}
                  <div className="space-y-1.5">
                    <label htmlFor="service-select" className="text-xs font-mono font-bold tracking-wider text-slate-500 uppercase block">
                      Select Practice Area / Service
                    </label>
                    <select
                      id="service-select"
                      name="service"
                      value={formState.service}
                      onChange={handleInputChange}
                      className="w-full text-base sm:text-sm border border-slate-250/80 hover:border-[#b5945b] focus:border-[#826639] rounded-xl px-4 py-3 bg-slate-50/50 outline-none transition-colors cursor-pointer"
                    >
                      <option value="">-- General consultation --</option>
                      {SERVICES_DATA.map(s => (
                        <option key={s.id} value={s.title}>{s.title}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Message Brief field */}
                <div className="space-y-1.5">
                  <label htmlFor="message-input" className="text-xs font-mono font-bold tracking-wider text-slate-500 uppercase block">
                    Brief Statement of Legal Inquiry / Message
                  </label>
                  <textarea
                    id="message-input"
                    name="message"
                    rows={4}
                    value={formState.message}
                    onChange={handleInputChange}
                    placeholder="Provide a general context of the issue (no sensitive passwords or private pins required)..."
                    className="w-full text-base sm:text-sm border border-slate-250/80 hover:border-[#b5945b] focus:border-[#826639] rounded-xl px-4 py-3 bg-slate-50/50 outline-none transition-colors resize-none"
                  />
                </div>

                {sendFailed && (
                  <p role="alert" className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3 font-sans">
                    Your inquiry could not be sent. Please try again, or call us at{' '}
                    <a href={`tel:${BRAND_INFO.phone}`} className="font-semibold underline">{BRAND_INFO.phone}</a>.
                  </p>
                )}

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={sending}
                  className="cursor-pointer disabled:opacity-60 disabled:cursor-wait w-full bg-slate-900 hover:bg-[#826639] text-white text-xs font-bold uppercase tracking-wider py-4 rounded-xl text-center transition-all shadow-md flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>{sending ? 'Sending...' : 'Submit Legal Briefing Inquiry'}</span>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Embedded Interactive RTO Map Portion */}
        <div className="pt-8 space-y-4">
          <div className="space-y-1">
            <h3 className="font-serif font-bold text-xl text-slate-900 flex items-center gap-2">
              <Scale className="w-5 h-5 text-[#826639]" />
              Geographic Registry & Office Headquarters
            </h3>
            <p className="text-xs text-slate-500 font-sans font-light">Tis Hazari Court, Delhi, India map reference and transport hub coordination.</p>
          </div>
          <div className="w-full aspect-[4/3] sm:aspect-[21/9] rounded-3xl overflow-hidden border border-slate-150 shadow-md">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3500.817349942738!2d77.19973217630748!3d28.665171975645617!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd8091ecfbf3%3A0x4a47a1ec68b556b6!2sTis%20Hazari%20Court%2C%20Delhi!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin"
              className="w-full h-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer"
              title="Lex Claws Tis Hazari Court coordinates map"
            ></iframe>
          </div>
        </div>

      </div>
    </div>
  );
}
