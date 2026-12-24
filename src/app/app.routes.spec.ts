import { TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';
describe('EventHub routing', () => {
  beforeEach(() =>
    TestBed.configureTestingModule({
      providers: [provideRouter(routes, withComponentInputBinding())],
    }),
  );
  it('redirects the home page to the catalog', async () => {
    const harness = await RouterTestingHarness.create('/');
    expect(harness.routeNativeElement?.textContent).toContain('Discover campus events');
  });
  it('shows event details and handles a missing ID', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/events/1');
    expect(harness.routeNativeElement?.textContent).toContain('TypeScript Workshop');
    await harness.navigateByUrl('/events/999');
    expect(harness.routeNativeElement?.textContent).toContain('Event not found');
  });
  it('loads About and handles unknown URLs', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/about');
    expect(harness.routeNativeElement?.textContent).toContain('About EventHub');
    await harness.navigateByUrl('/missing');
    expect(harness.routeNativeElement?.textContent).toContain('Page not found');
  });
  it('shows the favorites page', async () => {
    const harness = await RouterTestingHarness.create('/favorites');
    expect(harness.routeNativeElement?.textContent).toContain('No events available');
  });
});
