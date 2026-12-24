import { Injectable, signal } from '@angular/core';
export interface HubEvent {
  id: number;
  title: string;
  category: string;
  date: string;
  place: string;
  price: number;
  imageUrl: string;
  description: string;
}
export const EVENTS: HubEvent[] = [
  {
    id: 1,
    title: 'TypeScript Workshop',
    category: 'Workshop',
    date: '2027-02-12',
    place: 'Innovation Lab',
    price: 0,
    imageUrl: 'images/code.svg',
    description:
      'Build confidence with TypeScript through hands-on exercises covering types, interfaces and everyday patterns.',
  },
  {
    id: 2,
    title: 'Designing for Everyone',
    category: 'Talk',
    date: '2027-02-19',
    place: 'Main Auditorium',
    price: 0,
    imageUrl: 'images/design.svg',
    description:
      'Explore inclusive design principles and learn how small decisions can make digital experiences more welcoming.',
  },
  {
    id: 3,
    title: 'Campus Sports Day',
    category: 'Sport',
    date: '2027-03-06',
    place: 'University Field',
    price: 5,
    imageUrl: 'images/sport.svg',
    description:
      'Join friendly team games and outdoor challenges with students from across campus.',
  },
  {
    id: 4,
    title: 'Creative Coding Lab',
    category: 'Workshop',
    date: '2027-03-13',
    place: 'Studio 02',
    price: 12,
    imageUrl: 'images/design.svg',
    description:
      'Experiment with color, shapes and generative visuals in a collaborative creative session.',
  },
  {
    id: 5,
    title: 'Developer Meetup',
    category: 'Talk',
    date: '2027-03-20',
    place: 'Student Center',
    price: 0,
    imageUrl: 'images/code.svg',
    description:
      'Meet fellow developers, share project ideas and hear short talks from the student community.',
  },
  {
    id: 6,
    title: 'Indoor Team Challenge',
    category: 'Sport',
    date: '2027-04-03',
    place: 'Sports Hall',
    price: 8,
    imageUrl: 'images/sport.svg',
    description:
      'Compete in a series of approachable indoor team challenges. All experience levels are welcome.',
  },
];
@Injectable({ providedIn: 'root' })
export class Favorites {
  readonly ids = signal<number[]>([]);
  toggle(id: number) {
    this.ids.update((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]));
  }
}
