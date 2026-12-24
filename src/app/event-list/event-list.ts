import { Component, computed, inject, input, signal } from '@angular/core';
import { EVENTS, Favorites } from '../events';
import { EventCard } from '../event-card/event-card';
@Component({ selector: 'app-event-list', imports: [EventCard], templateUrl: './event-list.html' })
export class EventList {
  private favorites = inject(Favorites);
  events = signal(EVENTS);
  favoritesOnly = input(false);
  selected = signal('All');
  categories = ['All', 'Workshop', 'Talk', 'Sport'];
  visible = computed(() =>
    this.events().filter(
      (e) =>
        (!this.favoritesOnly() || this.favorites.ids().includes(e.id)) &&
        (this.selected() === 'All' || e.category === this.selected()),
    ),
  );
  isFavorite(id: number) {
    return this.favorites.ids().includes(id);
  }
  toggle(id: number) {
    this.favorites.toggle(id);
  }
}
