export interface LegalService {
  id: string;
  title: string;
  description: string;
  detailedPoints: string[];
  icon: string; // Icon name from lucide-react
  category: 'litigation' | 'corporate' | 'cyber-ip' | 'consultation';
}

export interface PracticeArea {
  id: string;
  name: string;
  description: string;
  iconName: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  date: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  publishedAt?: string;
  readTime: string;
  content: string;
  coverImage?: string;
  coverImageAlt?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}
