import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { GradebookScreen } from '../../screens/gradebook-screen';
import { HomeScreen } from '../../screens/home-screen';
import { NoticeScreen } from '../../screens/notice-screen';
import { OrdersScreen } from '../../screens/orders-screen';
import { PickupScreen } from '../../screens/pickup-screen';
import { StatementScreen } from '../../screens/statement-screen';
import { HEADER_COPY, SiteHeader } from '../../site-header/site-header';
import { applyPageMeta } from '../page-meta';
import { CONTACT_EMAIL, COPY, Lang } from './copy';

/** The landing page. Its language comes from the route's `lang` data. */
@Component({
  selector: 'app-home',
  imports: [
    SiteHeader,
    HomeScreen,
    PickupScreen,
    NoticeScreen,
    OrdersScreen,
    GradebookScreen,
    StatementScreen,
  ],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  protected readonly lang: Lang = inject(ActivatedRoute).snapshot.data['lang'];
  protected readonly copy = COPY[this.lang];
  protected readonly links = HEADER_COPY[this.lang].links;
  /** Anchors need the page's path because of `<base href="/">`. */
  protected readonly path = this.lang === 'en' ? '/en' : '/';
  protected readonly email = CONTACT_EMAIL;
  protected readonly mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(this.copy.demo.subject)}`;

  constructor() {
    applyPageMeta(this.lang, this.copy.hero.title, this.copy.description);
  }
}
