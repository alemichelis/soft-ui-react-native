import {User} from './types';
import {unsplash} from './images';

export const DEMO_USER: User = {
  name: 'Sofía Martínez',
  email: 'sofia.martinez@example.com',
  avatar: unsplash('photo-1494790108377-be9c29b29330', 200),
  homeCity: 'Buenos Aires, Argentina',
  memberSince: 2019,
  stats: {trips: 24, countries: 17, reviews: 58},
};

/** Destinations shown as "Mis viajes" on the profile. */
export const PAST_TRIP_IDS = ['santorini', 'kioto', 'islandia', 'dolomitas'];
