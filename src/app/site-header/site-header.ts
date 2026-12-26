import { Component, computed, input, signal } from '@angular/core';

interface HeaderCopy {
  home: string;
  homeLabel: string;
  navLabel: string;
  links: { href: string; label: string }[];
  switchHref: string;
  switchLang: string;
  switchText: string;
  switchLabel: string;
  signIn: string;
  demo: string;
  openMenu: string;
  closeMenu: string;
}

export const HEADER_COPY: Record<'en' | 'es', HeaderCopy> = {
  en: {
    home: '/en#inicio',
    homeLabel: 'Skooltrak home',
    navLabel: 'Main',
    links: [
      { href: '/en#avisos', label: 'Notices' },
      { href: '/en#tienda', label: 'Store' },
      { href: '/en#docentes', label: 'Teachers' },
      { href: '/en#familias', label: 'Families' },
      { href: '/en#seguridad', label: 'Safety' },
      { href: '/en#funciones', label: 'Features' },
    ],
    switchHref: '/',
    switchLang: 'es',
    switchText: 'ES',
    switchLabel: 'Ver en español',
    signIn: 'Sign in',
    demo: 'Book a demo',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
  },
  es: {
    home: '/#inicio',
    homeLabel: 'Inicio de Skooltrak',
    navLabel: 'Principal',
    links: [
      { href: '/#avisos', label: 'Avisos' },
      { href: '/#tienda', label: 'Tienda' },
      { href: '/#docentes', label: 'Docentes' },
      { href: '/#familias', label: 'Familias' },
      { href: '/#seguridad', label: 'Seguridad' },
      { href: '/#funciones', label: 'Funciones' },
    ],
    switchHref: '/en',
    switchLang: 'en',
    switchText: 'EN',
    switchLabel: 'View in English',
    signIn: 'Iniciar sesión',
    demo: 'Agendar una demo',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
  },
};

@Component({
  selector: 'app-site-header',
  templateUrl: './site-header.html',
  styleUrl: './site-header.css',
  host: { '(document:keydown.escape)': 'close()' },
})
export class SiteHeader {
  readonly lang = input.required<'en' | 'es'>();
  protected readonly copy = computed(() => HEADER_COPY[this.lang()]);
  protected readonly open = signal(false);

  protected toggle(): void {
    this.open.update((v) => !v);
  }

  protected close(): void {
    this.open.set(false);
  }
}
