export interface SiteInfo {
  clinicName: string;
  logoLetter: string;
  /** Headline, one entry per desktop line (3 lines). */
  headline: string[];
  /** Short supporting text; words listed in `highlight` are shown in full white. */
  lead: string;
  highlight: string[];
  patientsCount: string;
  loyalty: { value: string; label: string };
  phone: string;
  email: string;
  address: string;
  hours: string;
  socials: { facebook: string; instagram: string; youtube: string };
  /** Linkurile apar în subsol doar dacă sunt completate. */
  legal?: { privacy?: string; terms?: string };
}

export interface AboutInfo {
  eyebrow: string;
  title: string;
  text: string[];
  image: string;
  facts: { value: string; label: string }[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  image: string;
  longDescription?: string;
  benefits?: string[];
  faqs?: { question: string; answer: string }[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface Testimonial {
  id: string;
  text: string;
  author: string;
  treatment: string;
  avatar: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  image: string;
}

export interface PricingItem {
  id: string;
  title: string;
  price: string;
  unit?: string;
  description: string;
  features: string[];
  featured?: boolean;
}

export interface ResultCase {
  id: string;
  title: string;
  /** Calea fotografiei; lăsați gol pentru placeholder. */
  before?: string;
  after?: string;
  note: string;
}
