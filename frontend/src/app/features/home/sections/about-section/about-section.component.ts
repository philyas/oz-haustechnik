import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ROUTES, SITE } from '@app/core/constants/site.constants';

@Component({
  selector: 'app-about-section',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './about-section.component.html',
  styleUrl: './about-section.component.scss',
})
export class AboutSectionComponent {
  readonly site = SITE;
  readonly routes = ROUTES;
  readonly places = ['Michelstadt', 'Erbach', 'Bad König', 'Beerfelden', 'Höchst', 'Mossautal'];
}
