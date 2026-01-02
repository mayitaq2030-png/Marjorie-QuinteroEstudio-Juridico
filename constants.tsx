
import { PracticeArea, TeamMember, BlogPost, FAQItem } from './types';

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: 'corp',
    title: 'Derecho Corporativo',
    description: 'Asesoría estratégica en fusiones, adquisiciones y gobierno corporativo para conglomerados internacionales.',
    icon: 'corporate_fare',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 'civil',
    title: 'Derecho Civil',
    description: 'Gestión patrimonial exclusiva, sucesiones complejas y prevención estratégica de litigios civiles.',
    icon: 'balance',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 'litigation',
    title: 'Litigios y Arbitraje',
    description: 'Representación de élite en disputas comerciales críticas con un historial de éxito impecable.',
    icon: 'gavel',
    image: 'https://images.unsplash.com/photo-1505664194779-8beaceb93744?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 'ip',
    title: 'Propiedad Intelectual',
    description: 'Protección estratégica de activos intangibles, patentes y marcas a nivel global.',
    icon: 'lightbulb',
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 'realestate',
    title: 'Derecho Inmobiliario',
    description: 'Asesoramiento en operaciones de compraventa y desarrollo de proyectos de gran escala.',
    icon: 'apartment',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 'tax',
    title: 'Derecho Fiscal',
    description: 'Optimización de estructuras tributarias y cumplimiento alineado con objetivos de alto nivel.',
    icon: 'account_balance',
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=1000&auto=format&fit=crop'
  }
];

export const TEAM: TeamMember[] = [
  {
    id: 'silva',
    name: 'Dr. Roberto Silva',
    role: 'Socio Director',
    specialty: 'Derecho Corporativo',
    bio: 'Más de 25 años liderando fusiones internacionales y estrategias de gobierno corporativo de alto nivel.',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 'ordonez',
    name: 'Dra. Carmen Ordoñez',
    role: 'Socia Fundadora',
    specialty: 'Litigio Civil & Arbitraje',
    bio: 'Reconocida internacionalmente por su precisión en la resolución de disputas comerciales complejas.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1000&auto=format&fit=crop'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'Tendencias en Fusiones y Adquisiciones 2024',
    category: 'Corporativo',
    date: '15 Nov, 2023',
    readTime: '6 min',
    summary: 'Un análisis profundo sobre las nuevas regulaciones en transacciones transfronterizas y su impacto.',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1000&auto=format&fit=crop',
    author: 'Roberto Silva',
    authorRole: 'Socio Director',
    authorImage: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: '2',
    title: 'IA y el Futuro de la Propiedad Intelectual',
    category: 'Tecnología',
    date: '28 Oct, 2023',
    readTime: '10 min',
    summary: 'Navegando las complejidades legales de los derechos de autor generados por inteligencia artificial.',
    image: 'https://images.unsplash.com/photo-1507146426996-ef05306b995a?q=80&w=1000&auto=format&fit=crop',
    author: 'Sofia Valderrama',
    authorRole: 'Asociada Senior',
    authorImage: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop'
  }
];

export const FAQS: FAQItem[] = [
  {
    category: 'legal',
    question: '¿Cómo se garantiza la confidencialidad de mi caso?',
    answer: 'Implementamos protocolos de seguridad de grado militar y nos regimos por los más estrictos estándares de secreto profesional.'
  },
  {
    category: 'fees',
    question: '¿Manejan modelos de honorarios flexibles?',
    answer: 'Ofrecemos estructuras de honorarios transparentes, incluyendo tarifas planas por proyecto y modelos de iguala mensual adaptados.'
  }
];
