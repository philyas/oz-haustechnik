import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ROUTES, SITE } from '@app/core/constants/site.constants';

@Component({
  selector: 'app-about-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './about-page.component.html',
  styleUrl: './about-page.component.scss',
})
export class AboutPageComponent {
  readonly site = SITE;
  readonly routes = ROUTES;
}
