import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-about',
  imports: [RouterLink],
  template: `<section class="detail">
    <div class="eyebrow muted">OUR PURPOSE</div>
    <h1>About EventHub</h1>
    <p>
      EventHub helps students discover activities organized by the student association. Browse the
      catalog, explore event details and save your favorites for this visit.
    </p>
    <a class="back" routerLink="/events">← Explore events</a>
  </section>`,
})
export class About {}
