// Tot conținutul editabil al șablonului stă în acest fișier.
// DEMO — înlocuiți cu datele clinicii: numele, persoanele, prețurile și statisticile de mai jos sunt fictive.
import type { AboutInfo, BlogPost, PricingItem, ResultCase, Service, SiteInfo, TeamMember, Testimonial } from './types';

// DEMO — înlocuiți cu datele clinicii
export const SITE: SiteInfo = {
  clinicName: 'Luminis Dental',
  logoLetter: 'L',
  headline: ['Zâmbetul tău,', 'refăcut cu', 'precizie'],
  lead: 'Tehnologie digitală de ultimă generație și medici dedicați, pentru tratamente complete și un zâmbet sănătos, în care să ai încredere.',
  highlight: ['Tehnologie digitală', 'zâmbet sănătos'],
  patientsCount: '+2K',
  loyalty: { value: '98%', label: 'dintre pacienți revin la noi' },
  phone: '0721 000 000',
  email: 'programari@luminis-dental.ro',
  address: 'Str. Exemplu nr. 10, București',
  hours: 'Luni–Vineri 9:00–20:00 · Sâmbătă 9:00–14:00',
  socials: { facebook: 'https://facebook.com', instagram: 'https://instagram.com', youtube: 'https://youtube.com' },
};

// DEMO — înlocuiți cu datele clinicii
export const ABOUT: AboutInfo = {
  eyebrow: 'Despre noi',
  title: 'O clinică în care precizia tehnologiei întâlnește grija pentru om',
  text: [
    'De la prima consultație până la ultimul control, fiecare plan de tratament pornește de la o scanare digitală 3D și de la o discuție sinceră despre ce îți dorești.',
    'Lucrăm cu echipamente moderne, protocoale de sterilizare stricte și anestezie computerizată, ca fiecare vizită să fie liniștită și fără durere.',
  ],
  image: '/media/about/clinic.webp',
  facts: [
    { value: '12', label: 'ani de experiență' },
    { value: '6', label: 'specialiști dedicați' },
    { value: '3D', label: 'diagnostic digital' },
  ],
};

