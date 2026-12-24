import { Component, input, output } from '@angular/core';
import { CurrencyPipe, DatePipe, UpperCasePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HubEvent } from '../events';
@Component({
  selector: 'app-event-card',
  imports: [CurrencyPipe, DatePipe, UpperCasePipe, RouterLink],
  templateUrl: './event-card.html',
})
export class EventCard {
  event = input.required<HubEvent>();
  favorite = input(false);
  favoriteChange = output<number>();
}
