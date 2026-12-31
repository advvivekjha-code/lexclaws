import { BadgeCheck, Banknote, Briefcase, Car, HeartHandshake, Home, Landmark, ShieldAlert, Smartphone } from 'lucide-react';
import { BRAND_INFO } from './data';

// The everyday problems shown on the home page. `short` labels the hero links, `tile` the phone grid.
export const PROBLEMS = [
  {
    id: 'freeze', icon: Landmark, tile: 'Frozen account', short: 'Frozen bank account', title: 'Bank account frozen?',
    worry: 'Salary is stuck, payments are failing and the bank gives no clear answer.',
    now: 'Ask the bank, in writing, who ordered the freeze and the case number.',
    help: 'We write to the bank and the investigating agency, and apply to court if needed.',
  },
  {
    id: 'fraud', icon: Smartphone, tile: 'Online fraud', short: 'Online fraud', title: 'Lost money in online fraud?',
    worry: 'It can happen to anyone. The first few hours matter most.',
    now: 'Call 1930 at once, tell your bank and report it on cybercrime.gov.in.',
    help: 'We help with the complaint, follow up with the police and bank, and seek release of any money held.',
  },
  {
    id: 'fir', icon: ShieldAlert, tile: 'FIR or police', short: 'FIR or police notice', title: 'FIR or police notice?',
    worry: 'You are scared of arrest and do not know what to say.',
    now: 'Do not ignore it. Keep a copy and speak to an advocate before you reply.',
    help: 'We read the notice, explain the real risk and apply for bail where it is needed.',
  },
  {
    id: 'family', icon: HeartHandshake, tile: 'Divorce or family', short: 'Divorce or family', title: 'Divorce or family dispute?',
    worry: 'You are thinking of your children, your safety and your future.',
    now: 'If you are in danger, call 112. Keep your papers and messages safe.',
    help: 'We explain mutual consent, maintenance, custody and protection, privately and without judging.',
  },
  {
    id: 'property', icon: Home, tile: 'Property dispute', short: 'Property dispute', title: 'Dispute over property?',
    worry: 'Someone has taken over, blocked a sale or denied your share.',
    now: 'Collect the sale deed, tax receipts and mutation papers. Sign nothing new.',
    help: 'We check your papers, send the notice and go to court for possession, partition or a stay.',
  },
  {
    id: 'cheque', icon: Banknote, tile: 'Cheque bounce', short: 'Cheque bounce', title: 'Cheque bounced?',
    worry: 'It is your own money, and the other person has stopped picking up.',
    now: 'Send a written notice within 30 days of getting the bank’s return memo.',
    help: 'We draft the notice in time and file the Section 138 complaint if they still do not pay.',
  },
  {
    id: 'job', icon: Briefcase, tile: 'Job loss', short: 'Job termination', title: 'Lost your job unfairly?',
    worry: 'No proper notice, dues pending and the bills are not waiting.',
    now: 'Save your offer letter, salary slips and emails. Do not sign under pressure.',
    help: 'We work out what you are owed, send a legal notice and take it to the right authority.',
  },
  {
    id: 'brand', icon: BadgeCheck, tile: 'Brand copied', short: 'Brand name copied', title: 'Someone copying your brand?',
    worry: 'You built the name, and someone else is selling on it.',
    now: 'Take dated screenshots and keep your oldest bills and packaging.',
    help: 'We file your trademark, answer objections and send notice to the person copying you.',
  },
  {
    id: 'challan', icon: Car, tile: 'Wrong challan', short: 'Wrong traffic challan', title: 'Wrong traffic challan?',
    worry: 'The vehicle, place or photo is not even yours.',
    now: 'Check it on the official portal and contest it within 45 days, with proof.',
    help: 'We help you contest it online or before the court.',
  },
];

export const problemWhatsApp = (short: string) =>
  `https://wa.me/${BRAND_INFO.phoneRaw}?text=${encodeURIComponent(`Hello Lex Claws, I need help with: ${short}.`)}`;
