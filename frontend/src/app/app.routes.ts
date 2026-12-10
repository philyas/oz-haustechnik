import { Routes } from '@angular/router';

/** SEO-Daten pro Route – Titel & Beschreibung für Suchmaschinen */
export const routeSeo = {
  home: {
    title: 'OZ Haustechnik – Heizung & Sanitär | Michelstadt',
    description:
      'Meisterbetrieb für Heizung und Sanitär in Michelstadt: Reparatur, Wartung, Heizungstausch und Wärmepumpen im Odenwaldkreis. Notdienst rund um die Uhr: 0151 11519151.',
  },
  about: {
    title: 'Über uns | OZ Haustechnik Michelstadt',
    description:
      'OZ Haustechnik ist ein Meisterbetrieb für Heizung, Sanitär und Klima in Michelstadt. Inhaber Ömer Özcicek, Einsatzgebiet Odenwaldkreis.',
  },
  careers: {
    title: 'Jobs & Ausbildung im SHK-Handwerk | OZ Haustechnik Michelstadt',
    description: 'Ausbildung oder Einstieg als SHK-Fachkraft bei OZ Haustechnik in Michelstadt. Entdecke die Stellen und bewirb dich per E-Mail.',
  },
  contact: {
    title: 'Kontakt | OZ Haustechnik – Heizung & Sanitär',
    description:
      'OZ Haustechnik in Michelstadt: Telefon 0151 11519151, Mo–Sa 8–22 Uhr, im Notfall rund um die Uhr. E-Mail info@oz-haustechnik.de.',
  },
  quote: {
    title: 'Angebot anfragen | OZ Haustechnik',
    description:
      'Kosten für Reparatur, Wartung oder Heizungstausch in wenigen Schritten einschätzen und unverbindlich ein Angebot von OZ Haustechnik anfragen.',
  },
  imprint: {
    title: 'Impressum | OZ Haustechnik',
    description: 'Impressum und rechtliche Angaben zu OZ Haustechnik, Michelstadt.',
  },
  privacy: {
    title: 'Datenschutz | OZ Haustechnik',
    description: 'Datenschutzerklärung von OZ Haustechnik.',
  },
} as const;

export const routes: Routes = [
  {
    path: '',
    data: { seo: routeSeo.home },
    loadComponent: () =>
      import('./features/home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'ueber-uns',
    data: { seo: routeSeo.about },
    loadComponent: () =>
      import('./features/pages/about-page/about-page.component').then(
        (m) => m.AboutPageComponent
      ),
  },
  {
    path: 'karriere',
    data: { seo: routeSeo.careers },
    loadComponent: () =>
      import('./features/pages/careers-page/careers-page.component').then(
        (m) => m.CareersPageComponent
      ),
  },
  {
    path: 'kontakt',
    data: { seo: routeSeo.contact },
    loadComponent: () =>
      import('./features/pages/contact-page/contact-page.component').then(
        (m) => m.ContactPageComponent
      ),
  },
  {
    path: 'angebot',
    data: { seo: routeSeo.quote },
    loadComponent: () =>
      import('./features/pages/quote-page/quote-page.component').then(
        (m) => m.QuotePageComponent
      ),
  },
  {
    path: 'impressum',
    data: { seo: routeSeo.imprint },
    loadComponent: () =>
      import('./features/pages/imprint-page/imprint-page.component').then(
        (m) => m.ImprintPageComponent
      ),
  },
  {
    path: 'datenschutz',
    data: { seo: routeSeo.privacy },
    loadComponent: () =>
      import('./features/pages/privacy-page/privacy-page.component').then(
        (m) => m.PrivacyPageComponent
      ),
  },
  { path: '**', redirectTo: '' },
];
