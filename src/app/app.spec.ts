import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';

describe('App routes', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
  });

  it('renders the Spanish home page at /', async () => {
    const harness = await RouterTestingHarness.create('/');
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toContain(
      'Mensajes, notas y cuentas del colegio',
    );
    expect(document.documentElement.lang).toBe('es');
  });

  it('renders the English home page at /en', async () => {
    const harness = await RouterTestingHarness.create('/en');
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toContain(
      'School messages, grades and accounts',
    );
    expect(document.documentElement.lang).toBe('en');
  });

  it.each(['/', '/en'])(
    'has a target for every in-page link on %s, and no placeholders',
    async (url) => {
      const page = (await RouterTestingHarness.create(url)).routeNativeElement!;
      const links = [...page.querySelectorAll('a')].map((a) => a.getAttribute('href') ?? '');
      for (const href of links.filter((h) => h.includes('#'))) {
        const [path, id] = href.split('#');
        expect(path).toBe(url);
        expect(page.querySelector(`[id="${id}"]`), href).not.toBeNull();
      }
      expect(page.innerHTML).not.toMatch(/\[(SU|YOUR) /);
    },
  );
});
