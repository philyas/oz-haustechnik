import { Component } from '@angular/core';
import { SITE } from '@app/core/constants/site.constants';
import { InstagramIconComponent } from '@app/shared/instagram-icon.component';

@Component({
  selector: 'app-careers-page',
  standalone: true,
  imports: [InstagramIconComponent],
  templateUrl: './careers-page.component.html',
  styleUrl: './careers-page.component.scss',
})
export class CareersPageComponent {
  readonly site = SITE;
  readonly positions = [
    {
      title: 'Ausbildung zum Anlagenmechaniker SHK (m/w/d)',
      intro: 'Du arbeitest gern mit den Händen? Bei uns lernst du vor Ort beim Kunden, wie Heizungen und Wärmepumpen installiert werden.',
      requirements: 'Du interessierst dich für Technik, bist zuverlässig und arbeitest gern im Team. Du bringst einen guten Haupt- oder Realschulabschluss mit.',
      benefits: 'Ein erfahrenes Team begleitet dich durch die Ausbildung. Nach deinem Abschluss hast du gute Chancen auf eine Übernahme.',
      action: 'Für die Ausbildung bewerben',
      subject: 'Bewerbung um einen Ausbildungsplatz SHK',
    },
    {
      title: 'Anlagenmechaniker SHK (m/w/d)',
      intro: 'Du installierst Heizungs- und Sanitäranlagen, nimmst Wärmepumpen in Betrieb und modernisierst, wartest und reparierst bestehende Anlagen.',
      requirements: 'Du hast eine abgeschlossene Ausbildung als Anlagenmechaniker SHK und einen Führerschein der Klasse B. Du arbeitest selbstständig und trittst beim Kunden freundlich auf.',
      benefits: 'Dich erwarten abwechslungsreiche Projekte, moderne Arbeitsmittel, leistungsgerechte Bezahlung und Weiterbildungsmöglichkeiten.',
      action: 'Als Fachkraft bewerben',
      subject: 'Bewerbung als Anlagenmechaniker SHK',
    },
  ].map(position => ({
    ...position,
    emailLink: 'mailto:' + SITE.email + '?subject=' + encodeURIComponent(position.subject),
  }));
}