// DEMO — înlocuiți cu datele clinicii
export const SERVICES: Service[] = [
  {
    id: 'implantologie',
    title: 'Implantologie',
    description: 'Înlocuim dinții lipsă cu implanturi care arată, se simt și funcționează ca dinții naturali.',
    image: '/media/services/implantologie.webp',
    longDescription:
      'Implantul dentar este o rădăcină artificială din titan, inserată în os, peste care se fixează o coroană ceramică. Planificăm fiecare intervenție pe baza unei tomografii 3D, cu ghid chirurgical, pentru o poziționare exactă și o vindecare rapidă.',
    benefits: ['Planificare digitală 3D', 'Rezultat natural și durabil', 'Păstrează osul maxilar', 'Fără afectarea dinților vecini'],
    faqs: [
      { question: 'Este dureroasă inserarea unui implant?', answer: 'Intervenția se face sub anestezie locală, iar majoritatea pacienților descriu disconfortul de după ca fiind ușor, controlat cu analgezice obișnuite.' },
      { question: 'Cât durează întregul tratament?', answer: 'De obicei 3–6 luni, timp în care implantul se integrează în os. În multe cazuri se poate monta o lucrare provizorie încă din prima zi.' },
      { question: 'Cât rezistă un implant?', answer: 'Cu o igienă corectă și controale regulate, un implant poate dura toată viața.' },
    ],
  },
  {
    id: 'ortodontie',
    title: 'Ortodonție',
    description: 'Aliniem dinții cu aparate fixe estetice sau gutiere transparente, la orice vârstă.',
    image: '/media/services/ortodontie.webp',
    longDescription: 'Corectăm înghesuirile, spațiile și problemele de mușcătură cu aparate ceramice, metalice sau gutiere transparente, alese împreună în funcție de stilul tău de viață.',
    benefits: ['Gutiere aproape invizibile', 'Simulare digitală a rezultatului', 'Tratament pentru copii și adulți'],
  },
  {
    id: 'estetica',
    title: 'Estetică dentară',
    description: 'Fațete, albire profesională și remodelare, pentru un zâmbet luminos și armonios.',
    image: '/media/services/estetica.webp',
    longDescription: 'Proiectăm zâmbetul digital înainte de orice intervenție, ca să vezi rezultatul în avans. Folosim fațete ceramice subțiri, albire controlată și restaurări din compozit de înaltă calitate.',
    benefits: ['Design digital al zâmbetului', 'Fațete ceramice subțiri', 'Albire sigură, în cabinet'],
  },
  {
    id: 'endodontie',
    title: 'Endodonție',
    description: 'Tratamente de canal sub microscop, care salvează dintele natural.',
    image: '/media/services/endodontie.webp',
    longDescription: 'Tratăm infecțiile din interiorul dintelui sub microscop operator, cu instrumentar rotativ și obturare 3D a canalelor, ca dintele să rămână pe arcadă cât mai mult timp.',
    benefits: ['Microscop operator', 'Tratament fără durere', 'Salvarea dintelui natural'],
  },
  {
    id: 'chirurgie',
    title: 'Chirurgie orală',
    description: 'Extracții, inclusiv ale molarilor de minte, și adiții osoase, cu recuperare rapidă.',
    image: '/media/services/chirurgie.webp',
    longDescription: 'Realizăm extracții simple și complexe, rezecții apicale și adiții de os, cu tehnici minim invazive care scurtează timpul de vindecare.',
    benefits: ['Tehnici minim invazive', 'Anestezie computerizată', 'Recuperare rapidă'],
  },
  {
    id: 'pedodontie',
    title: 'Pedodonție',
    description: 'Îngrijire blândă pentru cei mici, într-un cabinet în care copiii vin cu plăcere.',
    image: '/media/services/pedodontie.webp',
    longDescription: 'Primele vizite sunt despre încredere. Prevenim cariile prin sigilări și fluorizări și tratăm dinții de lapte cu răbdare, explicând fiecare pas pe înțelesul copilului.',
    benefits: ['Abordare blândă, pe înțelesul copilului', 'Sigilări și fluorizări', 'Educație pentru igiena orală'],
  },
];

// DEMO — înlocuiți cu datele clinicii
export const TEAM: TeamMember[] = [
  { id: 'andrei-ionescu', name: 'Dr. Andrei Ionescu', role: 'Implantologie', bio: 'Medic fondator, peste 12 ani de experiență în chirurgie orală și implantologie ghidată digital.', image: '/media/team/andrei-ionescu.webp' },
  { id: 'maria-popa', name: 'Dr. Maria Popa', role: 'Ortodonție', bio: 'Specialistă în tratamentul cu gutiere transparente și aparate ceramice pentru adulți.', image: '/media/team/maria-popa.webp' },
  { id: 'elena-dumitru', name: 'Dr. Elena Dumitru', role: 'Estetică dentară', bio: 'Pasionată de designul digital al zâmbetului, fațete ceramice și restaurări minim invazive.', image: '/media/team/elena-dumitru.webp' },
  { id: 'radu-stan', name: 'Dr. Radu Stan', role: 'Endodonție', bio: 'Lucrează exclusiv sub microscop, cu accent pe salvarea dinților naturali.', image: '/media/team/radu-stan.webp' },
  { id: 'ioana-marin', name: 'Dr. Ioana Marin', role: 'Pedodonție', bio: 'Transformă vizita la dentist într-o experiență liniștită pentru copii și părinți.', image: '/media/team/ioana-marin.webp' },
  { id: 'mihai-georgescu', name: 'Dr. Mihai Georgescu', role: 'Chirurgie orală', bio: 'Experiență în extracții complexe și adiții osoase, cu tehnici minim invazive.', image: '/media/team/mihai-georgescu.webp' },
];

