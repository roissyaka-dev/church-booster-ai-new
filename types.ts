
export enum UserRole {
  ADMIN = 'ADMIN',
  USER = 'USER'
}

export interface UserProfile {
  name: string;
  role: UserRole;
  whatsapp?: string;
  email?: string;
  ministry?: string;
}

export interface Product {
  id: string;
  name: string;
  price: string;
  image: string;
  link: string;
}

export interface Testimonial {
  id: string;
  name: string;
  ministry: string;
  text: string;
  image: string;
}

export interface ContentBlock {
  type: 'text' | 'image' | 'video' | 'link';
  value: string;
  meta?: string; // Utilisé pour l'URL du lien ou la légende de l'image
}

export interface ServiceOrder {
  id: string;
  userId?: string;
  type: string;
  status: 'En attente' | 'En cours' | 'Terminé';
  date: string;
  details: any;
}

export interface AppNotification {
  id: string;
  userId?: string;
  title: string;
  message: string;
  date: string;
  read: boolean;
  role: UserRole;
}

export interface BlogArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string; // On garde en string mais on peut stocker du JSON ou HTML
  blocks?: ContentBlock[]; // Optionnel pour le nouvel éditeur
  image: string;
  date: string;
  category: string;
  author: string;
}

export interface BlogComment {
  id: string;
  userId: string;
  userName: string;
  text: string;
  date: string;
  timestamp: any;
}
