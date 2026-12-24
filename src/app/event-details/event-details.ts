import { Component, computed, inject, input } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { EVENTS, Favorites } from '../events';
@Component({
  selector: 'app-event-details',
  imports: [CurrencyPipe, DatePipe, RouterLink],
  templateUrl: './event-details.html',
})
export class EventDetails {
  id = input.required<string>();
  private favorites = inject(Favorites);
  event = computed(() => EVENTS.find((e) => String(e.id) === this.id()));
  saved = computed(() => this.favorites.ids().includes(Number(this.id())));
  toggle(id: number) {
    this.favorites.toggle(id);
  }
}
