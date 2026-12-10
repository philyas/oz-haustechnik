import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ServiceItem } from '@app/core/models/service.model';
import { ROUTES } from '@app/core/constants/site.constants';

@Component({
  selector: 'app-services-section',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './services-section.component.html',
  styleUrl: './services-section.component.scss',
})
export class ServicesSectionComponent {
  readonly routes = ROUTES;

  readonly services: ServiceItem[] = [
    {
      id: 'reparatur',
      title: 'Reparatur und Notdienst',
      description:
        'Die Heizung bleibt kalt, das Warmwasser fällt aus oder eine Leitung ist undicht? Rufen Sie an – wir kommen so schnell wie möglich vorbei. Im Notfall auch nachts und am Wochenende.',
      image: 'assets/photos/reparatur.jpg',
      imageAlt: 'Hände in Arbeitshandschuhen ziehen eine Verschraubung an Kupferrohren unter einem Waschbecken fest',
    },
    {
      id: 'wartung',
      title: 'Wartung',
      description:
        'Eine regelmäßige Wartung hält Heizung und Warmwasser zuverlässig und sparsam. Wir reinigen die Anlage, prüfen die Sicherheitseinrichtungen und stellen sie richtig ein.',
      image: 'assets/photos/projekte/gastherme.jpg',
      imageAlt: 'Neu montierte Gastherme an einer gefliesten Wand',
    },
    {
      id: 'modernisierung',
      title: 'Heizungstausch und neue Anlagen',
      description:
        'Wärmepumpe, Gas- oder Ölheizung, Warmwasserbereiter: Wir planen die passende Technik für Ihr Haus, bauen sie ein und nehmen sie in Betrieb.',
      image: 'assets/photos/projekte/heizung-wandgeraet.jpg',
      imageAlt: 'Neue wandhängende Heizung mit Heizkreisverteilern und Warmwasserspeicher',
    },
    {
      id: 'beratung',
      title: 'Beratung vor Ort',
      description:
        'Lohnt sich eine Wärmepumpe bei Ihnen? Wo verliert die Anlage Energie? Wir sehen uns Ihre Heizung an und sagen Ihnen, was sich für Sie rechnet.',
      image: 'assets/photos/beratung.jpg',
      imageAlt: 'Ein Installateur erklärt einem Hausbesitzer die alte Ölheizung im Keller',
    },
  ];
}
