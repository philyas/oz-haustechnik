import { Component } from '@angular/core';
import { SITE } from '@app/core/constants/site.constants';
import { InstagramIconComponent } from '@app/shared/instagram-icon.component';

interface ProjectPhoto {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  /** Bildausschnitt bei object-fit: cover, z. B. '50% 70%' */
  position?: string;
}

/** Echte Projektfotos aus dem Google-Unternehmensprofil von OZ Haustechnik */
@Component({
  selector: 'app-projects-section',
  standalone: true,
  imports: [InstagramIconComponent],
  templateUrl: './projects-section.component.html',
  styleUrl: './projects-section.component.scss',
})
export class ProjectsSectionComponent {
  readonly site = SITE;

  readonly photos: ProjectPhoto[] = [
    {
      src: 'assets/photos/projekte/waermepumpe-aussen.jpg',
      alt: 'Außengerät einer Luft-Wärmepumpe vor einer Klinkerfassade',
      caption: 'Luft-Wärmepumpe, Außengerät',
      width: 1200,
      height: 900,
      position: '45% 60%',
    },
    {
      src: 'assets/photos/projekte/bad-wanne-dusche.jpg',
      alt: 'Bad mit freistehender Wanne, bodengleicher Dusche und großformatigen Fliesen',
      caption: 'Bad mit freistehender Wanne und bodengleicher Dusche',
      width: 750,
      height: 1000,
      position: '50% 60%',
    },
    {
      src: 'assets/photos/projekte/heizung-speicher.jpg',
      alt: 'Neue Heizungsanlage mit weißem Warmwasserspeicher im Keller',
      caption: 'Neue Heizung mit Warmwasserspeicher',
      width: 750,
      height: 1000,
      position: '50% 55%',
    },
    {
      src: 'assets/photos/projekte/klimageraet.jpg',
      alt: 'Wandklimagerät in einem hellen Studioraum',
      caption: 'Klimagerät in einem Studio',
      width: 750,
      height: 1000,
      position: '50% 40%',
    },
    {
      src: 'assets/photos/projekte/bad-dachgeschoss.jpg',
      alt: 'Bad im Dachgeschoss mit freistehender Wanne und großformatigen Fliesen',
      caption: 'Badsanierung im Dachgeschoss',
      width: 750,
      height: 1000,
      position: '50% 60%',
    },
  ];
}
