import { DOCUMENT } from '@angular/common';
import { inject } from '@angular/core';
import { Meta } from '@angular/platform-browser';

const SITE = 'https://skooltrak.com';

/** Sets the document language, description and link-preview tags for a localized page. */
export function applyPageMeta(lang: 'en' | 'es', title: string, description: string): void {
  const meta = inject(Meta);
  inject(DOCUMENT).documentElement.lang = lang;
  meta.updateTag({ name: 'description', content: description });
  meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
  const preview = {
    'og:type': 'website',
    'og:site_name': 'Skooltrak',
    'og:url': lang === 'en' ? `${SITE}/en` : `${SITE}/`,
    'og:locale': lang === 'en' ? 'en_US' : 'es_PA',
    'og:title': title,
    'og:description': description,
    'og:image': `${SITE}/og-${lang}.png`,
    'og:image:width': '1200',
    'og:image:height': '630',
  };
  for (const [property, content] of Object.entries(preview)) {
    meta.updateTag({ property, content });
  }
}
