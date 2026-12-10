import { Component, OnInit, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';
import { filter, map } from 'rxjs';
import { ROUTES, SITE, SITE_BASE_URL } from './core/constants/site.constants';
import { FooterComponent } from './layout/footer/footer.component';
import { HeaderComponent } from './layout/header/header.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, HeaderComponent, FooterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit {
  readonly site = SITE;
  readonly routes = ROUTES;
  /**
   * Schnellkontakt-Leiste (nur Handy): auf der Angebotsseite ausgeblendet,
   * auf der Karriereseite mit „Jetzt bewerben“ statt „Angebot anfragen“.
   */
  readonly callbarMode = signal<'default' | 'careers' | 'none'>('default');

  constructor(
    private router: Router,
    private title: Title,
    private meta: Meta
  ) {}

  ngOnInit(): void {
    const setSeo = (seo: { title: string; description: string } | null): void => {
      if (!seo) return;
      this.title.setTitle(seo.title);
      this.meta.updateTag({ name: 'description', content: seo.description });
      this.meta.updateTag({ property: 'og:title', content: seo.title });
      this.meta.updateTag({ property: 'og:description', content: seo.description });
      const canonicalUrl = SITE_BASE_URL + this.router.url.split('?')[0];
      this.meta.updateTag({ rel: 'canonical', href: canonicalUrl });
      this.meta.updateTag({ property: 'og:url', content: canonicalUrl });
    };

    this.router.events
      .pipe(
        filter((e): e is NavigationEnd => e instanceof NavigationEnd),
        map((e) => {
          this.callbarMode.set(this.callbarModeFor(e.urlAfterRedirects));
          return this.getSeoFromRoute();
        })
      )
      .subscribe(setSeo);

    setSeo(this.getSeoFromRoute());
  }

  /** Springt zu den offenen Stellen (funktioniert auch bei wiederholtem Tippen) */
  scrollToPositions(): void {
    document.getElementById('stellen')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  private callbarModeFor(url: string): 'default' | 'careers' | 'none' {
    if (url.startsWith('/' + ROUTES.angebot)) return 'none';
    if (url.startsWith('/' + ROUTES.careers)) return 'careers';
    return 'default';
  }

  private getSeoFromRoute(): { title: string; description: string } | null {
    let route = this.router.routerState.root;
    while (route.firstChild) route = route.firstChild;
    return route.snapshot.data['seo'] ?? null;
  }
}
