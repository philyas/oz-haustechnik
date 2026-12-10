/**
 * Site-wide constants for OZ Haustechnik
 */
/** Production URL – für Canonical, Open Graph, Sitemap (ohne trailing slash) */
export const SITE_BASE_URL = 'https://www.ozhaustechnik.de';

export const SITE = {
  name: 'OZ Haustechnik',
  baseUrl: SITE_BASE_URL,
  tagline: 'Meisterbetrieb für Heizung, Sanitär und Klima in Michelstadt',
  /** Logo-Tagline: Sanitär • Heizung • Klima • Kundendienst • Regenerative Energie */
  servicesTagline: 'Sanitär • Heizung • Klima • Kundendienst • Regenerative Energie',
  logoPath: 'assets/logo.png',
  owner: 'Ömer Özcicek',
  legalName: 'OZ-Haustechnik',
  legalForm: 'Einzelunternehmen',
  street: 'Im Krähennest 3',
  address: 'Im Krähennest 3, 64720 Michelstadt',
  city: '64720 Michelstadt',
  country: 'Deutschland',
  vatId: 'DE332144095',
  phone: '0151 11519151',
  /** Für tel:-Links (ohne Leerzeichen, international) */
  phoneLink: 'tel:+4915111519151',
  email: 'info@oz-haustechnik.de',
  hours: 'Mo–Sa 8–22 Uhr',
  emergency: 'Im Notfall rund um die Uhr erreichbar',
  lat: 49.6723359,
  lng: 9.0107472,
  googlePlaceId: 'ChIJ679SM4yht0kRxmjFrtSAGMI',
  /** Google-Bewertung – Stand Dezember 2026, bei Gelegenheit von Hand aktualisieren */
  googleRating: '5,0',
  googleReviewCount: 37,
  googleRatingAsOf: 'Dezember 2026',
  instagramUrl: 'https://www.instagram.com/oz_haustechnik/',
  instagramHandle: '@oz_haustechnik',
  googleMapsUrl:
    'https://www.google.com/maps/place/?q=place_id:ChIJ679SM4yht0kRxmjFrtSAGMI',
} as const;

export const ROUTES = {
  home: '',
  about: 'ueber-uns',
  careers: 'karriere',
  contact: 'kontakt',
  angebot: 'angebot',
  imprint: 'impressum',
  privacy: 'datenschutz',
} as const;
