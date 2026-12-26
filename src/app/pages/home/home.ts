import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { GradebookScreen } from '../../screens/gradebook-screen';
import { NoticeScreen } from '../../screens/notice-screen';
import { OrdersScreen } from '../../screens/orders-screen';
import { StatementScreen } from '../../screens/statement-screen';
import { SiteHeader } from '../../site-header/site-header';
import { applyPageMeta } from '../page-meta';
import { CONTACT_EMAIL, COPY, Lang } from './copy';

/** The landing page. Its language comes from the route's `lang` data. */
@Component({
  selector: 'app-home',
  imports: [SiteHeader, NoticeScreen, OrdersScreen, GradebookScreen, StatementScreen],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  protected readonly lang: Lang = inject(ActivatedRoute).snapshot.data['lang'];
  protected readonly copy = COPY[this.lang];
  /** Anchors need the page's path because of `<base href="/">`. */
  protected readonly path = this.lang === 'en' ? '/en' : '/';
  protected readonly email = CONTACT_EMAIL;
  protected readonly mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(this.copy.demo.subject)}`;

  constructor() {
    applyPageMeta(this.lang, this.copy.description);
  }
}
