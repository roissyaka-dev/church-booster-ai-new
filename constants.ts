
import { Product, Testimonial, BlogArticle } from './types';

export const HERO_IMAGES = [
  'https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&q=80&w=1200',
  'https://images.unsplash.com/photo-1510519133417-2ad9c3e94bd0?auto=format&fit=crop&q=80&w=1200',
  'https://images.unsplash.com/photo-1544427928-c49cdfebf193?auto=format&fit=crop&q=80&w=1200',
  'https://images.unsplash.com/photo-1515162305285-0293e4767cc2?auto=format&fit=crop&q=80&w=1200'
];

export const PORTFOLIO_IMAGES = [
  'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=400',
  'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=400',
  'https://images.unsplash.com/photo-1557838923-2985c318be48?auto=format&fit=crop&q=80&w=400',
  'https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&q=80&w=400',
  'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=400',
  'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=400',
  'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=400',
  'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=400',
  'https://images.unsplash.com/photo-1600880212319-752439b3bb31?auto=format&fit=crop&q=80&w=400',
  'https://images.unsplash.com/photo-1572044162444-ad60f128bde7?auto=format&fit=crop&q=80&w=400',
  'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=400',
  'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&q=80&w=400',
  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=400',
  'https://images.unsplash.com/photo-1553481187-be93c21490a9?auto=format&fit=crop&q=80&w=400',
  'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=400',
  'https://images.unsplash.com/photo-1551288049-bbbda536339a?auto=format&fit=crop&q=80&w=400',
];

export const PRODUCTS: Product[] = [
  { id: '1', name: 'Guide de Communication Pastorale', price: '15$', image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=400', link: 'https://example.com/guide' },
  { id: '2', name: 'Pack Templates Canva Ministère', price: '25$', image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=400', link: 'https://example.com/templates' },
  { id: '3', name: 'Formation Growth YouTube Eglise', price: '50$', image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=400', link: 'https://example.com/training' },
  { id: '4', name: 'E-book: Evangélisation Digitale', price: '10$', image: 'https://images.unsplash.com/photo-1589998059171-988d887df646?auto=format&fit=crop&q=80&w=400', link: 'https://example.com/ebook' },
];

export const TESTIMONIALS: Testimonial[] = [
  { id: '1', name: 'Pasteur Samuel', ministry: 'Ministère de la Grâce', text: 'Depuis que Church Booster AI s\'occupe de nos visuels, notre audience a doublé sur Facebook.', image: 'https://i.pravatar.cc/150?u=samuel' },
  { id: '2', name: 'Evangéliste Marie', ministry: 'Réveil des Nations', text: 'La formation sur la communication digitale a radicalement changé ma façon d\'approcher les réseaux sociaux.', image: 'https://i.pravatar.cc/150?u=marie' },
];

export const ARTICLES: BlogArticle[] = [
  {
    id: '1',
    title: 'L\'IA au service du Ministère',
    excerpt: 'Comment gagner du temps dans votre préparation de messages.',
    content: 'L\'IA est un outil précieux...',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800',
    date: '15 Juin 2024',
    category: 'Technologie',
    author: 'Equipe Tech'
  }
];
