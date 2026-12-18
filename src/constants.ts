import { Service, TeamMember, Testimonial, BlogPost } from './types';

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'Nume serviciu 1',
    description: 'Descriere serviciu 1 - scurtă prezentare a beneficiilor principale.',
    longDescription: 'Aceasta este o descriere detaliată pentru serviciul 1. Include informații despre procedură, tehnologie și rezultate așteptate.',
    benefits: ['Beneficiu 1', 'Beneficiu 2', 'Beneficiu 3'],
    faqs: [
      { question: 'Întrebare placeholder 1?', answer: 'Răspuns placeholder 1.' },
      { question: 'Întrebare placeholder 2?', answer: 'Răspuns placeholder 2.' },
      { question: 'Întrebare placeholder 3?', answer: 'Răspuns placeholder 3.' },
    ]
  },
  {
    id: '2',
    title: 'Nume serviciu 2',
    description: 'Descriere serviciu 2 - scurtă prezentare a beneficiilor principale.',
  },
  {
    id: '3',
    title: 'Nume serviciu 3',
    description: 'Descriere serviciu 3 - scurtă prezentare a beneficiilor principale.',
  },
  {
    id: '4',
    title: 'Nume serviciu 4',
    description: 'Descriere serviciu 4 - scurtă prezentare a beneficiilor principale.',
  },
  {
    id: '5',
    title: 'Nume serviciu 5',
    description: 'Descriere serviciu 5 - scurtă prezentare a beneficiilor principale.',
  },
  {
    id: '6',
    title: 'Nume serviciu 6',
    description: 'Descriere serviciu 6 - scurtă prezentare a beneficiilor principale.',
  },
];

export const TEAM: TeamMember[] = [
  {
    id: '1',
    name: 'Nume Dentist 1',
    role: 'Specializare 1',
    bio: 'Descriere scurtă despre experiența și pasiunea medicului pentru stomatologie.',
  },
  {
    id: '2',
    name: 'Nume Dentist 2',
    role: 'Specializare 2',
    bio: 'Descriere scurtă despre experiența și pasiunea medicului pentru stomatologie.',
  },
  {
    id: '3',
    name: 'Nume Dentist 3',
    role: 'Specializare 3',
    bio: 'Descriere scurtă despre experiența și pasiunea medicului pentru stomatologie.',
  },
  {
    id: '4',
    name: 'Nume Dentist 4',
    role: 'Specializare 4',
    bio: 'Descriere scurtă despre experiența și pasiunea medicului pentru stomatologie.',
  },
  {
    id: '5',
    name: 'Nume Dentist 5',
    role: 'Specializare 5',
    bio: 'Descriere scurtă despre experiența și pasiunea medicului pentru stomatologie.',
  },
    {
    id: '6',
    name: 'Nume Dentist 6',
    role: 'Specializare 6',
    bio: 'Descriere scurtă despre experiența și pasiunea medicului pentru stomatologie.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    text: 'Testimonial pacient 1 - O experiență excelentă, recomand cu încredere această clinică.',
    author: 'Nume Pacient 1',
  },
  {
    id: '2',
    text: 'Testimonial pacient 2 - Profesionalism și atenție la detalii. Rezultatul este peste așteptări.',
    author: 'Nume Pacient 2',
  },
  {
    id: '3',
    text: 'Testimonial pacient 3 - Atmosferă caldă și medici foarte bine pregătiți.',
    author: 'Nume Pacient 3',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'Titlu articol 1',
    excerpt: 'Descriere articol 1 - o scurtă introducere în subiectul tratat.',
    date: '21 Februarie 2026',
  },
  {
    id: '2',
    title: 'Titlu articol 2',
    excerpt: 'Descriere articol 2 - o scurtă introducere în subiectul tratat.',
    date: '15 Februarie 2026',
  },
  {
    id: '3',
    title: 'Titlu articol 3',
    excerpt: 'Descriere articol 3 - o scurtă introducere în subiectul tratat.',
    date: '10 Februarie 2026',
  },
  {
    id: '4',
    title: 'Titlu articol 4',
    excerpt: 'Descriere articol 4 - o scurtă introducere în subiectul tratat.',
    date: '5 Februarie 2026',
  },
];
