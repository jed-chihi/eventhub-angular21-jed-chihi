import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `<section class="detail">
    <div class="eyebrow muted">404</div>
    <h1>Page not found</h1>
    <p>This page does not exist.</p>
    <a class="back" routerLink="/events">← Back to events</a>
  </section>`,
})
export class NotFound {}
