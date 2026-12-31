// Short practical advice shown beside an article. Each entry is condensed from
// the matching article in data.ts; the first pattern that fits the title wins.
interface ArticleAdvice {
  pattern: RegExp;
  heading: string;
  points: string[];
}

const ARTICLE_ADVICE: ArticleAdvice[] = [
  {
    pattern: /freez|frozen/i,
    heading: 'If your account is frozen',
    points: [
      'Ask your bank why it was frozen and which authority ordered it.',
      'Get the reason and case or notice number in writing.',
      'If KYC is pending, submit PAN, Aadhaar and address proof.',
      'For a police or tax freeze, give your explanation and transaction records to the officer and ask for an NOC.',
      'If the bank delays without a valid reason, complain to the RBI Ombudsman.',
    ],
  },
  {
    pattern: /terminat|fired/i,
    heading: 'If you were fired unfairly',
    points: [
      'Check the notice period in your appointment letter.',
      'Ask for the reason for termination in writing.',
      'Keep your salary slips, emails and company policies safe.',
      'Send a legal notice for unpaid salary or notice pay.',
      'You may be able to approach the Labour Commissioner or a court, depending on your role.',
    ],
  },
  {
    pattern: /divorce/i,
    heading: 'Before you file for divorce',
    points: [
      'Check which marriage law applies to you.',
      'If you both agree, mutual consent is usually the faster route.',
      'Settle maintenance, child custody and property terms early.',
      'Collect the marriage certificate, ID, address and income proof.',
      'Keep evidence that supports your grounds, such as messages or medical records.',
    ],
  },
  {
    pattern: /posh|harassment/i,
    heading: 'If you face harassment at work',
    points: [
      'Write down dates, places and names of witnesses.',
      'Save messages, emails and other evidence.',
      'Complain in writing to the Internal Complaints Committee.',
      'You can also file a criminal complaint alongside it.',
      'Employers with 10 or more employees must have a committee.',
    ],
  },
  {
    pattern: /adopt/i,
    heading: 'Before you adopt',
    points: [
      'Check which adoption law applies to you.',
      'If you are married, get your spouse’s consent.',
      'Check the age rules for both parent and child.',
      'For adoption through CARA, register on its portal first.',
      'Keep the consent papers and court or adoption order safe.',
    ],
  },
];

export function getArticleAdvice(title: string) {
  return ARTICLE_ADVICE.find(({ pattern }) => pattern.test(title));
}
