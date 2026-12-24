import { TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { App } from './app';
import { EventList } from './event-list/event-list';
import { EventDetails } from './event-details/event-details';
import { Favorites } from './events';
describe('EventHub', () => {
  beforeEach(() =>
    TestBed.configureTestingModule({
      imports: [App, EventList, EventDetails],
      providers: [provideRouter([], withComponentInputBinding())],
    }),
  );
  it('renders the header and navigation', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('EventHub');
  });
  it('filters events and updates favorites', () => {
    const fixture = TestBed.createComponent(EventList);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('app-event-card').length).toBe(6);
    fixture.componentInstance.selected.set('Workshop');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('app-event-card').length).toBe(2);
    const button = fixture.nativeElement.querySelector('.favorite-button') as HTMLButtonElement;
    button.click();
    fixture.detectChanges();
    expect(TestBed.inject(Favorites).ids().length).toBe(1);
    button.click();
    expect(TestBed.inject(Favorites).ids().length).toBe(0);
  });
  it('shows an empty favorites list', () => {
    const fixture = TestBed.createComponent(EventList);
    fixture.componentRef.setInput('favoritesOnly', true);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('No events available');
  });
  it('handles an unknown event id', () => {
    const fixture = TestBed.createComponent(EventDetails);
    fixture.componentRef.setInput('id', '999');
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Event not found');
  });
});
