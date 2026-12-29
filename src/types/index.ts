export interface Service {
  id: string;
  name: string;
  price: string;
  duration: string;
}

export interface PortfolioItem {
  id: string;
  category: 'Francesinha' | 'Nail art' | 'Cromado' | 'Alongamento';
  image: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Testimonial {
  text: string;
  author: string;
}

export interface SiteContent {
  hero: { name: string; title: string; subtitle: string; city: { nome: string; mapaUrl: string }; subtitleEnd: string; cta: string };
  about: { text: string; image: string };
  services: Service[];
  portfolio: PortfolioItem[];
  faq: FAQItem[];
  testimonials: Testimonial[];
  contact: { address: string; hours: string; instagram: string; whatsapp: string; mapEmbedUrl?: string };
}