// DEMO — înlocuiți cu datele clinicii
export const TESTIMONIALS: Testimonial[] = [
  { id: 'andreea', text: 'Mi-a fost frică de dentist toată viața. Aici mi s-a explicat fiecare pas, nu am simțit nimic, iar implantul arată exact ca dinții mei.', author: 'Andreea M.', treatment: 'Implant dentar', avatar: '/media/testimonials/andreea.webp' },
  { id: 'cristian', text: 'Am văzut simularea zâmbetului înainte să încep tratamentul. Rezultatul final a fost chiar mai bun decât mă așteptam.', author: 'Cristian D.', treatment: 'Fațete ceramice', avatar: '/media/testimonials/cristian.webp' },
  { id: 'simona', text: 'Fetița mea abia așteaptă controalele. Asta spune tot despre răbdarea echipei.', author: 'Simona R.', treatment: 'Pedodonție', avatar: '/media/testimonials/simona.webp' },
];

// DEMO — înlocuiți cu datele clinicii
export const BLOG_POSTS: BlogPost[] = [
  { id: 'implant-vs-punte', title: 'Implant sau punte dentară: cum alegi soluția potrivită', excerpt: 'Diferențele reale de durabilitate, cost și confort, explicate pe înțelesul tuturor.', date: '12 decembrie 2026', category: 'Implantologie', image: '/media/blog/implant-vs-punte.webp' },
  { id: 'gutiere', title: 'Gutierele transparente funcționează și la adulți?', excerpt: 'Ce poate corecta un tratament cu gutiere și cât durează de fapt.', date: '28 noiembrie 2026', category: 'Ortodonție', image: '/media/blog/gutiere.webp' },
  { id: 'albire', title: 'Albirea dentară: mituri și adevăruri', excerpt: 'Este sigură albirea profesională? Ce trebuie să știi înainte și după.', date: '14 noiembrie 2026', category: 'Estetică', image: '/media/blog/albire.webp' },
  { id: 'prima-vizita', title: 'Prima vizită a copilului la dentist', excerpt: 'Când e momentul potrivit și cum îl pregătești ca totul să fie o joacă.', date: '30 octombrie 2026', category: 'Pedodonție', image: '/media/blog/prima-vizita.webp' },
];

// DEMO — înlocuiți cu prețurile clinicii
export const PRICING: PricingItem[] = [
  { id: 'consultatie', title: 'Consultație și plan de tratament', price: '150', unit: 'lei', description: 'Primul pas, fără surprize.', features: ['Examinare completă', 'Radiografie panoramică digitală', 'Plan de tratament scris'] },
  { id: 'igienizare', title: 'Igienizare profesională', price: '350', unit: 'lei', description: 'Detartraj, periaj și Air-Flow.', features: ['Detartraj cu ultrasunete', 'Air-Flow pentru pete', 'Periaj și fluorizare'] },
  { id: 'implant', title: 'Implant dentar', price: 'de la 3.200', unit: 'lei', description: 'Implant premium, cu planificare 3D.', features: ['Tomografie 3D inclusă', 'Ghid chirurgical', 'Garanție pe viață pentru implant'], featured: true },
  { id: 'gutiere', title: 'Tratament cu gutiere', price: 'de la 9.500', unit: 'lei', description: 'Aliniere aproape invizibilă.', features: ['Simulare digitală', 'Controale incluse', 'Retenție după tratament'] },
];

// DEMO — înlocuiți cu cazurile clinicii (cu acordul pacienților)
export const RESULTS: ResultCase[] = [
  { id: 'fatete', title: 'Fațete ceramice', before: '/media/results/fatete-before.webp', after: '/media/results/fatete-after.webp', note: '8 fațete, 2 vizite' },
  { id: 'albire', title: 'Albire profesională', before: '/media/results/albire-before.webp', after: '/media/results/albire-after.webp', note: '1 ședință în cabinet' },
  { id: 'ortodontie', title: 'Aliniere cu gutiere', before: '/media/results/ortodontie-before.webp', after: '/media/results/ortodontie-after.webp', note: '11 luni de tratament' },
];
