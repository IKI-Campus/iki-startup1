export type Language = 'ar' | 'fr' | 'en';

export type PageId = 'home' | 'name-checker' | 'services' | 'tools' | 'about' | 'blog' | 'contact' | 'terms' | 'drive';

export interface ServicePackage {
  id: string;
  name: { ar: string; fr: string; en: string };
  badge?: { ar: string; fr: string; en: string };
  price: string;
  period: { ar: string; fr: string; en: string };
  description: { ar: string; fr: string; en: string };
  features: { ar: string; fr: string; en: string }[];
  highlighted?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: { ar: string; fr: string; en: string };
  project: string;
  quote: { ar: string; fr: string; en: string };
  rating: number;
  avatar: string;
}

export interface Article {
  id: string;
  title: { ar: string; fr: string; en: string };
  category: 'تسويق' | 'تأسيس' | 'تجارة إلكترونية' | 'نصائح قانونية';
  readTime: string;
  date: string;
  summary: { ar: string; fr: string; en: string };
  content: { ar: string; fr: string; en: string };
  image: string;
  downloadUrl: string;
  fileType: 'PDF' | 'EXCEL' | 'PPTX' | 'DOCX';
  fileName: string;
}

export interface ResourceTemplate {
  id: string;
  title: { ar: string; fr: string; en: string };
  type: 'PDF' | 'EXCEL' | 'PPTX' | 'DOCX';
  fileType: 'PDF' | 'EXCEL' | 'PPTX' | 'DOCX';
  downloadUrl: string;
  fileName: string;
  description: { ar: string; fr: string; en: string };
  downloadsCount: number;
  size: string;
}

export interface NameCheckResult {
  query: string;
  domains: { ext: string; available: boolean; price?: string }[];
  socials: { platform: string; handle: string; available: boolean }[];
  trademarkAvailable: boolean;
  score: number;
}
