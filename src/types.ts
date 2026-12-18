export interface Service {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  benefits?: string[];
  faqs?: { question: string; answer: string }[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
}

export interface Testimonial {
  id: string;
  text: string;
  author: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
}
