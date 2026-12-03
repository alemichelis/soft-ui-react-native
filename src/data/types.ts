import {Ionicons} from '@expo/vector-icons';

export type CategoryId = 'playa' | 'montana' | 'ciudad' | 'naturaleza';

export interface Category {
  id: CategoryId;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
}

export interface Destination {
  id: string;
  name: string;
  country: string;
  category: CategoryId;
  image: string;
  rating: number;
  reviews: number;
  /** Price per person, in US dollars. */
  priceFrom: number;
  nights: number;
  bestSeason: string;
  temperature: string;
  summary: string;
  description: string;
  highlights: string[];
}

export interface Experience {
  id: string;
  destinationId: string;
  title: string;
  location: string;
  image: string;
  duration: string;
  rating: number;
  /** Price per person, in US dollars. */
  price: number;
}

export type GuideCategory = 'Consejos' | 'Destinos' | 'Gastronomía';

export interface Author {
  name: string;
  avatar: string;
}

export interface Guide {
  id: string;
  title: string;
  excerpt: string;
  category: GuideCategory;
  image: string;
  author: Author;
  /** ISO date (YYYY-MM-DD). */
  publishedAt: string;
  readMinutes: number;
  body: string[];
}

export interface User {
  name: string;
  email: string;
  avatar?: string;
  homeCity: string;
  memberSince: number;
  stats: {trips: number; countries: number; reviews: number};
}
